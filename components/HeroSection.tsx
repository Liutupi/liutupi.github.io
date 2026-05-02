import React, { useRef, useState, useEffect, useMemo } from 'react';
import { USER_INFO } from '../constants';
import { Play, Pause, Activity, Mic, BookOpen, Camera, MessageSquare, GraduationCap, ChevronDown, Zap, Stethoscope, Clapperboard, Music, PenTool } from 'lucide-react';
import { SectionId } from '../types';
import { useAudio } from './AudioContext';

const DIMENSIONS = [
  { id: SectionId.ACADEMIC, title: "学术研究", subtitle: "ICU & CARDIOLOGY", icon: <GraduationCap size={20} />, color: "#4da6ff", gradient: "from-blue-500/20 to-cyan-500/20", border: "border-cyan-500/50" },
  { id: SectionId.PODCAST, title: "播客频道", subtitle: "NOTHING IMPOSSIBLE", icon: <Mic size={20} />, color: "#d946ef", gradient: "from-purple-500/20 to-pink-500/20", border: "border-purple-500/50" },
  { id: SectionId.PHOTOGRAPHY, title: "光影记录", subtitle: "VISUAL MEMORY", icon: <Camera size={20} />, color: "#f97316", gradient: "from-orange-500/20 to-red-500/20", border: "border-orange-500/50" },
  { id: SectionId.MESSAGE_BOARD, title: "留言板", subtitle: "SIGNAL & NOISE", icon: <MessageSquare size={20} />, color: "#eab308", gradient: "from-yellow-500/20 to-amber-500/20", border: "border-yellow-500/50" },
  { id: SectionId.LIBRARY, title: "资源库", subtitle: "RESOURCES", icon: <BookOpen size={20} />, color: "#10b981", gradient: "from-emerald-500/20 to-teal-500/20", border: "border-emerald-500/50" },
];

const ROLES = [
  { text: "ICU DOCTOR · 重症医生", icon: <Stethoscope size={24} />, color: "text-medical-blue" },
  { text: "MUSIC PRODUCER · 音乐人", icon: <Music size={24} />, color: "text-neon-purple" },
  { text: "FILM MAKER · 影像创作者", icon: <Clapperboard size={24} />, color: "text-orange-500" },
  { text: "STORYTELLER · 读书人", icon: <BookOpen size={24} />, color: "text-emerald-400" },
  { text: "PHOTOGRAPHER · 摄影师", icon: <Camera size={24} />, color: "text-yellow-400" },
  { text: "RESEARCHER · 研究生", icon: <GraduationCap size={24} />, color: "text-cyan-400" },
];

