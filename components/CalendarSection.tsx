import React, { useState, useEffect } from 'react';
import FadeIn from './FadeIn';
import { Heart } from 'lucide-react';

const CalendarSection: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<{days: number, hours: number, minutes: number, seconds: number}>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    // Target: Nov 30, 2025
    const targetDate = new Date('2025-11-30T17:30:00').getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference < 0) {
        clearInterval(interval);
        return;
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((difference % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // November 2025 Calendar Logic
  const daysInMonth = 30;
  const startDay = 6; // Saturday
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const blanks = Array.from({ length: startDay }, (_, i) => i);

  return (
    <section className="relative py-12 px-4 overflow-hidden min-h-[500px] flex items-center justify-center">
      {/* Background Image - Full Visibility */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: 'url("https://tuart.net/wp-content/uploads/2022/01/DSC07454_resize-min-min-scaled.jpg")' }}
      ></div>
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10"></div>
      
      <div className="relative z-10 max-w-sm mx-auto w-full">
        <FadeIn className="text-white">
            <div className="text-center mb-6">
                <h3 className="font-serif text-3xl uppercase tracking-[0.2em] border-b border-white/40 inline-block pb-2 mb-1 drop-shadow-lg text-shadow-lg">
                    Tháng 11
                </h3>
                <p className="font-script text-2xl text-wedding-200 mt-1">2025</p>
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-2 text-center mb-8 text-sm font-sans font-medium">
                {['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'].map(d => (
                    <div key={d} className="text-wedding-200 text-[10px] uppercase tracking-widest mb-2">{d}</div>
                ))}
                {blanks.map((_, i) => <div key={`blank-${i}`}></div>)}
                {days.map(day => (
                    <div 
                        key={day} 
                        className="aspect-square flex items-center justify-center relative"
                    >
                        {day === 30 ? (
                            // Use absolute centering to perfectly align heart behind text
                            <div className="relative w-12 h-12 flex items-center justify-center">
                                {/* Ping animation background */}
                                <div className="absolute inset-0 bg-red-500 rounded-full opacity-30 animate-ping"></div>
                                {/* Main Heart */}
                                <Heart className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 text-red-500 fill-red-500 animate-pulse drop-shadow-lg" strokeWidth={1.5} />
                                {/* Date Number */}
                                <span className="relative z-10 font-bold text-white text-base drop-shadow-md">{day}</span>
                            </div>
                        ) : (
                            <span className="drop-shadow-md text-white/90">{day}</span>
                        )}
                    </div>
                ))}
            </div>

            {/* Countdown */}
            <div className="border-t border-white/20 pt-6">
                <p className="text-center font-script text-2xl text-wedding-100 mb-4 drop-shadow-md">Cùng đếm ngược nhé!</p>
                <div className="flex justify-between items-center text-white px-2">
                    <div className="flex flex-col items-center w-16">
                        <span className="text-2xl font-serif font-bold drop-shadow-md">{timeLeft.days}</span>
                        <span className="text-[9px] uppercase tracking-widest opacity-80 mt-1">Ngày</span>
                    </div>
                    <span className="text-lg opacity-60 mb-3">:</span>
                    <div className="flex flex-col items-center w-16">
                        <span className="text-2xl font-serif font-bold drop-shadow-md">{timeLeft.hours}</span>
                        <span className="text-[9px] uppercase tracking-widest opacity-80 mt-1">Giờ</span>
                    </div>
                    <span className="text-lg opacity-60 mb-3">:</span>
                    <div className="flex flex-col items-center w-16">
                        <span className="text-2xl font-serif font-bold drop-shadow-md">{timeLeft.minutes}</span>
                        <span className="text-[9px] uppercase tracking-widest opacity-80 mt-1">Phút</span>
                    </div>
                    <span className="text-lg opacity-60 mb-3">:</span>
                    <div className="flex flex-col items-center w-16">
                        <span className="text-2xl font-serif font-bold drop-shadow-md">{timeLeft.seconds}</span>
                        <span className="text-[9px] uppercase tracking-widest opacity-80 mt-1">Giây</span>
                    </div>
                </div>
            </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default CalendarSection;