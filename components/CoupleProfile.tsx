import React from 'react';
import FadeIn from './FadeIn';

const CoupleProfile: React.FC = () => {
  // Using the shared high quality image for both as requested for compliance, 
  // but would normally use distinct headshots.
  const commonImage = "https://tuart.net/wp-content/uploads/2022/01/DSC07454_resize-min-min-scaled.jpg";

  return (
    <section className="py-16 bg-white px-4 overflow-hidden">
      <FadeIn className="text-center mb-10">
        <h2 className="text-4xl font-serif text-wedding-800 mb-2">Cô Dâu & Chú Rể</h2>
        <div className="w-20 h-1 bg-wedding-300 mx-auto rounded-full"></div>
      </FadeIn>

      <div className="max-w-md mx-auto relative">
        {/* Decorative Line */}
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-wedding-200 -translate-x-1/2 hidden md:block"></div>

        {/* Groom */}
        <FadeIn direction="right" className="mb-12 md:mb-16">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="relative group">
                <div className="absolute inset-0 bg-wedding-300 rounded-tl-[3rem] rounded-br-[3rem] translate-x-2 translate-y-2 transition-transform group-hover:translate-x-3 group-hover:translate-y-3"></div>
                <div className="w-48 h-64 bg-gray-200 rounded-tl-[3rem] rounded-br-[3rem] overflow-hidden relative z-10 shadow-lg">
                    <img 
                        src={commonImage} 
                        alt="Chú Rể" 
                        className="w-full h-full object-cover object-center"
                        style={{ objectPosition: '20% 50%' }} // Artificial crop
                    />
                </div>
            </div>
            
            <div className="text-center md:text-left md:flex-1">
                <h3 className="font-script text-5xl text-wedding-800 mb-1">Khoa</h3>
                <p className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-wedding-500 mb-3">Chú Rể</p>
                <p className="text-gray-600 font-serif text-sm italic leading-relaxed">
                "Hạnh phúc không phải là điểm đến, mà là hành trình chúng ta đi cùng nhau."
                </p>
            </div>
          </div>
        </FadeIn>

        {/* Bride */}
        <FadeIn direction="left">
          <div className="flex flex-col md:flex-row-reverse items-center gap-6">
            <div className="relative group">
                <div className="absolute inset-0 bg-wedding-400 rounded-tr-[3rem] rounded-bl-[3rem] -translate-x-2 translate-y-2 transition-transform group-hover:-translate-x-3 group-hover:translate-y-3"></div>
                <div className="w-48 h-64 bg-gray-200 rounded-tr-[3rem] rounded-bl-[3rem] overflow-hidden relative z-10 shadow-lg">
                    <img 
                        src={commonImage} 
                        alt="Cô Dâu" 
                        className="w-full h-full object-cover"
                        style={{ objectPosition: '80% 50%' }} // Artificial crop
                    />
                </div>
            </div>
            
            <div className="text-center md:text-right md:flex-1">
                <h3 className="font-script text-5xl text-wedding-800 mb-1">Linh</h3>
                <p className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-wedding-500 mb-3">Cô Dâu</p>
                <p className="text-gray-600 font-serif text-sm italic leading-relaxed">
                "Em tìm thấy anh, và em tìm thấy chính mình trong nụ cười của anh."
                </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default CoupleProfile;