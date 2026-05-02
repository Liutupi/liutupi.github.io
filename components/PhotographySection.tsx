import React, { useState } from 'react';
import { Camera, PlayCircle, X, Download, AlertCircle } from 'lucide-react';
import { useAudio } from './AudioContext';

const GALLERY_ITEMS = [
  // === GALLERY_SCAN_START ===
  { type: 'video', src: '/videos/人像三要素.mp4', title: '人像三要素', cover: '/videos/人像三要素.jpeg' },
  { type: 'video', src: '/videos/人最大的烦恼就是记性太好.mp4', title: '人最大的烦恼就是记性太好', cover: '/videos/人最大的烦恼就是记性太好.png' },
  { type: 'video', src: '/videos/兴宁娃的诗与梦.mp4', title: '兴宁娃的诗与梦', cover: '/videos/兴宁娃的诗与梦.png' },
  { type: 'video', src: '/videos/出发吧，去做一个有趣的人.mp4', title: '出发吧，去做一个有趣的人', cover: '/videos/出发吧，去做一个有趣的人.jpg' },
  { type: 'video', src: '/videos/勒是雾都.mp4', title: '勒是雾都', cover: '/videos/勒是雾都.jpg' },
  { type: 'video', src: '/videos/听政府的话.mp4', title: '听政府的话', cover: '/videos/听政府的话.png' },
  { type: 'video', src: '/videos/呼吸之歌.mp4', title: '呼吸之歌', cover: '/videos/呼吸之歌.jpg' },
  { type: 'video', src: '/videos/她们的故事.mp4', title: '她们的故事', cover: '/videos/她们的故事.jpg' },
  { type: 'video', src: '/videos/我是刘土皮.mp4', title: '我是刘土皮', cover: '/videos/我是刘土皮.png' },
  { type: 'video', src: '/videos/我有一个朋友.mp4', title: '我有一个朋友', cover: '/videos/我有一个朋友.png' },
  { type: 'video', src: '/videos/我的妈妈.mp4', title: '我的妈妈', cover: '/videos/我的妈妈.png' },
  { type: 'video', src: '/videos/护士节快乐.mp4', title: '护士节快乐', cover: '/videos/护士节快乐.png' },
  { type: 'video', src: '/videos/旅行的意义.mp4', title: '旅行的意义', cover: '/videos/旅行的意义.png' },
  { type: 'video', src: '/videos/时间的尽头.mp4', title: '时间的尽头', cover: '/videos/时间的尽头.jpg' },
  { type: 'video', src: '/videos/桂林山水.mp4', title: '桂林山水', cover: '/videos/桂林山水.png' },
  { type: 'video', src: '/videos/活成 自己喜欢的样子.mp4', title: '活成 自己喜欢的样子', cover: '/videos/活成 自己喜欢的样子.jpeg' },
  { type: 'video', src: '/videos/白衣赞歌.mp4', title: '白衣赞歌', cover: '/videos/白衣赞歌.jpg' },
  { type: 'video', src: '/videos/西医的故事.mp4', title: '西医的故事', cover: '/videos/西医的故事.jpg' },
  { type: 'video', src: '/videos/路过人间.MP4', title: '路过人间', cover: '/videos/路过人间.png' },
  { type: 'video', src: '/videos/送给高考学子的歌.mp4', title: '送给高考学子的歌', cover: '/videos/送给高考学子的歌.png' },
  { type: 'video', src: '/videos/重症一起进修打怪的兄弟.MP4', title: '重症一起进修打怪的兄弟', cover: '/videos/重症一起进修打怪的兄弟.jpeg' },
  { type: 'video', src: '/videos/黄风岭八百里.mp4', title: '黄风岭八百里', cover: '/videos/黄风岭八百里.png' },
  { type: 'image', src: '/gallery/古风.png', title: '古风' },
  { type: 'image', src: '/gallery/城市光影.png', title: '城市光影' },
  { type: 'image', src: '/gallery/巨大的贫民窟.png', title: '巨大的贫民窟' },
  { type: 'image', src: '/gallery/氛围鱼缸.jpeg', title: '氛围鱼缸' },
  { type: 'image', src: '/gallery/生日快乐.png', title: '生日快乐' },
  { type: 'image', src: '/gallery/自由探索.jpeg', title: '自由探索' },
  { type: 'image', src: '/gallery/菜市场.png', title: '菜市场' },
  { type: 'image', src: '/gallery/萌狗.png', title: '萌狗' },
  { type: 'image', src: '/gallery/萌猫.png', title: '萌猫' },
  { type: 'image', src: '/gallery/西装.png', title: '西装' },
  { type: 'image', src: '/gallery/雨中的女孩.png', title: '雨中的女孩' }
  // === GALLERY_SCAN_END ===
];

