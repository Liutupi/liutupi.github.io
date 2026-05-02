const fs = require('fs');
const path = require('path');

// 1. 定义所有缺失的文件内容
const files = {
  // 核心样式文件
  "index.css": `@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  background-color: #0a0a0c;
  color: #ffffff;
  font-family: 'Noto Sans SC', sans-serif;
}

@layer utilities {
  .animate-spin-slow {
    animation: spin 8s linear infinite;
  }
}`,

  // 类型定义
  "types.ts": `export interface MediaItem {
  id: string;
  title: string;
  artist: string;
  cover: string;
  type: 'book' | 'movie' | 'music';
  description?: string;
  link?: string;
  rating?: number;
}

export interface PodcastEpisode {
  id: string;
  title: string;
  date: string;
  duration: string;
  description: string;
  cover: string;
  audioUrl?: string;
}

export interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: string;
  cover: string;
  url: string;
}

export interface ResearchCandidate {
  id: string;
  topic: string;
  status: 'selected' | 'discarded' | 'backup';
  feasibility: number;
  analysis: string;
  backgroundDoc: string;
}

export interface GraduateMilestone {
  id: string;
  stage: 'proposal' | 'midterm' | 'defense';
  title: string;
  date: string;
  description: string;
  candidates?: ResearchCandidate[]; 
  documents: { name: string; url: string; type: 'pdf' | 'data' | 'folder' }[];
}

export interface ClinicalResource {
  id: string;
  category: 'textbook' | 'guideline' | 'drug' | 'personal_notes';
  title: string;
  author?: string;
  format: string;
  size: string;
  nasPath: string;
}

export interface MessageNote {
  id: string;
  author: string;
  content: string;
  date: string;
  color: string;
  rotation: number;
  x?: number;
  y?: number;
}

export enum SectionId {
  HERO = 'hero',
  ACADEMIC = 'academic',
  PODCAST = 'podcast',
  LIBRARY = 'library',
  PHOTOGRAPHY = 'photography',
  MESSAGE_BOARD = 'message-board',
}`,

  // 数据常量
  "constants.ts": `import { GraduateMilestone, MediaItem, PodcastEpisode, MessageNote, MusicTrack, ClinicalResource } from './types';

export const USER_INFO = {
  name: "刘土皮医生",
  title: "重症医学科医生 | 心内科在职研究生",
  tagline: "在ICU的生死边界治愈心脏，在多维宇宙的缝隙探索灵魂。",
  avatar: "https://picsum.photos/id/1005/200/200",
  introSong: {
    title: "我是刘土皮 (原创单曲)",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
  }
};

export const GRADUATE_DATA: GraduateMilestone[] = [
  {
    id: '1',
    stage: 'proposal',
    title: '前期开题：思维链路与选题决策',
    date: '2022-09 - 2022-12',
    description: '基于ICU临床实际，从血流动力学、炎症风暴、机械辅助三个维度进行选题初探，最终通过可行性分析确定方向。',
    candidates: [
      {
        id: 'c1',
        topic: '重症心衰的早期血流动力学干预策略',
        status: 'selected',
        feasibility: 95,
        analysis: '临床病例充足，PICCO/Swan-Ganz数据完整，干预手段可控。',
        backgroundDoc: '文献综述_血流动力学.pdf'
      },
      {
        id: 'c2',
        topic: 'CRRT在脓毒症心肌病中的细胞因子清除机制',
        status: 'discarded',
        feasibility: 60,
        analysis: '实验室检测成本过高，且细胞因子检测非科室常规项目，数据获取困难。',
        backgroundDoc: '可行性分析_CRRT方向.pdf'
      },
      {
        id: 'c3',
        topic: 'ECMO支持下心源性休克患者的抗凝管理',
        status: 'backup',
        feasibility: 80,
        analysis: '作为备选。病例数量相对较少，统计学效能可能不足，需延长收集周期。',
        backgroundDoc: '备选方案_ECMO抗凝.pdf'
      }
    ],
    documents: [
      { name: '最终开题报告_V3.pdf', url: '#', type: 'pdf' },
      { name: 'NAS/Research/Literature_Review/', url: '#', type: 'folder' }
    ]
  },
  {
    id: '2',
    stage: 'midterm',
    title: '中期实施：数据清洗与初步验证',
    date: '2023-01 - 2023-06',
    description: '依托绿联NAS搭建本地临床数据库（Redcap镜像），完成120例患者的入组与数据清洗。初步Cox回归分析提示早期干预具有显著意义。',
    documents: [
      { name: '中期考核PPT.pdf', url: '#', type: 'pdf' },
      { name: 'Raw_Data_Cleaned.csv', url: '#', type: 'data' },
      { name: 'NAS/Research/Data_Analysis/SPSS_Output/', url: '#', type: 'folder' }
    ]
  },
  {
    id: '3',
    stage: 'defense',
    title: '结题答辩：模型构建与论文产出',
    date: '2024-05',
    description: '构建ICU-HF预后评分模型，ROC曲线下面积(AUC)达0.85。完成毕业论文撰写及SCI投稿（Journal of Critical Care, Under Review）。',
    documents: [
      { name: '硕士学位论文_定稿.pdf', url: '#', type: 'pdf' },
      { name: '答辩决议书_扫描件.jpg', url: '#', type: 'pdf' },
      { name: 'NAS/Research/Thesis/Final_Version/', url: '#', type: 'folder' }
    ]
  }
];

export const CLINICAL_RESOURCES: ClinicalResource[] = [
  {
    id: 'cr1',
    category: 'textbook',
    title: '《实用重症医学》 (第3版)',
    author: '刘大为',
    format: 'PDF (OCR)',
    size: '450 MB',
    nasPath: 'NAS/Books/ICU/Textbooks/'
  },
  {
    id: 'cr2',
    category: 'textbook',
    title: 'Braunwald\\'s Heart Disease',
    author: 'Braunwald',
    format: 'EPUB',
    size: '120 MB',
    nasPath: 'NAS/Books/Cardiology/Foreign/'
  },
  {
    id: 'cr3',
    category: 'guideline',
    title: '2023 ESC Acute Heart Failure Guidelines',
    format: 'PDF',
    size: '5 MB',
    nasPath: 'NAS/Guidelines/2023/'
  },
  {
    id: 'cr4',
    category: 'personal_notes',
    title: 'ICU常用血管活性药物配伍禁忌表',
    author: '刘土皮整理',
    format: 'XLSX',
    size: '2 MB',
    nasPath: 'NAS/Personal/Notes/'
  },
  {
    id: 'cr5',
    category: 'drug',
    title: '桑福德抗微生物治疗指南 (热病)',
    format: 'APP/PDF',
    size: '50 MB',
    nasPath: 'NAS/Tools/Sanford/'
  }
];

export const PODCAST_EPISODES: PodcastEpisode[] = [
  {
    id: 'ep1',
    title: 'Vol.1 活着与死亡的边界',
    date: '2023-10-01',
    duration: '45:20',
    description: '从ICU医生的视角重读余华的《活着》。当监测仪的波形变平，我们看见了什么？',
    cover: 'https://picsum.photos/id/1016/300/300',
    audioUrl: '#'
  },
  {
    id: 'ep2',
    title: 'Vol.2 汉斯·季默的星际穿越',
    date: '2023-11-15',
    duration: '52:10',
    description: '解析《星际穿越》原声带，管风琴如何构建多维宇宙的压迫感与神性。',
    cover: 'https://picsum.photos/id/1021/300/300',
    audioUrl: '#'
  },
  {
    id: 'ep3',
    title: 'Vol.3 胶片里的光影瞬间',
    date: '2024-01-20',
    duration: '38:05',
    description: '在这个数码快餐时代，为什么我依然执着于胶片的颗粒感？我的摄影心路历程。',
    cover: 'https://picsum.photos/id/250/300/300',
    audioUrl: '#'
  }
];

export const NAS_MUSIC_PLAYLIST: MusicTrack[] = [
  {
    id: 'm1',
    title: '我是刘土皮 (Original Mix)',
    artist: '刘土皮',
    album: '土皮的多维宇宙',
    duration: '03:45',
    cover: 'https://picsum.photos/id/1022/300/300',
    url: '#'
  },
  {
    id: 'm2',
    title: 'ICU Midnight Blues',
    artist: '刘土皮',
    album: '值班日记',
    duration: '04:12',
    cover: 'https://picsum.photos/id/1023/300/300',
    url: '#'
  },
  {
    id: 'm3',
    title: 'Heartbeat (Cardiology Remix)',
    artist: '刘土皮',
    album: '研究生生活',
    duration: '03:20',
    cover: 'https://picsum.photos/id/1024/300/300',
    url: '#'
  }
];

export const PODCAST_LINKS = {
  xiaoyuzhou: "https://www.xiaoyuzhoufm.com",
  ximalaya: "https://www.ximalaya.com",
  wechatChannels: "#"
};

export const CURRENTLY_CONSUMING: MediaItem[] = [
  {
    id: 'curr1',
    title: '身体从未忘记',
    artist: '范德考克',
    cover: 'https://picsum.photos/id/1010/200/300',
    type: 'book',
    description: '正在阅读：关于创伤疗愈的医学经典。'
  },
  {
    id: 'curr2',
    title: '奥本海默',
    artist: '诺兰',
    cover: 'https://picsum.photos/id/1025/200/300',
    type: 'movie',
    description: '正在重温：科学与道德的博弈。'
  },
  {
    id: 'curr3',
    title: 'Dark Side of the Moon',
    artist: 'Pink Floyd',
    cover: 'https://picsum.photos/id/1020/200/300',
    type: 'music',
    description: '循环播放：ICU夜班后的精神良药。'
  }
];

export const FAVORITE_LIBRARY: MediaItem[] = [
  {
    id: 'fav1',
    title: '百年孤独',
    artist: '马尔克斯',
    cover: 'https://picsum.photos/id/1033/200/300',
    type: 'book',
    link: '#'
  },
  {
    id: 'fav2',
    title: '肖申克的救赎',
    artist: 'Frank Darabont',
    cover: 'https://picsum.photos/id/1035/200/300',
    type: 'movie',
    link: '#'
  },
  {
    id: 'fav3',
    title: 'Kind of Blue',
    artist: 'Miles Davis',
    cover: 'https://picsum.photos/id/1036/200/300',
    type: 'music',
    link: '#'
  },
  {
    id: 'fav4',
    title: '三体',
    artist: '刘慈欣',
    cover: 'https://picsum.photos/id/1037/200/300',
    type: 'book',
    link: '#'
  }
];

export const INITIAL_MESSAGES: MessageNote[] = [
  {
    id: 'msg1',
    author: '访客 A',
    content: '土皮医生的《我是刘土皮》太带感了！期待更多原创！',
    date: '2024-02-01',
    color: 'bg-yellow-300',
    rotation: -2
  },
  {
    id: 'msg2',
    author: '乐迷小张',
    content: 'Nothing Impossible 的播客什么时候更新？想听听你在ICU遇到的奇迹。',
    date: '2024-02-05',
    color: 'bg-green-300',
    rotation: 3
  },
  {
    id: 'msg3',
    author: '师弟',
    content: '开题报告思路很清晰，向师兄学习！',
    date: '2024-02-10',
    color: 'bg-pink-300',
    rotation: 1
  }
];`,

  // 主应用组件
  "App.tsx": `import React from 'react';
import { NavBar } from './components/NavBar';
import { HeroSection } from './components/HeroSection';
import { GraduateSection } from './components/GraduateSection';
import { PodcastSection } from './components/PodcastSection';
import { MediaLibrary } from './components/MediaLibrary';
import { PhotographySection } from './components/PhotographySection';
import { MessageBoard } from './components/MessageBoard';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-space-black text-gray-100 font-sans selection:bg-neon-cyan selection:text-black">
      <NavBar />
      <main>
        <HeroSection />
        <GraduateSection />
        <PodcastSection />
        <MediaLibrary />
        <PhotographySection />
        <MessageBoard />
      </main>
      <Footer />
    </div>
  );
}
export default App;`,

  // 导航栏
  "components/NavBar.tsx": `import React, { useState, useEffect } from 'react';
import { Menu, X, Rocket, BookOpen, Mic, Image, MessageSquare, GraduationCap } from 'lucide-react';
import { SectionId } from '../types';

export const NavBar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: SectionId) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  const navItems = [
    { id: SectionId.HERO, label: '主控台', icon: <Rocket size={18} /> },
    { id: SectionId.ACADEMIC, label: '学术研究', icon: <GraduationCap size={18} /> },
    { id: SectionId.PODCAST, label: '播客 & 影音', icon: <Mic size={18} /> },
    { id: SectionId.LIBRARY, label: '资源库', icon: <BookOpen size={18} /> },
    { id: SectionId.PHOTOGRAPHY, label: '光影记录', icon: <Image size={18} /> },
    { id: SectionId.MESSAGE_BOARD, label: '留言板', icon: <MessageSquare size={18} /> },
  ];

  return (
    <nav className={\`fixed w-full z-50 transition-all duration-300 \${scrolled ? 'bg-space-black/90 backdrop-blur-md border-b border-white/10 py-2' : 'bg-transparent py-4'}\`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-12">
          <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => scrollTo(SectionId.HERO)}>
            <span className="font-orbitron text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-neon-cyan to-neon-purple">
              土皮的多维宇宙
            </span>
          </div>
          <div className="hidden md:flex space-x-6">
            {navItems.map((item) => (
              <button key={item.id} onClick={() => scrollTo(item.id)} className="flex items-center space-x-2 text-gray-300 hover:text-neon-cyan transition-colors duration-200 text-sm font-medium">
                {item.icon}<span>{item.label}</span>
              </button>
            ))}
          </div>
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-300 hover:text-white p-2">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden bg-space-blue/95 backdrop-blur-xl border-b border-white/10 absolute w-full">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <button key={item.id} onClick={() => scrollTo(item.id)} className="flex items-center space-x-3 w-full text-left text-gray-300 hover:text-neon-cyan hover:bg-white/5 px-3 py-3 rounded-md text-base font-medium transition-colors">
                {item.icon}<span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};`,

  // 主控台 (引力反应堆)
  "components/HeroSection.tsx": `import React, { useRef, useState, useEffect, useMemo } from 'react';
import { USER_INFO } from '../constants';
import { Play, Pause, Activity, Mic, BookOpen, Camera, MessageSquare, GraduationCap, ChevronDown } from 'lucide-react';
import { SectionId } from '../types';

const DIMENSIONS = [
  { id: SectionId.ACADEMIC, title: "学术研究", subtitle: "ICU & CARDIOLOGY", icon: <GraduationCap size={20} />, color: "#4da6ff", gradient: "from-blue-500/20 to-cyan-500/20", border: "border-cyan-500/50" },
  { id: SectionId.PODCAST, title: "播客频道", subtitle: "NOTHING IMPOSSIBLE", icon: <Mic size={20} />, color: "#d946ef", gradient: "from-purple-500/20 to-pink-500/20", border: "border-purple-500/50" },
  { id: SectionId.PHOTOGRAPHY, title: "光影记录", subtitle: "VISUAL MEMORY", icon: <Camera size={20} />, color: "#f97316", gradient: "from-orange-500/20 to-red-500/20", border: "border-orange-500/50" },
  { id: SectionId.MESSAGE_BOARD, title: "留言板", subtitle: "SIGNAL & NOISE", icon: <MessageSquare size={20} />, color: "#eab308", gradient: "from-yellow-500/20 to-amber-500/20", border: "border-yellow-500/50" },
  { id: SectionId.LIBRARY, title: "资源库", subtitle: "RESOURCES", icon: <BookOpen size={20} />, color: "#10b981", gradient: "from-emerald-500/20 to-teal-500/20", border: "border-emerald-500/50" },
];

export const HeroSection: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  const [rotation, setRotation] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const animationRef = useRef(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const animate = () => {
      if (!isHovering && !isMobile) setRotation((prev) => (prev + 0.15) % 360);
      animationRef.current = requestAnimationFrame(animate);
    };
    animationRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationRef.current);
  }, [isHovering, isMobile]);

  const togglePlay = () => {
    if (audioRef.current) {
      isPlaying ? audioRef.current.pause() : audioRef.current.play();
      setIsPlaying(!isPlaying);
    }
  };

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  const handleMouseMove = (e) => {
    if (isMobile) return;
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    setMousePos({ x, y });
  };

  const radius = 260;
  const angleStep = 360 / DIMENSIONS.length;
  const orbitalItems = useMemo(() => DIMENSIONS.map((dim, index) => {
    const currentAngle = (rotation + index * angleStep) % 360;
    const radian = (currentAngle * Math.PI) / 180;
    return { ...dim, x: Math.cos(radian) * radius, y: Math.sin(radian) * radius, angle: currentAngle };
  }), [rotation]);

  return (
    <section id="hero" className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-[#050508]" onMouseMove={handleMouseMove}>
      <style>{\`@keyframes pulse-glow { 0%, 100% { box-shadow: 0 0 20px rgba(0, 243, 255, 0.2); } 50% { box-shadow: 0 0 40px rgba(0, 243, 255, 0.5); } }\`}</style>
      <div className="absolute inset-0 pointer-events-none z-0">
         <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#1e1b4b_0%,_#000000_100%)]"></div>
         <div className="absolute inset-0 opacity-40 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]" style={{ transform: \`translate(\${mousePos.x * 2}px, \${mousePos.y * 2}px)\` }}></div>
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[100px]"></div>
      </div>
      {!isMobile && (
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-10 overflow-visible">
          <defs>
            <linearGradient id="connectionGradient" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#00f3ff" stopOpacity="0.6" /><stop offset="100%" stopColor="transparent" stopOpacity="0" /></linearGradient>
            <filter id="glow"><feGaussianBlur stdDeviation="2" result="coloredBlur"/><feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
          </defs>
          <g style={{ transform: \`translate(50%, 50%) translate(\${mousePos.x * 0.5}px, \${mousePos.y * 0.5}px)\` }}>
            {orbitalItems.map((item) => (
              <line key={item.id} x1={0} y1={0} x2={item.x} y2={item.y} stroke="url(#connectionGradient)" strokeWidth="1.5" filter="url(#glow)" transform={\`rotate(\${item.angle} 0 0)\`} opacity={0.3} />
            ))}
            <circle cx="0" cy="0" r={radius} fill="none" stroke="#ffffff" strokeOpacity="0.05" strokeWidth="1" strokeDasharray="5,5" />
          </g>
        </svg>
      )}
      <div className="absolute z-20 flex flex-col items-center justify-center transition-transform duration-100 ease-out" style={{ transform: \`translate(\${mousePos.x * 0.5}px, \${mousePos.y * 0.5}px)\` }}>
        <div className="relative group cursor-pointer mb-8">
           <div className="absolute -inset-12 border border-cyan-500/30 rounded-full animate-[spin_10s_linear_infinite]"></div>
           <div className="absolute -inset-12 border-t-2 border-cyan-400 rounded-full animate-[spin_10s_linear_infinite]"></div>
           <div className="absolute -inset-8 border border-dashed border-purple-500/30 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>
           <div className="absolute inset-0 bg-cyan-400 rounded-full blur-[50px] opacity-20 group-hover:opacity-40 transition-opacity"></div>
           <div className="relative w-40 h-40 md:w-48 md:h-48 rounded-full p-1 bg-gradient-to-br from-gray-800 to-black border border-white/20 shadow-[0_0_50px_rgba(0,243,255,0.2)] z-10 overflow-hidden">
              <img src={USER_INFO.avatar} alt="Core" className="w-full h-full object-cover rounded-full opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500" />
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] opacity-10 pointer-events-none"></div>
           </div>
           <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 bg-black/80 backdrop-blur border border-cyan-500/50 text-cyan-400 text-[10px] font-bold px-3 py-1 rounded-full whitespace-nowrap shadow-lg flex items-center gap-2 z-20"><Activity size={10} className="animate-pulse"/> SYSTEM ONLINE</div>
        </div>
        <div className="text-center relative z-20">
           <h1 className="text-4xl md:text-5xl font-black font-orbitron text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-200 to-white drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">{USER_INFO.name}</h1>
           <p className="text-blue-300/70 text-xs font-mono tracking-[0.3em] mt-2 uppercase">{USER_INFO.title}</p>
           <button onClick={togglePlay} className="mt-6 group flex items-center gap-2 px-5 py-2 rounded-full bg-white/5 border border-white/10 hover:bg-cyan-500/10 hover:border-cyan-400 transition-all duration-300 mx-auto">
             {isPlaying ? <Pause size={14} className="text-cyan-400"/> : <Play size={14} className="text-cyan-400"/>}
             <span className="text-[10px] font-bold text-gray-300 group-hover:text-white uppercase tracking-widest">{isPlaying ? 'Playing Theme' : 'Play Theme'}</span>
           </button>
           <audio ref={audioRef} src={USER_INFO.introSong.url} onEnded={() => setIsPlaying(false)} />
        </div>
      </div>
      {!isMobile && (
        <div className="absolute inset-0 pointer-events-none z-30 flex items-center justify-center" style={{ transform: \`translate(\${mousePos.x * 0.5}px, \${mousePos.y * 0.5}px)\` }}>
          {orbitalItems.map((item) => (
            <div key={item.id} className="absolute pointer-events-auto flex items-center justify-center" style={{ transform: \`translate(\${item.x}px, \${item.y}px)\`, transition: isHovering ? 'transform 0.5s ease-out' : 'none' }} onMouseEnter={() => setIsHovering(true)} onMouseLeave={() => setIsHovering(false)}>
               <button onClick={() => scrollTo(item.id)} className={\`group relative flex flex-col items-center justify-center w-[140px] h-[140px] bg-black/40 backdrop-blur-md rounded-2xl border border-white/10 transition-all duration-300 hover:scale-110 hover:z-50 hover:bg-black/80 hover:shadow-[0_0_30px_rgba(0,0,0,0.5)] \${item.border}\`} style={{ boxShadow: \`0 0 15px \${item.color}20\` }}>
                  <div className={\`absolute inset-0 rounded-2xl bg-gradient-to-b \${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300\`}></div>
                  <div className="relative z-10 p-3 rounded-full bg-white/5 border border-white/10 mb-2 group-hover:scale-110 transition-transform" style={{ color: item.color }}>{item.icon}</div>
                  <h3 className="relative z-10 text-white font-bold font-orbitron text-sm tracking-wide group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300">{item.title}</h3>
                  <div className="relative z-10 mt-1 h-px w-8 bg-white/20 group-hover:w-16 group-hover:bg-white/50 transition-all"></div>
                  <p className="relative z-10 text-[8px] text-gray-400 font-mono mt-1 uppercase tracking-wider opacity-60 group-hover:opacity-100">{item.subtitle}</p>
               </button>
            </div>
          ))}
        </div>
      )}
      {isMobile && (
        <div className="absolute bottom-0 w-full px-4 py-8 z-40 bg-gradient-to-t from-black via-black/90 to-transparent">
           <div className="grid grid-cols-2 gap-3">
             {DIMENSIONS.map((item) => (
                <button key={item.id} onClick={() => scrollTo(item.id)} className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/10 backdrop-blur-sm active:scale-95 transition-transform">
                   <div style={{ color: item.color }}>{item.icon}</div>
                   <div className="text-left"><div className="text-xs font-bold text-white">{item.title}</div><div className="text-[8px] text-gray-400 uppercase">{item.subtitle}</div></div>
                </button>
             ))}
           </div>
        </div>
      )}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 text-white/20 animate-bounce cursor-pointer hover:text-white transition-colors" onClick={() => scrollTo(SectionId.ACADEMIC)}><ChevronDown size={24} /></div>
    </section>
  );
};`,

  // 学术板块
  "components/GraduateSection.tsx": `import React, { useState } from 'react';
import { GRADUATE_DATA, CLINICAL_RESOURCES } from '../constants';
import { FileText, Download, GitBranch, CheckCircle, XCircle, AlertCircle, Database, Book, FolderOpen, HeartPulse, Stethoscope, Pill } from 'lucide-react';

export const GraduateSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState('research');
  const [activeStage, setActiveStage] = useState(GRADUATE_DATA[0]);

  return (
    <section id="academic" className="py-20 bg-space-black relative">
       <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
          <div className="text-center md:text-left"><h2 className="text-3xl md:text-4xl font-bold font-orbitron mb-2 text-white"><span className="text-medical-blue">学术</span>与临床 (Academic & Clinical)</h2><p className="text-gray-400 text-sm">医学探索的双重螺旋：科研思维与临床实践</p></div>
          <div className="flex bg-white/5 p-1 rounded-lg border border-white/10">
             <button onClick={() => setActiveTab('research')} className={\`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-bold transition-all \${activeTab === 'research' ? 'bg-medical-blue text-black shadow-lg' : 'text-gray-400 hover:text-white'}\`}><GitBranch size={16}/> 研究生轨迹</button>
             <button onClick={() => setActiveTab('clinical')} className={\`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-bold transition-all \${activeTab === 'clinical' ? 'bg-emerald-500 text-black shadow-lg' : 'text-gray-400 hover:text-white'}\`}><Database size={16}/> 重症资料库</button>
          </div>
        </div>
        {activeTab === 'research' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in">
            <div className="lg:col-span-3 space-y-4">
              <div className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 px-2">Research Timeline</div>
              {GRADUATE_DATA.map((item) => (
                <button key={item.id} onClick={() => setActiveStage(item)} className={\`w-full text-left p-4 rounded-xl border transition-all duration-300 relative overflow-hidden group \${activeStage.id === item.id ? 'bg-gradient-to-r from-medical-blue/20 to-transparent border-medical-blue text-white' : 'bg-white/5 border-white/5 text-gray-400 hover:bg-white/10'}\`}>
                  <div className={\`absolute left-0 top-0 bottom-0 w-1 \${activeStage.id === item.id ? 'bg-medical-blue' : 'bg-transparent group-hover:bg-gray-600'}\`}></div>
                  <div className="pl-2"><div className="text-[10px] uppercase opacity-70 mb-1 font-mono">{item.date}</div><div className="font-bold text-sm">{item.title.split('：')[0]}</div></div>
                </button>
              ))}
            </div>
            <div className="lg:col-span-9">
              <div className="h-full bg-[#0d1117] border border-white/10 rounded-2xl p-6 md:p-8 relative shadow-2xl">
                 <div className="mb-8 border-b border-white/10 pb-6">
                   <div className="flex items-center gap-2 mb-2"><span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-medical-blue/20 text-medical-blue border border-medical-blue/30">Current Stage</span><h3 className="text-2xl font-bold text-white">{activeStage.title}</h3></div>
                   <p className="text-gray-400 leading-relaxed">{activeStage.description}</p>
                 </div>
                 {activeStage.stage === 'proposal' && activeStage.candidates && (
                   <div className="mb-8"><h4 className="flex items-center gap-2 text-sm font-bold text-gray-300 mb-4 uppercase tracking-wider"><GitBranch size={16} className="text-neon-purple"/> 选题思维链路 (Decision Matrix)</h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {activeStage.candidates.map((cand) => (
                          <div key={cand.id} className={\`p-4 rounded-xl border \${cand.status === 'selected' ? 'bg-medical-blue/10 border-medical-blue' : 'bg-white/5 border-white/5 opacity-70'} flex flex-col\`}>
                            <div className="flex justify-between items-start mb-2">{cand.status === 'selected' && <CheckCircle className="text-medical-blue" size={20}/>}{cand.status === 'discarded' && <XCircle className="text-red-500" size={20}/>}{cand.status === 'backup' && <AlertCircle className="text-yellow-500" size={20}/>}<span className="text-xs font-mono font-bold">{cand.feasibility}% 可行性</span></div>
                            <h5 className={\`font-bold text-sm mb-2 \${cand.status === 'selected' ? 'text-white' : 'text-gray-400'}\`}>{cand.topic}</h5><p className="text-xs text-gray-500 mb-3 flex-grow">{cand.analysis}</p>
                            <div className="pt-2 border-t border-white/5 flex items-center gap-2 text-[10px] text-gray-400"><FileText size={10} /> {cand.backgroundDoc}</div>
                          </div>
                        ))}
                      </div>
                   </div>
                 )}
                 <div><h4 className="flex items-center gap-2 text-sm font-bold text-gray-300 mb-4 uppercase tracking-wider"><FolderOpen size={16} className="text-yellow-500"/> NAS 归档资料 (Archived Data)</h4>
                   <div className="space-y-2">
                     {activeStage.documents.map((doc, idx) => (
                       <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-black/30 border border-white/5 hover:border-medical-blue/30 transition-colors group cursor-pointer">
                         <div className="flex items-center space-x-3">{doc.type === 'folder' ? <FolderOpen className="text-yellow-500" size={20} /> : doc.type === 'data' ? <Database className="text-emerald-500" size={20} /> : <FileText className="text-medical-blue" size={20} />}<span className="text-sm text-gray-300 group-hover:text-white font-mono transition-colors">{doc.name}</span></div>
                         <div className="flex items-center gap-2"><span className="text-[10px] text-gray-600 bg-white/5 px-2 py-0.5 rounded border border-white/5">NAS::/Volume1</span><Download size={16} className="text-gray-500 group-hover:text-medical-blue" /></div>
                       </div>
                     ))}
                   </div>
                 </div>
              </div>
            </div>
          </div>
        )}
        {activeTab === 'clinical' && (
          <div className="animate-fade-in"><div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-[#0d1117] border border-white/10 rounded-2xl p-6"><h3 className="flex items-center gap-2 text-lg font-bold text-white mb-4 pb-2 border-b border-white/10"><Book className="text-emerald-500"/> 专业书籍 (Textbooks)</h3><div className="space-y-3">{CLINICAL_RESOURCES.filter(r => r.category === 'textbook').map(res => (<div key={res.id} className="group flex items-start gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"><div className="w-10 h-14 bg-emerald-900/30 border border-emerald-500/30 rounded flex items-center justify-center text-xs font-bold text-emerald-500">PDF</div><div><h4 className="text-sm font-bold text-gray-200 group-hover:text-emerald-400">{res.title}</h4><p className="text-xs text-gray-500">{res.author}</p><div className="mt-1 flex gap-2 text-[10px] text-gray-600 font-mono"><span>{res.size}</span><span>•</span><span>{res.nasPath}</span></div></div></div>))}</div></div>
              <div className="bg-[#0d1117] border border-white/10 rounded-2xl p-6"><h3 className="flex items-center gap-2 text-lg font-bold text-white mb-4 pb-2 border-b border-white/10"><Stethoscope className="text-neon-cyan"/> 指南与规范 (Guidelines)</h3><div className="space-y-3">{CLINICAL_RESOURCES.filter(r => r.category === 'guideline').map(res => (<div key={res.id} className="group flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"><FileText className="text-neon-cyan flex-shrink-0" size={20}/><div className="flex-grow min-w-0"><h4 className="text-sm font-bold text-gray-200 truncate group-hover:text-neon-cyan">{res.title}</h4><div className="flex gap-2 text-[10px] text-gray-600 font-mono"><span>{res.nasPath}</span></div></div><Download size={14} className="text-gray-600 group-hover:text-white"/></div>))}</div></div>
              <div className="bg-[#0d1117] border border-white/10 rounded-2xl p-6"><h3 className="flex items-center gap-2 text-lg font-bold text-white mb-4 pb-2 border-b border-white/10"><Pill className="text-neon-pink"/> 药典与工具 (Tools)</h3><div className="grid grid-cols-2 gap-3">{CLINICAL_RESOURCES.filter(r => r.category === 'drug').map(res => (<div key={res.id} className="col-span-2 group flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors cursor-pointer border border-dashed border-gray-800 hover:border-neon-pink/50"><div className="p-2 bg-neon-pink/10 rounded-full"><Database size={16} className="text-neon-pink"/></div><div><h4 className="text-sm font-bold text-gray-200">{res.title}</h4><p className="text-[10px] text-gray-500">{res.nasPath}</p></div></div>))}<div className="h-20 bg-white/5 rounded-lg flex flex-col items-center justify-center text-gray-600 border border-white/5 hover:border-gray-500 transition-colors cursor-pointer"><span className="text-xs font-bold">QTc Calculator</span></div></div></div>
          </div></div>
        )}
       </div>
    </section>
  );
};`,

  // 播客板块
  "components/PodcastSection.tsx": `import React, { useState } from 'react';
import { PODCAST_EPISODES, NAS_MUSIC_PLAYLIST, CURRENTLY_CONSUMING, PODCAST_LINKS } from '../constants';
import { Mic, PlayCircle, BookOpen, Film, Music, Clock, Radio, HardDrive, Headphones, ExternalLink, Disc } from 'lucide-react';

export const PodcastSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState('podcast');

  return (
    <section id="podcast" className="py-20 bg-space-blue relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-neon-purple/5 to-transparent pointer-events-none"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
           <div className="flex items-center space-x-4"><div className="p-3 bg-neon-pink rounded-lg shadow-lg shadow-neon-pink/30 animate-pulse"><Mic className="text-white" size={32} /></div><div><h2 className="text-3xl font-bold font-orbitron text-white">Nothing Impossible</h2><p className="text-neon-pink font-medium">播客 | 音乐 | 精神食粮</p></div></div>
           <div className="flex bg-black/50 p-1 rounded-full border border-white/10">
              <button onClick={() => setActiveTab('podcast')} className={\`px-6 py-2 rounded-full text-sm font-bold transition-all \${activeTab === 'podcast' ? 'bg-neon-pink text-white shadow-lg' : 'text-gray-400 hover:text-white'}\`}>🎙️ 播客电台</button>
              <button onClick={() => setActiveTab('music')} className={\`px-6 py-2 rounded-full text-sm font-bold transition-all \${activeTab === 'music' ? 'bg-neon-cyan text-black shadow-lg' : 'text-gray-400 hover:text-white'}\`}>🎵 音乐驿站</button>
           </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-6">
            {activeTab === 'podcast' && (
              <>
                <div className="flex items-center justify-between mb-6 pl-4 border-l-4 border-neon-pink"><h3 className="text-xl font-bold text-white flex items-center gap-2"><HardDrive size={20} className="text-neon-cyan"/> NAS 播客存储</h3><span className="text-xs text-gray-500 bg-black/50 px-2 py-1 rounded border border-gray-700">Audio Archive</span></div>
                {PODCAST_EPISODES.map((ep) => (
                  <div key={ep.id} className="flex flex-col sm:flex-row bg-white/5 hover:bg-white/10 border border-white/5 hover:border-neon-pink/50 rounded-xl overflow-hidden transition-all duration-300 group relative shadow-lg">
                    <div className="sm:w-48 h-48 sm:h-auto flex-shrink-0 relative overflow-hidden"><img src={ep.cover} alt={ep.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" /><div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"><PlayCircle size={48} className="text-neon-pink drop-shadow-lg scale-95 group-hover:scale-110 transition-transform" /></div></div>
                    <div className="p-6 flex flex-col justify-center flex-grow"><div className="flex items-center space-x-3 text-xs text-gray-400 mb-2"><span className="flex items-center"><Clock size={12} className="mr-1"/> {ep.duration}</span><span className="text-gray-600">|</span><span>{ep.date}</span></div><h4 className="text-xl font-bold text-white mb-2 group-hover:text-neon-pink transition-colors">{ep.title}</h4><p className="text-gray-400 text-sm line-clamp-2 mb-4">{ep.description}</p><div className="flex items-center justify-between mt-auto"><div className="flex space-x-2"><span className="px-2 py-1 bg-white/5 border border-white/10 text-[10px] text-gray-300 rounded">ICU日记</span></div><button className="text-xs flex items-center gap-1 text-neon-cyan hover:text-white transition-colors"><Headphones size={12}/> 播放</button></div></div>
                  </div>
                ))}
              </>
            )}
            {activeTab === 'music' && (
              <>
                 <div className="flex items-center justify-between mb-6 pl-4 border-l-4 border-neon-cyan"><h3 className="text-xl font-bold text-white flex items-center gap-2"><Disc size={20} className="text-neon-pink animate-spin-slow"/> 原创音乐 & NAS 收藏</h3><span className="text-xs text-gray-500 bg-black/50 px-2 py-1 rounded border border-gray-700">Lossless Audio</span></div>
                <div className="grid grid-cols-1 gap-4">
                  {NAS_MUSIC_PLAYLIST.map((track) => (
                    <div key={track.id} className="bg-black/40 border border-white/10 rounded-xl p-4 flex items-center gap-4 hover:bg-white/5 transition-colors group">
                       <div className="w-16 h-16 rounded-md overflow-hidden relative flex-shrink-0"><img src={track.cover} alt={track.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform"/><div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity"><PlayCircle className="text-neon-cyan"/></div></div>
                       <div className="flex-grow min-w-0"><h4 className="text-white font-bold truncate">{track.title}</h4><p className="text-gray-400 text-sm truncate">{track.artist} - {track.album}</p></div>
                       <div className="hidden sm:flex items-end gap-1 h-8 w-24">{[...Array(8)].map((_, i) => (<div key={i} className="w-2 bg-neon-cyan/50 rounded-t-sm" style={{ height: \`\${Math.random() * 100}%\`, animation: \`pulse 1s infinite \${Math.random()}s\` }}></div>))}</div>
                       <div className="text-gray-500 text-xs font-mono">{track.duration}</div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
          <div className="lg:col-span-1 space-y-8">
            <div className="p-6 bg-gradient-to-br from-gray-900 to-black rounded-xl border border-white/10 shadow-xl relative overflow-hidden group">
               <div className="absolute -right-10 -top-10 w-32 h-32 bg-neon-purple/20 rounded-full blur-3xl group-hover:bg-neon-purple/30 transition-colors"></div>
               <h4 className="text-sm font-bold text-gray-300 mb-4 uppercase tracking-wider flex items-center gap-2 relative z-10"><Radio size={14} className="text-neon-purple" /> 全平台订阅</h4>
               <div className="grid grid-cols-1 gap-3 relative z-10">
                 <a href={PODCAST_LINKS.xiaoyuzhou} target="_blank" className="flex items-center justify-between px-4 py-3 bg-[#222] hover:bg-white hover:text-black text-white rounded-lg transition-all duration-300 group/btn border border-white/5"><div className="flex items-center gap-3"><span className="text-xl">🪐</span><span className="font-bold">小宇宙</span></div><ExternalLink size={16} className="opacity-0 group-hover/btn:opacity-100 transition-opacity"/></a>
                 <a href={PODCAST_LINKS.ximalaya} target="_blank" className="flex items-center justify-between px-4 py-3 bg-[#222] hover:bg-[#ff3d00] text-white rounded-lg transition-all duration-300 group/btn border border-white/5"><div className="flex items-center gap-3"><span className="text-xl">🏔️</span><span className="font-bold">喜马拉雅</span></div><ExternalLink size={16} className="opacity-0 group-hover/btn:opacity-100 transition-opacity"/></a>
                 <a href={PODCAST_LINKS.wechatChannels} target="_blank" className="flex items-center justify-between px-4 py-3 bg-[#222] hover:bg-[#07c160] hover:text-white text-white rounded-lg transition-all duration-300 group/btn border border-white/5"><div className="flex items-center gap-3"><span className="text-xl">📹</span><span className="font-bold">微信视频号</span></div><ExternalLink size={16} className="opacity-0 group-hover/btn:opacity-100 transition-opacity"/></a>
               </div>
            </div>
            <div>
                <h3 className="text-xl font-bold text-white mb-6 border-l-4 border-neon-cyan pl-4">近期推荐书籍及电影</h3>
                <div className="space-y-4">{CURRENTLY_CONSUMING.map((item) => (<div key={item.id} className="relative group overflow-hidden rounded-xl bg-black border border-white/10 p-4 hover:border-neon-cyan/30 transition-colors"><div className="absolute top-0 right-0 p-2 opacity-20 group-hover:opacity-100 transition-opacity">{item.type === 'book' && <BookOpen className="text-neon-cyan"/>}{item.type === 'movie' && <Film className="text-neon-purple"/>}{item.type === 'music' && <Music className="text-neon-pink"/>}</div><div className="flex items-start space-x-4"><img src={item.cover} alt={item.title} className="w-16 h-24 object-cover rounded shadow-lg" /><div><div className="text-[10px] uppercase text-gray-500 font-bold mb-1 tracking-wider">{item.type === 'music' ? 'LISTENING' : item.type === 'book' ? 'READING' : 'WATCHING'}</div><h4 className="text-white font-bold text-sm leading-tight mb-1">{item.title}</h4><p className="text-gray-400 text-xs mb-2">{item.artist}</p><p className="text-gray-500 text-xs italic line-clamp-2">"{item.description}"</p></div></div></div>))}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};`,

  // 资源库
  "components/MediaLibrary.tsx": `import React from 'react';
import { FAVORITE_LIBRARY } from '../constants';
import { Download, Eye } from 'lucide-react';

export const MediaLibrary: React.FC = () => {
  return (
    <section id="library" className="py-20 bg-space-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16"><h2 className="text-3xl md:text-4xl font-bold font-orbitron mb-4 text-white"><span className="text-neon-purple">私人</span>资源库 (Resources)</h2><p className="text-gray-400">收藏我喜爱的书籍、电影与音乐，供访客浏览与下载。</p></div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {FAVORITE_LIBRARY.map((item) => (
            <div key={item.id} className="group relative aspect-[2/3] rounded-xl overflow-hidden bg-gray-900 cursor-pointer border border-white/5 hover:border-neon-purple/50 transition-colors">
              <img src={item.cover} alt={item.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 group-hover:grayscale-0 grayscale" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <span className="text-xs text-neon-cyan font-bold uppercase tracking-wider mb-1">{item.type === 'book' ? '书籍' : item.type === 'movie' ? '电影' : '音乐'}</span>
                <h3 className="text-white font-bold leading-tight mb-1">{item.title}</h3>
                <p className="text-gray-300 text-xs mb-4">{item.artist}</p>
                <div className="flex space-x-2"><button className="flex-1 py-2 bg-white/20 hover:bg-neon-purple text-white rounded text-xs font-bold transition-colors flex items-center justify-center gap-1"><Eye size={14}/> 查看</button><button className="flex-1 py-2 bg-white/20 hover:bg-neon-cyan hover:text-black text-white rounded text-xs font-bold transition-colors flex items-center justify-center gap-1"><Download size={14}/> 下载</button></div>
              </div>
            </div>
          ))}
          <div className="aspect-[2/3] rounded-xl border-2 border-dashed border-gray-800 flex flex-col items-center justify-center hover:border-gray-600 transition-colors cursor-pointer group"><span className="text-4xl mb-2 text-gray-700 group-hover:text-neon-cyan transition-colors">+</span><span className="text-gray-600 font-orbitron group-hover:text-white transition-colors">更多收藏...</span></div>
        </div>
      </div>
    </section>
  );
};`,

  // 留言板
  "components/MessageBoard.tsx": `import React, { useState, useEffect } from 'react';
import { INITIAL_MESSAGES } from '../constants';
import { Plus, X } from 'lucide-react';

export const MessageBoard: React.FC = () => {
  const [messages, setMessages] = useState([]);
  const [isAdding, setIsAdding] = useState(false);
  const [newMessage, setNewMessage] = useState('');
  const [newAuthor, setNewAuthor] = useState('');

  useEffect(() => { setMessages(INITIAL_MESSAGES); }, []);

  const handleAddMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !newAuthor.trim()) return;
    const colors = ['bg-yellow-300', 'bg-blue-300', 'bg-green-300', 'bg-pink-300', 'bg-purple-300'];
    const note = { id: Date.now().toString(), author: newAuthor, content: newMessage, date: new Date().toLocaleDateString(), color: colors[Math.floor(Math.random() * colors.length)], rotation: Math.random() * 6 - 3 };
    setMessages([note, ...messages]);
    setIsAdding(false);
  };

  return (
    <section id="message-board" className="py-20 relative bg-neutral-900">
      <div className="absolute inset-0 bg-felt-pattern opacity-30 pointer-events-none"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex justify-between items-center mb-12"><h2 className="text-3xl font-bold text-white drop-shadow-md">访客 <span className="text-yellow-500 font-handwriting">留言墙</span></h2><button onClick={() => setIsAdding(true)} className="flex items-center space-x-2 bg-yellow-500 hover:bg-yellow-400 text-black font-bold py-2 px-4 rounded-full shadow-lg transition-transform hover:scale-105"><Plus size={20} /><span>留个言</span></button></div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 p-4">
          {messages.map((msg) => (
            <div key={msg.id} className={\`relative p-6 shadow-xl \${msg.color} text-gray-900 font-sans min-h-[200px] flex flex-col justify-between transition-transform hover:z-10 hover:scale-110 duration-300\`} style={{ transform: \`rotate(\${msg.rotation}deg)\`, boxShadow: '4px 4px 15px rgba(0,0,0,0.3)' }}>
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-red-600 shadow-sm border border-red-800"></div>
              <p className="font-handwriting text-lg leading-relaxed mb-4 whitespace-pre-wrap">{msg.content}</p>
              <div className="text-right border-t border-black/10 pt-2"><p className="font-bold text-sm">{msg.author}</p><p className="text-xs opacity-60">{msg.date}</p></div>
            </div>
          ))}
        </div>
      </div>
      {isAdding && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-md relative animate-bounce-in shadow-2xl">
            <button onClick={() => setIsAdding(false)} className="absolute top-4 right-4 text-gray-500 hover:text-black"><X size={24} /></button>
            <h3 className="text-xl font-bold text-gray-900 mb-4">写下你的留言</h3>
            <form onSubmit={handleAddMessage} className="space-y-4">
              <div><label className="block text-sm font-medium text-gray-700 mb-1">你的名字</label><input type="text" value={newAuthor} onChange={(e) => setNewAuthor(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900" required /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">留言内容</label><textarea value={newMessage} onChange={(e) => setNewMessage(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md h-32 resize-none text-gray-900" required /></div>
              <button type="submit" className="w-full py-3 bg-yellow-500 hover:bg-yellow-400 text-black font-bold rounded-md transition-colors">钉上去！</button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};`,

  // 摄影板块
  "components/PhotographySection.tsx": `import React from 'react';
import { Camera } from 'lucide-react';
const PHOTOS = [
  'https://picsum.photos/id/1015/400/300', 'https://picsum.photos/id/1039/300/500', 'https://picsum.photos/id/1043/400/400',
  'https://picsum.photos/id/1050/500/300', 'https://picsum.photos/id/1067/300/300', 'https://picsum.photos/id/16/400/300',
];
export const PhotographySection: React.FC = () => {
  return (
    <section id="photography" className="py-20 bg-space-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12"><h2 className="text-3xl font-bold text-white flex items-center gap-3"><Camera className="text-neon-cyan"/> 光影记录 (Captured Moments)</h2></div>
        <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
          {PHOTOS.map((src, index) => (
            <div key={index} className="break-inside-avoid relative group rounded-lg overflow-hidden cursor-zoom-in border border-white/5">
              <img src={src} alt={\`Gallery \${index}\`} className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors pointer-events-none"></div>
              <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity"><span className="text-white text-xs bg-black/50 px-2 py-1 rounded backdrop-blur-sm border border-white/10">Sony A7III</span></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};`,

  // 页脚
  "components/Footer.tsx": `import React from 'react';
export const Footer: React.FC = () => {
  return (
    <footer className="bg-black py-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-gray-500 mb-2">© {new Date().getFullYear()} 土皮的多维宇宙 (Tupi's Multiverse). All Rights Reserved.</p>
        <p className="text-gray-700 text-sm">挂载于绿联 NAS | 基于 React & Tailwind 构建</p>
      </div>
    </footer>
  );
};`
};

// 2. 创建文件夹并写入文件
Object.keys(files).forEach(fileName => {
  const filePath = path.join(__dirname, fileName);
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(filePath, files[fileName].trim(), 'utf8');
  console.log(`Created: ${fileName}`);
});

console.log("✅ 所有文件已生成！请运行 npm run build");
