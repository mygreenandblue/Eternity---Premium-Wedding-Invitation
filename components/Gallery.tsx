import React, { useState } from 'react';
import FadeIn from './FadeIn';
import { X } from 'lucide-react';
import { GalleryImage } from '../types';

const tuartSource = "https://tuart.net/wp-content/uploads/2022/01/DSC07454_resize-min-min-scaled.jpg";

const images: GalleryImage[] = [
  { id: 1, category: 'pre-wedding', src: tuartSource, alt: 'Tuart Gallery 1' },
  { id: 2, category: 'pre-wedding', src: tuartSource, alt: 'Tuart Gallery 2' },
  { id: 3, category: 'pre-wedding', src: tuartSource, alt: 'Tuart Gallery 3' },
  { id: 4, category: 'party', src: tuartSource, alt: 'Tuart Gallery 4' },
  { id: 5, category: 'ceremony', src: tuartSource, alt: 'Tuart Gallery 5' },
];

const Gallery: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  return (
    <section id="gallery" className="py-16 bg-wedding-50 overflow-hidden">
      <div className="px-4">
        <FadeIn className="text-center mb-10">
          <h2 className="text-4xl font-script text-wedding-800 mb-2">Album Ảnh Cưới</h2>
        </FadeIn>

        {/* Unconventional Scattered Layout */}
        <div className="relative h-[600px] w-full max-w-md mx-auto">
            {/* Image 1 - Top Left Large */}
            <FadeIn delay={0} className="absolute top-0 left-0 w-[55%] z-10">
                <div onClick={() => setSelectedImage(images[0])} className="shadow-lg transform -rotate-2 hover:rotate-0 transition-transform duration-500 cursor-pointer">
                    <img src={images[0].src} alt="" className="w-full h-auto object-cover border-4 border-white aspect-[3/4]" />
                </div>
            </FadeIn>

             {/* Image 2 - Top Right Small */}
             <FadeIn delay={200} className="absolute top-8 right-0 w-[40%] z-20">
                <div onClick={() => setSelectedImage(images[1])} className="shadow-lg transform rotate-3 hover:rotate-0 transition-transform duration-500 cursor-pointer">
                    <img src={images[1].src} alt="" className="w-full h-auto object-cover border-4 border-white aspect-square" />
                </div>
            </FadeIn>

            {/* Image 3 - Center Overlay */}
            <FadeIn delay={400} className="absolute top-1/3 left-1/4 w-[45%] z-30">
                <div onClick={() => setSelectedImage(images[2])} className="shadow-2xl transform rotate-1 hover:scale-105 transition-transform duration-500 cursor-pointer">
                    <img src={images[2].src} alt="" className="w-full h-auto object-cover border-4 border-white aspect-[4/5]" />
                </div>
            </FadeIn>

             {/* Image 4 - Bottom Left */}
             <FadeIn delay={600} className="absolute bottom-10 left-2 w-[40%] z-20">
                <div onClick={() => setSelectedImage(images[3])} className="shadow-lg transform -rotate-3 hover:rotate-0 transition-transform duration-500 cursor-pointer">
                    <img src={images[3].src} alt="" className="w-full h-auto object-cover border-4 border-white aspect-square" />
                </div>
            </FadeIn>

             {/* Image 5 - Bottom Right Large */}
             <FadeIn delay={800} className="absolute bottom-0 right-0 w-[50%] z-10">
                <div onClick={() => setSelectedImage(images[4])} className="shadow-lg transform rotate-2 hover:rotate-0 transition-transform duration-500 cursor-pointer">
                    <img src={images[4].src} alt="" className="w-full h-auto object-cover border-4 border-white aspect-[3/4]" />
                </div>
            </FadeIn>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div 
            className="absolute inset-0 z-50 bg-black/95 flex items-center justify-center p-2 animate-fade-in-up"
            onClick={() => setSelectedImage(null)}
        >
            <button className="absolute top-6 right-6 text-white/70 hover:text-white z-50">
                <X size={32} />
            </button>
            <img 
                src={selectedImage.src} 
                alt={selectedImage.alt} 
                className="max-h-[80vh] max-w-full rounded shadow-2xl"
                onClick={(e) => e.stopPropagation()} 
            />
        </div>
      )}
    </section>
  );
};

export default Gallery;