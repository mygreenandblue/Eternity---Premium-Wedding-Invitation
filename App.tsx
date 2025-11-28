import React, { useState, useRef, useEffect } from 'react';
import Hero from './components/Hero';
import Story from './components/Story';
import WeddingDetails from './components/WeddingDetails';
import Gallery from './components/Gallery';
import Footer from './components/Footer';
import FloatingPetals from './components/FloatingPetals';
import MusicPlayer from './components/MusicPlayer';
import WelcomeOverlay from './components/WelcomeOverlay';
import CalendarSection from './components/CalendarSection';
import FloatingActions from './components/FloatingActions';
import CoupleProfile from './components/CoupleProfile';
import ThankYou from './components/ThankYou';

const App: React.FC = () => {
  const [isEntered, setIsEntered] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Initialize Audio Object once on mount
  useEffect(() => {
    // New reliable source: "Wedding Dream" - Romantic Piano
    audioRef.current = new Audio("https://www.bensound.com/bensound-music/bensound-love.mp3");
    audioRef.current.loop = true;
    audioRef.current.volume = 0.5;

    // Cleanup on unmount
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const handleEnterSite = () => {
    setIsEntered(true);
    
    // Play immediately on user interaction to bypass browser autoplay policy
    if (audioRef.current) {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch((error) => console.error("Audio playback failed:", error));
    }
  };

  const handleToggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.error(e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    // Outer container: Centers the mobile app on desktop and provides dark background
    <div className="h-[100dvh] w-full flex justify-center bg-gray-900 relative overflow-hidden">
      
      {/* Mobile Frame - Acts as the viewport */}
      <div className="w-full max-w-[480px] bg-wedding-50 h-full relative shadow-2xl overflow-hidden flex flex-col">
        
        <WelcomeOverlay onEnter={handleEnterSite} />
        
        {/* Main Content Area - This is what scrolls */}
        <div 
            ref={scrollContainerRef}
            className={`absolute inset-0 overflow-y-auto overflow-x-hidden scroll-smooth ${isEntered ? 'opacity-100' : 'opacity-0'} transition-opacity duration-1000`}
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          <style>{`
            div::-webkit-scrollbar {
              display: none;
            }
          `}</style>
          
          {isEntered && (
            <>
                <Hero />
                <CoupleProfile />
                {/* Reordered: WeddingDetails now immediately follows CoupleProfile */}
                <WeddingDetails />
                <Story />
                <CalendarSection />
                <Gallery />
                <ThankYou />
                <Footer />
            </>
          )}
        </div>

        {/* Floating Elements Layer (Stays on top of scroll view, positioned absolutely within frame) */}
        {isEntered && (
          <>
            <FloatingPetals />
            
            {/* Independent Music Toggle (Top Left) */}
            <div className="absolute top-4 left-4 z-40">
                <MusicPlayer isPlaying={isPlaying} onToggle={handleToggleMusic} />
            </div>
            
            {/* Floating Actions (Bottom Right) */}
            <FloatingActions />
          </>
        )}
      </div>
    </div>
  );
};

export default App;