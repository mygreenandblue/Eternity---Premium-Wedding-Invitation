import React from 'react';
import { Facebook, MessageCircle, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-wedding-900 text-wedding-100 py-10 text-center pb-24 border-t border-wedding-800/50">
      
      <div className="flex flex-col items-center justify-center space-y-4">
          <div className="flex items-center gap-2 font-serif font-bold text-xl tracking-wider text-wedding-300">
             <Heart size={20} className="fill-wedding-300" />
             Wedding4u
          </div>
          
          <div className="flex gap-6 mt-2">
              <a href="#" className="w-10 h-10 rounded-full bg-wedding-800 flex items-center justify-center text-wedding-300 hover:bg-wedding-700 hover:text-white transition-colors">
                  <span className="font-bold text-xs">Zalo</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-wedding-800 flex items-center justify-center text-wedding-300 hover:bg-wedding-700 hover:text-white transition-colors">
                  <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-wedding-800 flex items-center justify-center text-wedding-300 hover:bg-wedding-700 hover:text-white transition-colors">
                  <span className="font-bold text-[10px]">TikTok</span>
              </a>
          </div>

          <p className="font-sans text-[10px] opacity-40 uppercase tracking-widest mt-4">
            Designed by Wedding4u
          </p>
      </div>
    </footer>
  );
};

export default Footer;