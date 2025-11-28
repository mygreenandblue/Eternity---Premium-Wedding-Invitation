import React, { useEffect, useState } from 'react';

const FloatingPetals: React.FC = () => {
  const [petals, setPetals] = useState<number[]>([]);

  useEffect(() => {
    // Increased count slightly for better density
    const petalCount = 25;
    setPetals(Array.from({ length: petalCount }, (_, i) => i));
  }, []);

  // HIGH REALISM PETAL SVGS
  // Using feTurbulence for velvet texture and irregular lighting
  const petalVariants = [
    // Variant 1: Classic Shape, Deep Velvet Red
    `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cdefs%3E%3Cfilter id='velvet1'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.6' numOctaves='5' result='noise'/%3E%3CfeColorMatrix type='matrix' values='1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.3 0' in='noise' result='opacityNoise'/%3E%3CfeComposite operator='in' in='opacityNoise' in2='SourceGraphic' result='composite'/%3E%3CfeBlend mode='multiply' in='composite' in2='SourceGraphic'/%3E%3C/filter%3E%3CradialGradient id='grad1' cx='30%25' cy='30%25' r='80%25'%3E%3Cstop offset='0%25' stop-color='%23ff0a54'/%3E%3Cstop offset='60%25' stop-color='%23a4161a'/%3E%3Cstop offset='100%25' stop-color='%23590d22'/%3E%3C/radialGradient%3E%3C/defs%3E%3Cpath d='M50 5 C 20 5, 0 30, 5 60 C 10 85, 30 95, 50 85 C 70 95, 90 85, 95 60 C 100 30, 80 5, 50 5 Z' fill='url(%23grad1)' filter='url(%23velvet1)'/%3E%3Cpath d='M50 5 Q 50 40 50 85' stroke='rgba(0,0,0,0.2)' stroke-width='1' fill='none'/%3E%3C/svg%3E`,
    
    // Variant 2: Wide & Curled, Brighter Red
    `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cdefs%3E%3Cfilter id='velvet2'%3E%3CfeTurbulence type='turbulence' baseFrequency='0.5' numOctaves='3' result='noise'/%3E%3CfeComposite operator='in' in='noise' in2='SourceGraphic' result='composite'/%3E%3CfeBlend mode='soft-light' in='composite' in2='SourceGraphic' opacity='0.5'/%3E%3C/filter%3E%3ClinearGradient id='grad2' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' stop-color='%23e5383b'/%3E%3Cstop offset='100%25' stop-color='%23660708'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d='M15 35 C 15 10, 35 0, 60 10 C 85 20, 90 60, 50 90 C 20 80, 0 70, 15 35 Z' fill='url(%23grad2)' filter='url(%23velvet2)'/%3E%3Cpath d='M15 35 Q 40 50 50 90' stroke='rgba(0,0,0,0.1)' stroke-width='1' fill='none'/%3E%3C/svg%3E`,

    // Variant 3: Side Profile / Folded, Dark Crimson
    `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cdefs%3E%3Cfilter id='velvet3'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' result='noise'/%3E%3CfeBlend mode='overlay' in='noise' in2='SourceGraphic' opacity='0.3'/%3E%3C/filter%3E%3CradialGradient id='grad3' cx='50%25' cy='20%25' r='80%25'%3E%3Cstop offset='0%25' stop-color='%23c9184a'/%3E%3Cstop offset='100%25' stop-color='%232b050a'/%3E%3C/radialGradient%3E%3C/defs%3E%3Cpath d='M40 5 C 20 5, 10 30, 20 60 C 25 80, 45 95, 60 90 C 50 80, 60 30, 40 5 Z' fill='url(%23grad3)' filter='url(%23velvet3)'/%3E%3C/svg%3E`
  ];

  return (
    <div className="absolute inset-0 pointer-events-none z-[5] overflow-hidden h-full">
      {petals.map((i) => {
        const left = Math.random() * 100;
        const animationDuration = 10 + Math.random() * 15; // 10-25s (Slow fall)
        const animationDelay = Math.random() * -20; // Start immediately at different cycles
        const size = 15 + Math.random() * 25; // 15-40px
        const variantIndex = Math.floor(Math.random() * petalVariants.length);
        
        return (
          <div
            key={i}
            className="petal opacity-0"
            style={{
              left: `${left}%`,
              animationDuration: `${animationDuration}s`,
              animationDelay: `${animationDelay}s`,
              width: `${size}px`,
              height: `${size}px`,
              backgroundImage: `url("${petalVariants[variantIndex]}")`,
              backgroundSize: 'contain',
              backgroundRepeat: 'no-repeat',
            }}
          />
        );
      })}
      <style>{`
        @keyframes fall {
          0% {
            transform: translateY(-10vh) translateX(0) rotateX(0deg) rotateY(0deg) rotateZ(0deg);
            opacity: 0;
          }
          10% {
            opacity: 1;
            transform: translateY(0vh) translateX(10px) rotateX(45deg) rotateY(10deg) rotateZ(20deg);
          }
          25% {
            transform: translateY(25vh) translateX(-15px) rotateX(90deg) rotateY(45deg) rotateZ(45deg);
          }
          50% {
            transform: translateY(50vh) translateX(20px) rotateX(180deg) rotateY(90deg) rotateZ(90deg);
            opacity: 1;
          }
          75% {
             transform: translateY(75vh) translateX(-25px) rotateX(270deg) rotateY(180deg) rotateZ(135deg);
          }
          100% {
            transform: translateY(110vh) translateX(30px) rotateX(360deg) rotateY(360deg) rotateZ(180deg);
            opacity: 0;
          }
        }
        .petal {
          position: absolute;
          top: -10%;
          animation-name: fall;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          will-change: transform;
          filter: drop-shadow(1px 1px 2px rgba(0,0,0,0.3));
        }
      `}</style>
    </div>
  );
};

export default FloatingPetals;