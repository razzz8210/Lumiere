import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import HeroPage from './HeroPage';
import MenuPage from './MenuPage';

const RestaurantPoster = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline>();
  const intervalRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    // Auto-rotation every 7 seconds
    const startInterval = () => {
      intervalRef.current = setInterval(() => {
        if (!isPaused) {
          setCurrentPage(prev => (prev + 1) % 2);
        }
      }, 7000);
    };

    startInterval();

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPaused]);

  useEffect(() => {
    if (!containerRef.current) return;

    // Kill existing timeline
    timelineRef.current?.kill();

    // Create new timeline for dramatic page transition
    timelineRef.current = gsap.timeline();

    // Create diagonal sweep/shutter overlay
    const shutterElement = document.createElement('div');
    shutterElement.className = 'fixed inset-0 bg-charcoal-dark z-30';
    shutterElement.style.clipPath = 'polygon(0 0, 0 0, 0 100%, 0 100%)';
    containerRef.current.appendChild(shutterElement);

    // Cinematic diagonal sweep transition
    timelineRef.current
      .set('[data-page="' + (1 - currentPage) + '"]', { zIndex: 5 })
      .set('[data-page="' + currentPage + '"]', { zIndex: 10, x: currentPage === 0 ? -100 : 100, opacity: 0 })
      // Diagonal sweep in
      .to(shutterElement, {
        clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
        duration: 0.6,
        ease: 'power4.inOut'
      })
      .set('[data-page="' + (1 - currentPage) + '"]', { opacity: 0 })
      .set('[data-page="' + currentPage + '"]', { opacity: 1, x: 0 })
      // Diagonal sweep out
      .to(shutterElement, {
        clipPath: 'polygon(100% 0, 100% 0, 100% 100%, 100% 100%)',
        duration: 0.6,
        ease: 'power4.inOut'
      })
      .call(() => {
        shutterElement.remove();
      });

    return () => {
      timelineRef.current?.kill();
    };
  }, [currentPage]);

  const handleClick = () => {
    setIsPaused(prev => !prev);
  };

  return (
    <div 
      ref={containerRef}
      onClick={handleClick}
      className="relative w-full h-screen overflow-hidden bg-gradient-hero cursor-pointer"
      title={isPaused ? "Click to resume" : "Click to pause"}
    >
      {/* Hero Page */}
      <div 
        data-page="0"
        className={`absolute inset-0 ${currentPage === 0 ? 'z-10' : 'z-0'}`}
      >
        <HeroPage />
      </div>

      {/* Menu Page */}
      <div 
        data-page="1"
        className={`absolute inset-0 ${currentPage === 1 ? 'z-10' : 'z-0'}`}
      >
        <MenuPage />
      </div>

      {/* Page Indicators & Controls */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex items-center space-x-4">
        {/* Pause/Play Indicator */}
        <div className={`px-3 py-1 rounded-full text-xs font-inter transition-all duration-300 ${
          isPaused ? 'bg-gold/20 text-gold border border-gold/30' : 'bg-muted/20 text-muted border border-muted/30'
        }`}>
          {isPaused ? 'PAUSED' : 'AUTO'}
        </div>
        
        {/* Page Indicators */}
        <div className="flex space-x-3">
          {[0, 1].map((page) => (
            <button
              key={page}
              onClick={(e) => {
                e.stopPropagation();
                setCurrentPage(page);
              }}
              className={`w-3 h-3 rounded-full transition-all duration-500 ${
                currentPage === page 
                  ? 'bg-gold shadow-glow' 
                  : 'bg-muted border border-gold/30'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default RestaurantPoster;