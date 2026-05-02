import React, { useState, useEffect } from 'react';
import { Menu, X, Rocket, BookOpen, Mic, Image, MessageSquare, GraduationCap } from 'lucide-react';
import { SectionId } from '../types';

export const NavBar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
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
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-space-black/90 backdrop-blur-md border-b border-white/10 py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-12">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => scrollTo(SectionId.HERO)}>
            <span className="font-orbitron text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-neon-cyan to-neon-purple">
              土皮的多维宇宙
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="flex items-center space-x-2 text-gray-300 hover:text-neon-cyan transition-colors duration-200 text-sm font-medium"
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white p-2"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-space-blue/95 backdrop-blur-xl border-b border-white/10 absolute w-full">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="flex items-center space-x-3 w-full text-left text-gray-300 hover:text-neon-cyan hover:bg-white/5 px-3 py-3 rounded-md text-base font-medium transition-colors"
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};