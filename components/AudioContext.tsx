import React, { createContext, useState, useContext, ReactNode } from 'react';

interface AudioContextType {
  isBgMusicPlaying: boolean;
  setBgMusicPlaying: (playing: boolean) => void;
  stopBgMusic: () => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export const AudioProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isBgMusicPlaying, setIsBgMusicPlaying] = useState(false);

  const stopBgMusic = () => {
    setIsBgMusicPlaying(false);
  };

  return (
    <AudioContext.Provider value={{ isBgMusicPlaying, setBgMusicPlaying: setIsBgMusicPlaying, stopBgMusic }}>
      {children}
    </AudioContext.Provider>
  );
};

export const useAudio = () => {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
};