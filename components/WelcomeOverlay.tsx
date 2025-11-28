import React, { useState } from 'react';

interface WelcomeOverlayProps {
  onEnter: () => void;
}

const WelcomeOverlay: React.FC<WelcomeOverlayProps> = ({ onEnter }) => {
  const [isOpening, setIsOpening] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [showFlash, setShowFlash] = useState(false);

  const handleEnter = () => {
    setIsUnlocked(true);
    
    // Trigger flash and door opening sequence
    setTimeout(() => {
        setShowFlash(true); // White burst
        setIsOpening(true); // Start door animation
        
        setTimeout(() => {
            onEnter(); 
            // Remove flash
            setTimeout(() => setShowFlash(false), 1000);
            // Hide overlay completely after animations are done
            setTimeout(() => setIsHidden(true), 2500); 
        }, 300);
    }, 800);
  };

  if (isHidden) return null;

  // Using the wide shot image to handle the split better
  const bgImage = "https://tuart.net/wp-content/uploads/2022/01/DSC07454_resize-min-min-scaled.jpg";

  return (
    <div className="absolute inset-0 z-50 overflow-hidden flex items-center justify-center perspective-1000 pointer-events-auto">
      
      {/* Flash Overlay Effect */}
      <div 
        className={`absolute inset-0 z-[60] bg-white pointer-events-none transition-opacity duration-1000 ease-out ${showFlash ? 'opacity-100' : 'opacity-0'}`}
      ></div>

      {/* Container for the window interaction */}
      <div className={`relative w-full h-full flex transform-style-3d ${isHidden ? 'hidden' : ''}`}>
        
        {/* Left Window Pane */}
        <div 
            className={`w-1/2 h-full relative z-20 origin-left border-r border-[#8a704c]/30 transition-all duration-[2000ms] ease-in-out shadow-2xl flex flex-col justify-center items-end ${isOpening ? 'animate-window-open-left' : ''}`}
        >
           <div 
             className="absolute inset-0 bg-no-repeat transition-transform duration-[2000ms]"
             style={{ 
                 backgroundImage: `url('${bgImage}')`,
                 backgroundSize: '200% 100%',
                 backgroundPosition: 'left center' 
             }}
           ></div>
           
           {/* Darker Overlay for better text contrast */}
           <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]"></div>
           <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black/80"></div>
           
           {/* Window Frame Detail (Left) */}
           <div className="absolute right-0 top-0 bottom-0 w-1 bg-gradient-to-l from-[#C6A355] to-[#8a704c] shadow-lg"></div>
        </div>

        {/* Right Window Pane */}
        <div 
            className={`w-1/2 h-full relative z-20 origin-right border-l border-[#8a704c]/30 transition-all duration-[2000ms] ease-in-out shadow-2xl flex flex-col justify-center items-start ${isOpening ? 'animate-window-open-right' : ''}`}
        >
           <div 
             className="absolute inset-0 bg-no-repeat transition-transform duration-[2000ms]"
             style={{ 
                 backgroundImage: `url('${bgImage}')`,
                 backgroundSize: '200% 100%',
                 backgroundPosition: 'right center' 
             }}
           ></div>

           {/* Darker Overlay */}
           <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]"></div>
           <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black/80"></div>

           {/* Window Frame Detail (Right) */}
           <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-r from-[#C6A355] to-[#8a704c] shadow-lg"></div>
        </div>

        {/* Interaction Layer (Lock & Info) */}
        <div className={`absolute inset-0 z-30 flex flex-col items-center justify-center transition-all duration-700 ${isOpening ? 'opacity-0 scale-110 pointer-events-none' : 'opacity-100 scale-100'}`}>
            
            {/* Top Info - Wedding Title */}
            <div className={`text-center mb-12 transition-all duration-700 ${isUnlocked ? 'opacity-0 -translate-y-10' : 'opacity-100'}`}>
                <div className="inline-block border-y border-white/30 py-2 px-6 mb-4 backdrop-blur-sm">
                    <p className="font-sans text-white text-xs md:text-sm uppercase tracking-[0.4em] font-bold drop-shadow-md">
                        Lễ Thành Hôn
                    </p>
                </div>
                <h1 className="font-serif text-6xl md:text-7xl text-transparent bg-clip-text bg-gradient-to-b from-white via-[#FFF8D6] to-[#C6A355] drop-shadow-[0_4px_10px_rgba(0,0,0,0.8)] leading-tight py-2">
                    Khoa <span className="text-white/80 font-light">&</span> Linh
                </h1>
            </div>

            <button 
                onClick={handleEnter}
                disabled={isUnlocked}
                className={`group relative flex flex-col items-center justify-center transition-all duration-500 cursor-pointer p-4`}
            >
                {/* Royal Crest Lock Design */}
                <div className={`relative transition-all duration-700 ${isUnlocked ? 'scale-[2] opacity-0 rotate-180 blur-md' : 'scale-100 hover:scale-105'}`}>
                   
                   {/* Glow Effect / Shimmer */}
                   <div className="absolute inset-0 bg-[#C6A355]/40 rounded-full blur-2xl opacity-50 animate-pulse"></div>

                   {/* Custom Royal Lock SVG */}
                    <svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-2xl filter drop-shadow-[0_0_15px_rgba(255,215,0,0.4)]">
                        <defs>
                            <linearGradient id="royalGold" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
                                <stop offset="0%" stopColor="#FFF8D6" />
                                <stop offset="20%" stopColor="#D4AF37" />
                                <stop offset="50%" stopColor="#FEE180" />
                                <stop offset="80%" stopColor="#8A6000" />
                                <stop offset="100%" stopColor="#D4AF37" />
                            </linearGradient>
                            <linearGradient id="innerShadow" x1="50" y1="20" x2="50" y2="80" gradientUnits="userSpaceOnUse">
                                <stop offset="0%" stopColor="#3E2723" />
                                <stop offset="100%" stopColor="#5D4037" />
                            </linearGradient>
                        </defs>

                        {/* Outer Decorative Ring */}
                        <circle cx="50" cy="50" r="45" stroke="url(#royalGold)" strokeWidth="1.5" fill="none" opacity="0.8" strokeDasharray="1 3" />
                        <circle cx="50" cy="50" r="40" stroke="url(#royalGold)" strokeWidth="0.5" fill="none" opacity="0.6" />

                        {/* Lock Body - Diamond Shape */}
                        <path 
                            d="M50 15 L80 50 L50 85 L20 50 Z" 
                            fill="url(#royalGold)" 
                            stroke="#5D4037" 
                            strokeWidth="1"
                            className="drop-shadow-lg"
                        />
                        
                        {/* Inner Inset */}
                        <path 
                            d="M50 22 L72 50 L50 78 L28 50 Z" 
                            fill="url(#innerShadow)" 
                            opacity="0.9"
                        />

                        {/* Filigree / Ornaments */}
                        <path d="M50 22 C 45 28, 40 30, 35 30" stroke="url(#royalGold)" strokeWidth="0.5" fill="none" />
                        <path d="M50 22 C 55 28, 60 30, 65 30" stroke="url(#royalGold)" strokeWidth="0.5" fill="none" />
                        <path d="M50 78 C 45 72, 40 70, 35 70" stroke="url(#royalGold)" strokeWidth="0.5" fill="none" />
                        <path d="M50 78 C 55 72, 60 70, 65 70" stroke="url(#royalGold)" strokeWidth="0.5" fill="none" />

                        {/* Keyhole */}
                        <g transform="translate(50, 50)">
                            <path d="M-5 -8 A 5 5 0 1 1 5 -8 V 2 L 8 10 H -8 L -5 2 Z" fill="#1A1000" stroke="url(#royalGold)" strokeWidth="1" />
                        </g>

                        {/* Shackle (Top Ring) */}
                        <path d="M35 15 A 15 15 0 0 1 65 15" stroke="url(#royalGold)" strokeWidth="3" fill="none" strokeLinecap="round" />
                    </svg>
                </div>

                <div className={`mt-6 transition-all duration-500 ${isUnlocked ? 'opacity-0 translate-y-4' : 'opacity-100'}`}>
                    <span className="font-sans font-bold text-white text-xs uppercase tracking-[0.2em] border border-white/30 px-4 py-2 rounded-full bg-black/20 backdrop-blur-sm group-hover:bg-white/10 transition-colors">
                        Chạm để mở thiệp
                    </span>
                </div>
            </button>
            
             <div className={`mt-12 transition-all duration-700 ${isUnlocked ? 'opacity-0 translate-y-10' : 'opacity-100'}`}>
                <p className="font-serif italic text-white/80 text-sm tracking-widest">
                    Trân trọng kính mời
                </p>
             </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeOverlay;