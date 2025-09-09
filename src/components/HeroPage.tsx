import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import heroImage from '@/assets/hero-dish.jpg';

const HeroPage = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const logoTextRef = useRef<HTMLHeadingElement>(null);
  const taglineRef = useRef<HTMLDivElement>(null);
  const subtextRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!heroRef.current) return;

    const tl = gsap.timeline({ delay: 0.3 });

    // Initial state - staggered elements
    gsap.set(logoTextRef.current, {
      opacity: 0,
      y: 80,
      scale: 0.7
    });

    gsap.set('[data-tagline]', {
      opacity: 0,
      y: 50,
      x: -30
    });

    gsap.set('[data-subtext]', {
      opacity: 0,
      y: 40,
      x: 30
    });

    gsap.set(overlayRef.current, {
      scaleX: 0,
      transformOrigin: 'left center'
    });

    gsap.set('[data-particle]', {
      opacity: 0,
      scale: 0,
      rotation: 0
    });

    // Cinematic entrance animation with staggered reveals
    tl
      .to(overlayRef.current, {
        scaleX: 1,
        duration: 1.4,
        ease: 'power4.inOut'
      })
      .to(logoTextRef.current, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1.2,
        ease: 'back.out(1.7)'
      }, '-=1.8')
      .to('[data-tagline]', {
        opacity: 1,
        y: 0,
        x: 0,
        duration: 0.9,
        ease: 'power3.out'
      }, '-=0.6')
      .to('[data-subtext]', {
        opacity: 1,
        y: 0,
        x: 0,
        duration: 0.8,
        ease: 'power3.out'
      }, '-=0.4')
      .to('[data-particle]', {
        opacity: 1,
        scale: 1,
        rotation: 360,
        duration: 1.5,
        stagger: 0.2,
        ease: 'power2.out'
      }, '-=1.0');

    // Continuous glow pulse animation for logo
    gsap.to(logoTextRef.current, {
      textShadow: '0 0 40px hsl(45 100% 65% / 0.8), 0 0 80px hsl(45 100% 65% / 0.4), 0 0 120px hsl(45 100% 65% / 0.2)',
      duration: 3,
      ease: 'power2.inOut',
      yoyo: true,
      repeat: -1
    });

    // Floating particles animation
    gsap.to('[data-particle]', {
      y: '-=20',
      x: '+=10',
      rotation: '+=180',
      duration: 4,
      ease: 'power1.inOut',
      stagger: 0.3,
      yoyo: true,
      repeat: -1
    });

  // (Optional) Subtle background movement can be added here if desired

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div ref={heroRef} className="relative w-full h-full overflow-hidden">
      {/* Background Image with continuous zoom */}
      <div 
        ref={backgroundRef}
        className="absolute inset-0 bg-cover bg-center bg-no-repeat animate-food-zoom"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      {/* Gradient Overlay */}
      <div 
        ref={overlayRef}
        className="absolute inset-0 bg-gradient-overlay"
      />

      {/* Floating Particles */}
      <div ref={particlesRef} className="absolute inset-0 pointer-events-none">
        <div data-particle className="absolute top-1/4 left-1/4 w-2 h-2 bg-gold/40 rounded-full blur-sm" />
        <div data-particle className="absolute top-1/3 right-1/3 w-3 h-3 bg-gold/30 rounded-full blur-sm" />
        <div data-particle className="absolute bottom-1/3 left-1/3 w-1.5 h-1.5 bg-gold/50 rounded-full blur-sm" />
        <div data-particle className="absolute top-2/3 right-1/4 w-2.5 h-2.5 bg-gold/25 rounded-full blur-sm" />
        <div data-particle className="absolute bottom-1/4 right-2/3 w-1 h-1 bg-gold/60 rounded-full blur-sm" />
        <div data-particle className="absolute top-1/2 left-1/6 w-2 h-2 bg-gold/35 rounded-full blur-sm" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-8">
        {/* Restaurant Logo/Name */}
        <div ref={logoRef} className="mb-8">
          <h1 
            ref={logoTextRef}
            className="font-playfair text-6xl md:text-8xl font-bold text-cream leading-tight filter drop-shadow-2xl"
          >
            Lumière
          </h1>
          <div className="w-32 h-1 bg-gradient-gold mx-auto mt-4 rounded-full shadow-glow" />
        </div>

        {/* Tagline */}
        <div ref={taglineRef} className="max-w-2xl mb-6">
          <p 
            data-tagline
            className="font-inter text-xl md:text-2xl text-cream/90 font-light tracking-wide filter drop-shadow-lg"
          >
            Where Culinary Art Meets Excellence
          </p>
        </div>

        {/* Subtext */}
        <div ref={subtextRef} className="max-w-2xl">
          <p 
            data-subtext
            className="font-inter text-lg text-gold-muted font-medium filter drop-shadow-md"
          >
            Fine Dining Experience • Est. 2024
          </p>
        </div>

        {/* Enhanced Decorative Elements */}
        <div className="absolute top-1/4 left-8 w-1 h-16 bg-gradient-gold opacity-60 shadow-glow" />
        <div className="absolute top-1/4 right-8 w-1 h-16 bg-gradient-gold opacity-60 shadow-glow" />
        <div className="absolute bottom-1/4 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-gradient-gold opacity-60 shadow-glow" />
        
        {/* Light flares */}
        <div className="absolute top-1/6 right-1/6 w-24 h-24 bg-gradient-radial from-gold/20 to-transparent rounded-full blur-xl" />
        <div className="absolute bottom-1/6 left-1/6 w-32 h-32 bg-gradient-radial from-gold/15 to-transparent rounded-full blur-2xl" />
      </div>
    </div>
  );
};

export default HeroPage;