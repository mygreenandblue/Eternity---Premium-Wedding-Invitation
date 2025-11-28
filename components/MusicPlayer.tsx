import React from 'react';
import { Music, Pause } from 'lucide-react';

interface MusicPlayerProps {
  isPlaying: boolean;
  onToggle: () => void;
}

const MusicPlayer: React.FC<MusicPlayerProps> = ({ isPlaying, onToggle }) => {
  return (
    <button 
      onClick={onToggle}
      className={`w-10 h-10 flex items-center justify-center rounded-full shadow-md border border-wedding-200 transition-all duration-300 backdrop-blur-sm z-50 ${isPlaying ? 'bg-wedding-400/80 text-white animate-spin-slow' : 'bg-white/80 text-wedding-400'}`}
      aria-label={isPlaying ? "Pause Music" : "Play Music"}
    >
      {isPlaying ? <Music size={16} /> : <Pause size={16} />}
    </button>
  );
};

export default MusicPlayer;