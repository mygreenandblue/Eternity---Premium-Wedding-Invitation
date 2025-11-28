import React from 'react';
import FadeIn from './FadeIn';
import { ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-[90vh] w-full overflow-hidden flex items-end pb-12 justify-center">
      {/* Background Image with Ken Burns Effect */}
      <div className="absolute inset-0 overflow-hidden bg-gray-900">
        <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat animate-ken-burns"
            style={{
            backgroundImage: 'url("https://tuart.net/wp-content/uploads/2022/01/DSC07454_resize-min-min-scaled.jpg")',
            }}
        ></div>
        {/* Dark gradient for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
      </div>

      <div className="relative z-10 text-center text-white px-6 w-full max-w-md mb-4">
        <FadeIn direction="down" delay={500}>
             <div className="inline-block border-y-2 border-wedding-200 py-2 px-6 mb-6 bg-black/20 backdrop-blur-sm">
                 <p className="font-serif tracking-[0.4em] uppercase text-sm md:text-base font-bold text-wedding-100 drop-shadow-lg">
                    Save The Date
                 </p>
             </div>
        </FadeIn>
        
        <FadeIn delay={700}>
          <h1 className="font-script text-7xl md:text-8xl mb-6 text-white drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)] leading-none">
            Khoa <span className="text-5xl text-wedding-200">&</span> Linh
          </h1>
        </FadeIn>

        {/* Love Story Summary instead of Date */}
        <FadeIn direction="up" delay={900}>
          <div className="mt-8 space-y-4 px-4">
            <p className="font-serif text-lg md:text-xl text-white/95 italic leading-relaxed drop-shadow-lg text-shadow-lg">
                "Gặp nhau là một cái duyên,<br/>
                bên nhau là một lời hứa,<br/>
                và cùng nhau già đi là một cuộc đời."
            </p>
            <div className="w-24 h-px bg-white/50 mx-auto mt-6"></div>
            <p className="font-sans text-xs uppercase tracking-widest text-wedding-100 mt-4 opacity-80">
                Chúng mình sắp về chung một nhà
            </p>
          </div>
        </FadeIn>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/70 animate-bounce">
        <ChevronDown size={24} />
      </div>
    </section>
  );
};

export default Hero;