export const PhotographySection: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const { stopBgMusic } = useAudio();

  const images = GALLERY_ITEMS.filter(item => item.type === 'image');
  const videos = GALLERY_ITEMS.filter(item => item.type === 'video');

  const handleOpen = (item: any) => {
    setSelectedItem(item);
    if (item.type === 'video') {
      stopBgMusic();
    }
  };

  return (
    <section id="photography" className="py-20 bg-space-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12"><h2 className="text-3xl font-bold text-white flex items-center gap-3"><Camera className="text-neon-cyan"/> 光影记录 (Visual Memory)</h2></div>
        {videos.length > 0 && (
          <div className="mb-16"><h3 className="text-xl font-bold text-gray-300 mb-6 border-l-4 border-neon-purple pl-4">动态影像 (Videos)</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {videos.map((video, index) => (
                <div key={index} className="group relative rounded-xl overflow-hidden bg-gray-900 border border-white/10 shadow-lg hover:border-neon-purple/50 transition-all flex flex-col">
                  <div className="relative w-full pt-[56.25%] bg-black cursor-pointer overflow-hidden" onClick={() => handleOpen(video)}>
                    <div className="absolute inset-0 flex items-center justify-center">{video.cover ? (<><img src={video.cover} className="absolute inset-0 w-full h-full object-cover blur-xl opacity-50" alt="" /><img src={video.cover} className="relative h-full w-full object-contain z-10" alt={video.title} /></>) : (<div className="flex flex-col items-center justify-center text-gray-600 gap-2"><Camera size={32} /><span className="text-[10px] uppercase">No Cover</span></div>)}<div className="absolute inset-0 flex items-center justify-center z-20"><PlayCircle size={48} className="text-white/90 group-hover:text-neon-purple transition-colors drop-shadow-lg scale-90 group-hover:scale-110 duration-300"/></div></div>
                  </div>
                  <div className="p-3 bg-[#111] z-20 relative"><p className="text-sm font-bold text-gray-300 truncate" title={video.title}>{video.title}</p></div>
                </div>
              ))}
            </div>
          </div>
        )}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
          {images.map((img, index) => (
            <div key={index} className="break-inside-avoid relative group rounded-lg overflow-hidden cursor-zoom-in border border-white/5" onClick={() => handleOpen(img)}>
              <img src={img.src} alt={img.title} className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors pointer-events-none"></div>
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"><span className="text-white text-xs font-bold">{img.title}</span></div>
            </div>
          ))}
        </div>
      </div>
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-4 animate-fade-in">
          <button className="absolute top-6 right-6 text-gray-400 hover:text-white p-2 bg-white/10 rounded-full transition-colors z-50" onClick={() => setSelectedItem(null)}><X size={32} /></button>
          <div className="max-w-6xl w-full h-full flex flex-col items-center justify-center p-4">
            {selectedItem.type === 'video' ? (
              <div className="relative w-full h-full flex items-center justify-center"><video src={selectedItem.src} controls autoPlay playsInline className="max-w-full max-h-[85vh] rounded-lg shadow-2xl border border-white/10 bg-black">您的浏览器不支持此视频格式。</video><div className="absolute bottom-[-40px] text-gray-500 text-xs flex items-center gap-2"><AlertCircle size={12}/> 如果无法播放或只有声音，请尝试下载后观看，或将视频转码为 H.264 MP4 格式。</div></div>
            ) : (<img src={selectedItem.src} alt={selectedItem.title} className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl" />)}
            <div className="absolute bottom-8 left-0 right-0 flex justify-center pointer-events-none">
               <div className="bg-black/60 backdrop-blur-md px-6 py-3 rounded-full border border-white/10 flex items-center gap-6 pointer-events-auto"><h3 className="text-white font-bold truncate max-w-md">{selectedItem.title}</h3><a href={selectedItem.src} download className="flex items-center gap-2 px-4 py-1.5 bg-neon-cyan/20 text-neon-cyan hover:bg-neon-cyan hover:text-black rounded-full transition-colors font-bold text-xs"><Download size={14}/> 下载原文件</a></div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};