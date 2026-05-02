import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black py-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-gray-500 mb-2">© {new Date().getFullYear()} 土皮的多维宇宙 (Tupi's Multiverse). All Rights Reserved.</p>
        <p className="text-gray-700 text-sm">
          挂载于绿联 NAS | 基于 React & Tailwind 构建
        </p>
      </div>
    </footer>
  );
};