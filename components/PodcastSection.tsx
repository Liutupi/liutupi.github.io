import React, { useState, useRef, useEffect } from 'react';
import { PODCAST_EPISODES, NAS_MUSIC_PLAYLIST, CURRENTLY_CONSUMING, PODCAST_LINKS } from '../constants';
import { Mic, PlayCircle, PauseCircle, BookOpen, Film, Music, Clock, Radio, HardDrive, Headphones, ExternalLink, Disc, ChevronDown, ChevronUp, SkipBack, SkipForward } from 'lucide-react';
import { useAudio } from './AudioContext';

export const PodcastSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'podcast' | 'music'>('podcast');
  const { stopBgMusic } = useAudio();
  
  const audioRef = useRef<HTMLAudioElement>(null);
  const [currentTrack, setCurrentTrack] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [expandedDesc, setExpandedDesc] = useState<string | null>(null);
  
  // Audio Progress State
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);

  // Safe data
  const safePodcasts = PODCAST_EPISODES || [];
  const safeMusic = NAS_MUSIC_PLAYLIST || [];
  const safeRecs = CURRENTLY_CONSUMING || [];

  const handlePlay = (url: string) => {
    stopBgMusic();

    if (currentTrack === url) {
      if (isPlaying) {
        audioRef.current?.pause();
        setIsPlaying(false);
      } else {
        audioRef.current?.play();
        setIsPlaying(true);
      }
    } else {
      if (audioRef.current) {
        audioRef.current.src = url;
        audioRef.current.play();
        setCurrentTrack(url);
        setIsPlaying(true);
      }
    }
  };

  const toggleDesc = (id: string) => {
    setExpandedDesc(expandedDesc === id ? null : id);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    setCurrentTime(time);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
    }
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  // Helper to find current track info
  const currentTrackData = (() => {
    const podcast = safePodcasts.find(p => p.audioUrl === currentTrack);
    if (podcast) return { ...podcast, artist: 'Podcast' }; 
    const music = safeMusic.find(m => m.url === currentTrack);
    if (music) return music;
    return null;
  })();

  return (
    <section id="podcast" className="py-20 bg-space-blue relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-neon-purple/5 to-transparent pointer-events-none"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
           <div className="flex items-center space-x-4"><div className="p-3 bg-neon-pink rounded-lg shadow-lg shadow-neon-pink/30 animate-pulse"><Mic className="text-white" size={32} /></div><div><h2 className="text-3xl font-bold font-orbitron text-white">Nothing Impossible</h2><p className="text-neon-pink font-medium">播客 | 音乐 | 精神食粮</p></div></div>
           <div className="flex bg-black/50 p-1 rounded-full border border-white/10">
              <button onClick={() => setActiveTab('podcast')} className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${activeTab === 'podcast' ? 'bg-neon-pink text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}>🎙️ 播客电台</button>
              <button onClick={() => setActiveTab('music')} className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${activeTab === 'music' ? 'bg-neon-cyan text-black shadow-lg' : 'text-gray-400 hover:text-white'}`}>🎵 音乐驿站</button>
           </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-6">
            {activeTab === 'podcast' && (
              <>
                <div className="flex items-center justify-between mb-6 pl-4 border-l-4 border-neon-pink"><h3 className="text-xl font-bold text-white flex items-center gap-2"><HardDrive size={20} className="text-neon-cyan"/> NAS 播客存储</h3><span className="text-xs text-gray-500 bg-black/50 px-2 py-1 rounded border border-gray-700">Audio Archive</span></div>
                {safePodcasts.length > 0 ? safePodcasts.map((ep) => (
                  <div key={ep.id} className={`flex flex-col sm:flex-row bg-white/5 hover:bg-white/10 border ${currentTrack === ep.audioUrl ? 'border-neon-pink' : 'border-white/5'} hover:border-neon-pink/50 rounded-xl overflow-hidden transition-all duration-300 group relative shadow-lg`}>
                    <div className="sm:w-48 sm:h-auto h-48 flex-shrink-0 relative overflow-hidden bg-black"><img src={ep.cover} alt={ep.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" /><div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer" onClick={() => ep.audioUrl && handlePlay(ep.audioUrl)}>{currentTrack === ep.audioUrl && isPlaying ? <PauseCircle size={48} className="text-neon-pink drop-shadow-lg scale-95 group-hover:scale-110 transition-transform" /> : <PlayCircle size={48} className="text-neon-pink drop-shadow-lg scale-95 group-hover:scale-110 transition-transform" />}</div></div>
                    <div className="p-6 flex flex-col flex-grow min-w-0"><div className="flex items-center space-x-3 text-xs text-gray-400 mb-2"><span className="flex items-center"><Clock size={12} className="mr-1"/> {ep.duration}</span><span className="text-gray-600">|</span><span>{ep.date}</span></div><h4 className={`text-xl font-bold mb-2 transition-colors ${currentTrack === ep.audioUrl ? 'text-neon-pink' : 'text-white group-hover:text-neon-pink'}`}>{ep.title}</h4>
                      <div className="relative mb-4"><p className={`text-gray-400 text-sm whitespace-pre-wrap transition-all duration-300 ${expandedDesc === ep.id ? '' : 'line-clamp-2'}`}>{ep.description}</p><button onClick={() => toggleDesc(ep.id)} className="text-[10px] text-neon-cyan hover:text-white mt-1 flex items-center gap-1 focus:outline-none">{expandedDesc === ep.id ? <><ChevronUp size={10}/> 收起</> : <><ChevronDown size={10}/> 展开全文</>}</button></div>
                      <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5"><div className="flex space-x-2"><span className="px-2 py-1 bg-white/5 border border-white/10 text-[10px] text-gray-300 rounded">ICU日记</span></div><button onClick={() => ep.audioUrl && handlePlay(ep.audioUrl)} className={`text-xs flex items-center gap-1 hover:text-white transition-colors px-3 py-1.5 rounded-full border ${currentTrack === ep.audioUrl && isPlaying ? 'bg-neon-pink text-white border-neon-pink' : 'text-neon-cyan border-neon-cyan/30 hover:bg-neon-cyan/10'}`}><Headphones size={12}/> {currentTrack === ep.audioUrl && isPlaying ? '暂停播放' : '点击播放'}</button></div></div>
                  </div>
                )) : <div className="text-gray-500 text-center py-10 border border-dashed border-gray-700 rounded-xl">暂无播客节目，请运行 scan_all.js</div>}
              </>
            )}
            {activeTab === 'music' && (
              <>
                 <div className="flex items-center justify-between mb-6 pl-4 border-l-4 border-neon-cyan"><h3 className="text-xl font-bold text-white flex items-center gap-2"><Disc size={20} className="text-neon-pink animate-spin-slow"/> 原创音乐 & NAS 收藏</h3><span className="text-xs text-gray-500 bg-black/50 px-2 py-1 rounded border border-gray-700">Lossless Audio</span></div>
                <div className="grid grid-cols-1 gap-4">
                  {safeMusic.length > 0 ? safeMusic.map((track) => (
                    <div key={track.id} className={`bg-black/40 border rounded-xl p-4 flex items-center gap-4 hover:bg-white/5 transition-colors group cursor-pointer ${currentTrack === track.url ? 'border-neon-cyan bg-white/5' : 'border-white/10'}`} onClick={() => handlePlay(track.url)}>
                       <div className="w-16 h-16 rounded-md overflow-hidden relative flex-shrink-0"><img src={track.cover} alt={track.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform"/><div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity">{currentTrack === track.url && isPlaying ? <PauseCircle className="text-neon-cyan"/> : <PlayCircle className="text-neon-cyan"/>}</div></div>
                       <div className="flex-grow min-w-0"><h4 className={`font-bold truncate ${currentTrack === track.url ? 'text-neon-cyan' : 'text-white'}`}>{track.title}</h4><p className="text-gray-400 text-sm truncate">{track.artist} - {track.album}</p></div>
                       {currentTrack === track.url && isPlaying && (<div className="hidden sm:flex items-end gap-1 h-8 w-24">{[...Array(8)].map((_, i) => (<div key={i} className="w-2 bg-neon-cyan/50 rounded-t-sm" style={{ height: '100%', animation: `pulse 0.8s infinite ${i * 0.1}s alternate` }}></div>))}</div>)}
                       <div className="text-gray-500 text-xs font-mono">{track.duration}</div>
                    </div>
                  )) : <div className="text-gray-500 text-center py-10 border border-dashed border-gray-700 rounded-xl">暂无音乐，请运行 scan_all.js</div>}
                </div>
              </>
            )}
          </div>
          <div className="lg:col-span-1 space-y-8">
            <div className="p-6 bg-gradient-to-br from-gray-900 to-black rounded-xl border border-white/10 shadow-xl relative overflow-hidden group">
               <div className="absolute -right-10 -top-10 w-32 h-32 bg-neon-purple/20 rounded-full blur-3xl group-hover:bg-neon-purple/30 transition-colors"></div>
               <h4 className="text-sm font-bold text-gray-300 mb-4 uppercase tracking-wider flex items-center gap-2 relative z-10"><Radio size={14} className="text-neon-purple" /> 全平台订阅</h4>
               <div className="grid grid-cols-1 gap-3 relative z-10">
                 <a href={PODCAST_LINKS.xiaoyuzhou} target="_blank" rel="noreferrer" className="flex items-center justify-between px-4 py-3 bg-[#222] hover:bg-white hover:text-black text-white rounded-lg transition-all duration-300 group/btn border border-white/5"><div className="flex items-center gap-3"><span className="text-xl">🪐</span><span className="font-bold">小宇宙</span></div><ExternalLink size={16} className="opacity-0 group-hover/btn:opacity-100 transition-opacity"/></a>
                 <a href={PODCAST_LINKS.ximalaya} target="_blank" rel="noreferrer" className="flex items-center justify-between px-4 py-3 bg-[#222] hover:bg-[#ff3d00] text-white rounded-lg transition-all duration-300 group/btn border border-white/5"><div className="flex items-center gap-3"><span className="text-xl">🏔️</span><span className="font-bold">喜马拉雅</span></div><ExternalLink size={16} className="opacity-0 group-hover/btn:opacity-100 transition-opacity"/></a>
                 <a href={PODCAST_LINKS.wechatChannels} target="_blank" rel="noreferrer" className="flex items-center justify-between px-4 py-3 bg-[#222] hover:bg-[#07c160] hover:text-white text-white rounded-lg transition-all duration-300 group/btn border border-white/5"><div className="flex items-center gap-3"><span className="text-xl">📹</span><span className="font-bold">微信视频号</span></div><ExternalLink size={16} className="opacity-0 group-hover/btn:opacity-100 transition-opacity"/></a>
               </div>
            </div>
            <div>
                <h3 className="text-xl font-bold text-white mb-6 border-l-4 border-neon-cyan pl-4">近期推荐书籍及电影</h3>
                <div className="space-y-4">{safeRecs.map((item) => (<div key={item.id} className="relative group overflow-hidden rounded-xl bg-black border border-white/10 p-4 hover:border-neon-cyan/30 transition-colors"><div className="absolute top-0 right-0 p-2 opacity-20 group-hover:opacity-100 transition-opacity">{item.type === 'book' && <BookOpen className="text-neon-cyan"/>}{item.type === 'movie' && <Film className="text-neon-purple"/>}{item.type === 'music' && <Music className="text-neon-pink"/>}</div><div className="flex items-start space-x-4"><img src={item.cover} alt={item.title} className="w-16 h-24 object-cover rounded shadow-lg" /><div><div className="text-[10px] uppercase text-gray-500 font-bold mb-1 tracking-wider">{item.type === 'music' ? 'LISTENING' : item.type === 'book' ? 'READING' : 'WATCHING'}</div><h4 className="text-white font-bold text-sm leading-tight mb-1">{item.title}</h4><p className="text-gray-400 text-xs mb-2">{item.artist}</p><p className="text-gray-500 text-xs italic line-clamp-2">"{item.description}"</p></div></div></div>))}</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Hidden Audio Element */}
      <audio 
        ref={audioRef} 
        onEnded={() => setIsPlaying(false)} 
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        className="hidden" 
        controls 
      />

      {/* Sticky Bottom Player */}
      {currentTrack && (
        <div className="fixed bottom-0 left-0 right-0 bg-black/95 backdrop-blur-xl border-t border-white/10 p-2 sm:p-3 z-50 animate-slide-up shadow-[0_-5px_30px_rgba(0,0,0,0.8)]">
           <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between px-4 gap-4">
              
              {/* Left: Vinyl & Info */}
              <div className="flex items-center gap-4 w-full md:w-auto">
                 {/* Spinning Vinyl */}
                 {/* We keep the 'animate-[spin_3s_linear_infinite]' class always, but toggle animationPlayState via style */}
                 <div 
                    className="relative w-14 h-14 sm:w-16 sm:h-16 flex-shrink-0 rounded-full border-4 border-[#1a1a1a] shadow-xl overflow-hidden animate-[spin_3s_linear_infinite]" 
                    style={{animationPlayState: isPlaying ? 'running' : 'paused'}}
                 >
                    {/* Vinyl grooves simulation */}
                    <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(30,30,30,1)_0%,rgba(10,10,10,1)_100%)]"></div>
                    <div className="absolute inset-0 bg-[repeating-radial-gradient(#000_0px,#000_2px,#222_3px,#000_4px)] opacity-30"></div>
                    {/* Cover Art (Label) */}
                    <div className="absolute inset-4 rounded-full overflow-hidden border border-gray-800">
                       <img src={currentTrackData?.cover} alt="Cover" className="w-full h-full object-cover" />
                    </div>
                    {/* Center Hole */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-black rounded-full border border-gray-600 z-20"></div>
                    {/* Shine */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent pointer-events-none z-10"></div>
                 </div>

                 <div className="flex-grow min-w-0 overflow-hidden">
                    <div className="flex items-center gap-2">
                       <h4 className="text-white font-bold truncate text-sm sm:text-base max-w-[200px]">{currentTrackData?.title || "Unknown Track"}</h4>
                       <span className="text-[10px] px-1.5 py-0.5 rounded bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/20 hidden sm:inline-block">Hi-Res</span>
                    </div>
                    <div className="text-xs text-gray-400 font-mono truncate">{currentTrackData?.artist || "Unknown Artist"}</div>
                 </div>
              </div>

              {/* Center/Right: Controls & Progress */}
              <div className="flex flex-col w-full md:w-1/2 lg:w-2/5 gap-2">
                 <div className="flex items-center justify-center gap-6">
                    <button className="text-gray-500 hover:text-white transition-colors active:scale-95"><SkipBack size={20}/></button>
                    <button 
                      onClick={() => { if (audioRef.current) { if (isPlaying) audioRef.current.pause(); else audioRef.current.play(); setIsPlaying(!isPlaying); } }} 
                      className="p-2 hover:bg-white/10 rounded-full transition-colors group relative active:scale-95"
                    >
                      <div className={`absolute inset-0 bg-neon-cyan/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity`}></div>
                      {isPlaying ? <PauseCircle size={40} className="text-neon-cyan relative z-10"/> : <PlayCircle size={40} className="text-neon-cyan relative z-10"/>}
                    </button>
                    <button className="text-gray-500 hover:text-white transition-colors active:scale-95"><SkipForward size={20}/></button>
                 </div>

                 <div className="flex items-center gap-3 text-[10px] sm:text-xs font-mono text-gray-400 w-full">
                    <span className="w-10 text-right">{formatTime(currentTime)}</span>
                    <input
                      type="range"
                      min="0"
                      max={duration || 0}
                      value={currentTime}
                      onChange={handleSeek}
                      className="flex-grow h-1.5 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-neon-cyan hover:h-2 transition-all"
                    />
                    <span className="w-10">{formatTime(duration)}</span>
                 </div>
              </div>

              {/* Desktop Spacer / Volume Placeholder */}
              <div className="hidden md:block w-auto min-w-[100px]"></div>
           </div>
        </div>
      )}
    </section>
  );
};