export const HeroSection: React.FC = () => {
  const { isBgMusicPlaying, setBgMusicPlaying } = useAudio();
  const audioRef = useRef<HTMLAudioElement>(null);
  
  const [rotation, setRotation] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const animationRef = useRef<number>(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);

  // Typewriter
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  // Sync with global audio state
  useEffect(() => {
    if (audioRef.current) {
      if (isBgMusicPlaying) {
        audioRef.current.play().catch(() => setBgMusicPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isBgMusicPlaying, setBgMusicPlaying]);

  useEffect(() => {
    const currentRole = ROLES[roleIndex];
    const fullText = currentRole.text;

    const handleTyping = () => {
      if (isDeleting) {
        setDisplayText(prev => prev.substring(0, prev.length - 1));
        setTypingSpeed(50);
      } else {
        setDisplayText(prev => fullText.substring(0, prev.length + 1));
        setTypingSpeed(100);
      }

      if (!isDeleting && displayText === fullText) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && displayText === "") {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex, typingSpeed]);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const animate = () => {
      if (!isHovering && !isMobile) setRotation((prev) => (prev + 0.1) % 360);
      animationRef.current = requestAnimationFrame(animate);
    };
    animationRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationRef.current);
  }, [isHovering, isMobile]);

  const handleEnter = () => {
    setHasEntered(true);
    setBgMusicPlaying(true);
  };

  const togglePlay = () => {
    setBgMusicPlaying(!isBgMusicPlaying);
  };

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isMobile) return;
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    setMousePos({ x, y });
  };

  const radius = 280;
  const angleStep = 360 / DIMENSIONS.length;
  const orbitalItems = useMemo(() => {
    return DIMENSIONS.map((dim, index) => {
      const currentAngle = (rotation + index * angleStep) % 360;
      const radian = (currentAngle * Math.PI) / 180;
      return { ...dim, x: Math.cos(radian) * radius, y: Math.sin(radian) * radius, angle: currentAngle };
    });
  }, [rotation, angleStep, radius]);

  const currentRoleConfig = ROLES[roleIndex];

  return (
    <section id="hero" className="relative h-screen-dvh w-full flex items-center justify-center overflow-hidden bg-[#050508]" onMouseMove={handleMouseMove}>
      <style>{`
        @keyframes sound-wave { 0% { transform: scale(1); opacity: 0.8; } 100% { transform: scale(1.5); opacity: 0; } }
        .animate-sound-wave { animation: sound-wave 2s infinite ease-out; }
        .cursor-blink { animation: blink 1s step-end infinite; }
        @keyframes blink { 50% { opacity: 0; } }
      `}</style>
      
      {/* Intro Overlay */}
      <div className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black transition-opacity duration-1000 ${hasEntered ? 'pointer-events-none opacity-0' : 'opacity-100'}`}>
         <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#1e1b4b_0%,_#000000_100%)]"></div>
         <div className="relative z-10 text-center space-y-8 px-4">
            <h1 className="text-3xl md:text-6xl font-black font-orbitron text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600 animate-pulse">TUPI'S MULTIVERSE</h1>
            <p className="text-gray-400 tracking-[0.3em] text-[10px] md:text-sm uppercase">准备好进入土皮的多维宇宙了吗？</p>
            <button onClick={handleEnter} className="group relative px-8 py-4 bg-transparent overflow-hidden rounded-full transition-all hover:scale-105 active:scale-95 border border-cyan-500/50">
              <span className="relative flex items-center gap-3 text-cyan-300 font-bold tracking-widest group-hover:text-white transition-colors"><Zap className="animate-bounce" size={20}/> 启动引擎 (ENTER)</span>
            </button>
         </div>
      </div>

      {/* Background */}
      <div className="absolute inset-0 pointer-events-none z-0">
         <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#1e1b4b_0%,_#000000_100%)]"></div>
         <div className="absolute inset-0 opacity-40 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]" style={{ transform: `translate(${mousePos.x * 2}px, ${mousePos.y * 2}px)` }}></div>
      </div>

      {!isMobile && (
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-10 overflow-visible">
          <defs><linearGradient id="connectionGradient" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#00f3ff" stopOpacity="0.6" /><stop offset="100%" stopColor="transparent" stopOpacity="0" /></linearGradient></defs>
          <g style={{ transform: `translate(50%, 50%) translate(${mousePos.x * 0.5}px, ${mousePos.y * 0.5}px)` }}>
            {orbitalItems.map((item) => (<line key={item.id} x1={0} y1={0} x2={item.x} y2={item.y} stroke="url(#connectionGradient)" strokeWidth="1.5" transform={`rotate(${item.angle} 0 0)`} opacity={0.3} />))}
            <circle cx="0" cy="0" r={radius} fill="none" stroke="#ffffff" strokeOpacity="0.05" strokeWidth="1" strokeDasharray="5,5" />
          </g>
        </svg>
      )}

      {/* Core Layer */}
      <div className="absolute z-50 flex flex-col items-center justify-center transition-transform duration-100 ease-out" style={{ transform: `translate(${mousePos.x * 0.5}px, ${mousePos.y * 0.5}px)` }}>
        <div className="relative group cursor-pointer mb-6">
           {isBgMusicPlaying && (<><div className="absolute -inset-16 border border-cyan-500/20 rounded-full animate-sound-wave"></div><div className="absolute -inset-16 border border-purple-500/20 rounded-full animate-sound-wave" style={{ animationDelay: '0.5s' }}></div></>)}
           <div className={`absolute -inset-12 border border-cyan-500/30 rounded-full ${isBgMusicPlaying ? 'animate-[spin_3s_linear_infinite]' : 'animate-[spin_10s_linear_infinite]'}`}></div>
           <div className={`absolute -inset-12 border-t-2 border-cyan-400 rounded-full ${isBgMusicPlaying ? 'animate-[spin_3s_linear_infinite]' : 'animate-[spin_10s_linear_infinite]'}`}></div>
           <div className="absolute -inset-8 border border-dashed border-purple-500/30 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>
           <div className="absolute inset-0 bg-cyan-400 rounded-full blur-[50px] opacity-20 group-hover:opacity-40 transition-opacity"></div>
           <div className="relative w-40 h-40 md:w-48 md:h-48 rounded-full p-1 bg-gradient-to-br from-gray-800 to-black border border-white/20 shadow-[0_0_50px_rgba(0,243,255,0.2)] z-10 overflow-hidden">
              <img src={USER_INFO.avatar} alt="Core" className={`w-full h-full object-cover rounded-full opacity-90 transition-all duration-500 ${isBgMusicPlaying ? 'scale-110' : 'scale-100 group-hover:scale-110'}`} />
           </div>
        </div>
        
        <div className="text-center relative z-50 px-4 pointer-events-none space-y-2">
           <h2 className="text-3xl font-black font-orbitron tracking-widest text-white drop-shadow-md">{USER_INFO.name}</h2>
           
           <div className={`text-xl md:text-2xl font-bold font-sans tracking-widest ${currentRoleConfig.color} flex items-center justify-center gap-2 h-8`}>
              {currentRoleConfig.icon}
              <span className="min-w-[10px]">{displayText}</span>
              <span className="w-0.5 h-6 bg-current cursor-blink"></span>
           </div>
           
           <button onClick={togglePlay} className="mt-6 group flex items-center gap-2 px-5 py-2 rounded-full bg-white/5 border border-white/10 hover:bg-cyan-500/10 hover:border-cyan-400 transition-all duration-300 mx-auto pointer-events-auto backdrop-blur-md">
             {isBgMusicPlaying ? <Pause size={14} className="text-cyan-400"/> : <Play size={14} className="text-cyan-400"/>}
             <span className="text-[10px] font-bold text-gray-300 group-hover:text-white uppercase tracking-widest">{isBgMusicPlaying ? 'Playing Theme' : 'Play Theme'}</span>
             {isBgMusicPlaying && (<div className="flex gap-0.5 h-3 items-end"><div className="w-0.5 bg-cyan-400 animate-[pulse_0.4s_infinite] h-full"></div><div className="w-0.5 bg-cyan-400 animate-[pulse_0.6s_infinite] h-2/3"></div><div className="w-0.5 bg-cyan-400 animate-[pulse_0.5s_infinite] h-1/2"></div></div>)}
           </button>
           <audio ref={audioRef} src={USER_INFO.introSong.url} loop onEnded={() => setBgMusicPlaying(false)} />
        </div>
      </div>

      {/* Orbiting Modules (Desktop) */}
      {!isMobile && (
        <div className="absolute inset-0 pointer-events-none z-30 flex items-center justify-center" style={{ transform: `translate(${mousePos.x * 0.5}px, ${mousePos.y * 0.5}px)` }}>
          {orbitalItems.map((item) => (
            <div key={item.id} className="absolute pointer-events-auto flex items-center justify-center" style={{ transform: `translate(${item.x}px, ${item.y}px)`, transition: isHovering ? 'transform 0.5s ease-out' : 'none' }} onMouseEnter={() => setIsHovering(true)} onMouseLeave={() => setIsHovering(false)}>
               <button onClick={() => scrollTo(item.id)} className={`group relative flex flex-col items-center justify-center w-[120px] h-[120px] bg-black/40 backdrop-blur-md rounded-2xl border border-white/10 transition-all duration-300 hover:scale-110 hover:z-50 hover:bg-black/80 hover:shadow-[0_0_30px_rgba(0,0,0,0.5)] ${item.border}`} style={{ boxShadow: `0 0 15px ${item.color}20` }}>
                  <div className={`absolute inset-0 rounded-2xl bg-gradient-to-b ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                  <div className="relative z-10 p-3 rounded-full bg-white/5 border border-white/10 mb-2 group-hover:scale-110 transition-transform" style={{ color: item.color }}>{item.icon}</div>
                  <h3 className="relative z-10 text-white font-bold font-orbitron text-xs tracking-wide group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300">{item.title}</h3>
               </button>
            </div>
          ))}
        </div>
      )}

      {isMobile && (
        <div className="absolute bottom-0 w-full px-4 py-8 z-40 bg-gradient-to-t from-black via-black/90 to-transparent">
           <div className="grid grid-cols-2 gap-3 pb-8">
             {DIMENSIONS.map((item) => (
                <button key={item.id} onClick={() => scrollTo(item.id)} className="flex items-center gap-3 p-3 rounded-lg bg-white/10 border border-white/10 backdrop-blur-md active:scale-95 transition-transform shadow-lg">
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
};