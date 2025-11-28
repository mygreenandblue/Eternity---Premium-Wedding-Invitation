import React from 'react';
import FadeIn from './FadeIn';

const Story: React.FC = () => {
  return (
    <section id="story" className="py-16 px-4 bg-white relative overflow-hidden">
      {/* Decorative background text */}
      <div className="absolute top-10 left-0 text-[10rem] font-script text-wedding-50 opacity-40 leading-none pointer-events-none -translate-x-1/2">Love</div>
      
      <div className="max-w-md mx-auto relative z-10">
        <FadeIn className="mb-12 text-right">
          <h2 className="text-5xl font-script text-wedding-800 relative z-10 inline-block">
            Chuyện Tình
            <span className="block text-xl font-serif text-wedding-400 tracking-widest uppercase mt-2 text-right">Của Chúng Mình</span>
          </h2>
        </FadeIn>

        <div className="relative h-[500px] mb-12">
           {/* Unconventional Layout: Image shifted left, Text overlapping right */}
           <FadeIn direction="right" className="absolute top-0 left-0 w-3/4 z-10 h-full">
              <div className="relative w-full h-full overflow-hidden rounded-sm shadow-2xl group">
                <img 
                    src="https://tuart.net/wp-content/uploads/2022/01/DSC07454_resize-min-min-scaled.jpg" 
                    alt="Khoa & Linh" 
                    className="w-full h-full object-cover transition-transform duration-[2000ms] ease-out group-hover:scale-110"
                />
                <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-wedding-100 -z-10"></div>
              </div>
           </FadeIn>

           <FadeIn direction="up" delay={300} className="absolute bottom-10 right-0 w-2/3 bg-white/95 backdrop-blur-md p-6 shadow-xl z-20 border-l-4 border-wedding-400">
              <p className="text-wedding-800 font-serif text-lg italic leading-relaxed mb-4">
                "Gặp nhau là duyên, đi bên nhau là nợ, và ở lại bên nhau là cả một sự cố gắng."
              </p>
              <p className="text-wedding-600 font-sans text-xs leading-loose font-light text-justify">
                Tình yêu không phải là tìm thấy một người hoàn hảo, mà là học cách yêu một người không hoàn hảo theo một cách trọn vẹn.
              </p>
           </FadeIn>
        </div>
        
        {/* Second block - Text left, decoration right */}
        <div className="flex justify-end relative mt-16">
             <div className="absolute top-1/2 right-full translate-x-1/2 -translate-y-1/2 w-px h-32 bg-wedding-300"></div>
             <FadeIn delay={400} className="w-3/4 pl-8 border-l border-wedding-200">
                 <p className="font-script text-3xl text-wedding-500 mb-2">Our Destiny</p>
                 <p className="text-wedding-600 font-sans text-xs">
                    Cùng nhau viết tiếp những chương mới của cuộc đời, nơi mỗi ngày đều là một ngày hạnh phúc.
                 </p>
             </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default Story;