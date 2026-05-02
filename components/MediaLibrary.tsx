import React from 'react';
import { FAVORITE_LIBRARY } from '../constants';
import { Download, Eye } from 'lucide-react';

export const MediaLibrary: React.FC = () => {
  const safeLibrary = FAVORITE_LIBRARY || [];

  return (
    <section id="library" className="py-20 bg-space-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16"><h2 className="text-3xl md:text-4xl font-bold font-orbitron mb-4 text-white"><span className="text-neon-purple">私人</span>资源库 (Resources)</h2><p className="text-gray-400">收藏我喜爱的书籍、电影与音乐，供访客浏览与下载。</p></div>
        {safeLibrary.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {safeLibrary.map((item) => (
              <div key={item.id} className="group relative aspect-[2/3] rounded-xl overflow-hidden bg-gray-900 cursor-pointer border border-white/5 hover:border-neon-purple/50 transition-colors">
                <img src={item.cover} alt={item.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 group-hover:grayscale-0 grayscale" onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.parentElement.style.backgroundColor = '#2d2d2d'; e.currentTarget.parentElement.innerHTML = `<div class="flex items-center justify-center h-full text-gray-500 font-bold px-4 text-center">${item.title}</div>`; }} />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                  <span className="text-xs text-neon-cyan font-bold uppercase tracking-wider mb-1">{item.type === 'book' ? '书籍' : item.type === 'movie' ? '电影' : '音乐'}</span>
                  <h3 className="text-white font-bold leading-tight mb-1 line-clamp-2">{item.title}</h3>
                  <p className="text-gray-300 text-xs mb-4">{item.artist}</p>
                  <div className="flex space-x-2"><a href={item.link} target="_blank" rel="noopener noreferrer" className="flex-1 py-2 bg-white/20 hover:bg-neon-purple text-white rounded text-xs font-bold transition-colors flex items-center justify-center gap-1"><Eye size={14}/> 预览</a><a href={item.link} download className="flex-1 py-2 bg-white/20 hover:bg-neon-cyan hover:text-black text-white rounded text-xs font-bold transition-colors flex items-center justify-center gap-1"><Download size={14}/> 下载</a></div>
                </div>
              </div>
            ))}
            <div className="aspect-[2/3] rounded-xl border-2 border-dashed border-gray-800 flex flex-col items-center justify-center hover:border-gray-600 transition-colors cursor-pointer group"><span className="text-4xl mb-2 text-gray-700 group-hover:text-neon-cyan transition-colors">+</span><span className="text-gray-600 font-orbitron group-hover:text-white transition-colors">更多收藏...</span></div>
          </div>
        ) : (
          <div className="text-center py-20 border border-dashed border-gray-800 rounded-xl text-gray-500">
            暂无资源，请使用 scan_all.js 扫描 public/library_books
          </div>
        )}
      </div>
    </section>
  );
};