import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import heroImage from '@/assets/hero-dish.jpg';

const MenuPage = () => {
  const pageRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  const menuData = {
    starters: [
      { name: 'Seared Scallops', description: 'With cauliflower purée & crispy pancetta', price: '28' },
      { name: 'Truffle Arancini', description: 'Wild mushroom risotto balls with aged parmesan', price: '24' },
      { name: 'Duck Liver Parfait', description: 'Cherry compote & brioche toast', price: '22' }
    ],
    mains: [
      { name: 'Wagyu Beef Tenderloin', description: 'Red wine jus, seasonal vegetables', price: '65' },
      { name: 'Pan-Seared Halibut', description: 'Lemon beurre blanc, microgreens', price: '48' },
      { name: 'Rack of Lamb', description: 'Herb crust, ratatouille, rosemary jus', price: '55' }
    ]
  };

  // Split text for title
  const menuTitle = "Our Menu";
  const splitTitle = menuTitle.split("").map((char, i) =>
    char === " " ? " " : <span key={i} className="inline-block" data-split-char>{char}</span>
  );

  useEffect(() => {
    if (!pageRef.current || !titleRef.current) return;
    
    // Start animations after page transition completes (7 seconds)
    const timer = setTimeout(() => {
      console.log('Starting MenuPage animations after page transition'); // Debug log
      const tl = gsap.timeline();

      // Initial state for split chars
      const splitChars = titleRef.current?.querySelectorAll('[data-split-char]');
      console.log('Found split chars:', splitChars?.length); // Debug log
      
      gsap.set(splitChars || [], {
        opacity: 0,
        y: 100,
        rotationX: -90
      });
      
      // Initial state for categories
      const startersCategory = document.querySelector('[data-category="starters"]');
      const mainsCategory = document.querySelector('[data-category="mains"]');
      const menuItems = document.querySelectorAll('[data-menu-item]');
      
      console.log('Found categories:', startersCategory, mainsCategory); // Debug log
      console.log('Found menu items:', menuItems.length); // Debug log
      
      gsap.set(startersCategory, {
        opacity: 0,
        x: -200
      });
      gsap.set(mainsCategory, {
        opacity: 0,
        x: 200
      });
      
      // Initial state for menu items
      gsap.set(menuItems, {
        opacity: 0,
        y: 100,
        scale: 0.5
      });

      // Animation timeline starts immediately after page transition
      tl
        .to(splitChars || [], {
          opacity: 1,
          y: 0,
          rotationX: 0,
          duration: 1.2,
          stagger: 0.08,
          ease: 'back.out(1.7)'
        })
        .to(startersCategory, {
          opacity: 1,
          x: 0,
          duration: 1.5,
          ease: 'power3.out'
        }, '-=0.5')
        .to(mainsCategory, {
          opacity: 1,
          x: 0,
          duration: 1.5,
          ease: 'power3.out'
        }, '-=1.0')
        .to(menuItems, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.0,
          stagger: 0.2,
          ease: 'back.out(1.4)'
        }, '-=0.8');

      // Continuous subtle border glow animation
      gsap.fromTo(menuItems, 
        { 
          borderColor: 'hsl(45 100% 65% / 0.1)',
          boxShadow: '0 0 0 hsl(45 100% 65% / 0)'
        },
        {
          borderColor: 'hsl(45 100% 65% / 0.3)',
          boxShadow: '0 0 20px hsl(45 100% 65% / 0.1)',
          duration: 4,
          stagger: 0.3,
          ease: 'power2.inOut',
          yoyo: true,
          repeat: -1
        }
      );
    }, 7200); // Start animations 200ms after 7-second page transition completes

    return () => {
      clearTimeout(timer);
    };
  }, []);

  // 7-second page transition
  const [visible, setVisible] = React.useState(false);
  useEffect(() => {
    setVisible(true);
  }, []);

  return (
    <div
      ref={pageRef}
      className={`relative w-full h-full overflow-hidden transition-opacity duration-[7000ms] ease-in-out ${visible ? 'opacity-100' : 'opacity-0'}`}
    >
      {/* Food Image/Video Background */}
      <div className="absolute inset-0 w-full h-full z-0">
        {/* Use imported image for proper production build */}
        <img
          src={heroImage}
          alt="Food Background"
          className="w-full h-full object-cover scale-110 animate-food-zoom"
          style={{ filter: 'brightness(0.6) blur(2px)' }}
        />
        {/* Dark Overlay for readability */}
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Background Pattern (kept above overlay for subtle effect) */}
      <div className="absolute inset-0 opacity-10 z-10 pointer-events-none">
        <div className="absolute top-20 left-20 w-32 h-32 border border-gold/20 rotate-45" />
        <div className="absolute bottom-20 right-20 w-24 h-24 border border-gold/20 rotate-12" />
        <div className="absolute top-1/2 left-10 w-16 h-16 border border-gold/20 -rotate-12" />
      </div>

      <div className="relative z-20 flex flex-col h-full px-8 py-16 max-w-6xl mx-auto">
        {/* Page Title */}
        <div ref={titleRef} className="text-center mb-12">
          <h2 className="font-playfair text-4xl md:text-6xl font-bold text-cream mb-4">
            {splitTitle}
          </h2>
          <div className="w-24 h-1 bg-gradient-gold mx-auto rounded-full" />
        </div>

        {/* Menu Categories */}
        <div className="flex-1 grid md:grid-cols-2 gap-12">
          {/* Starters */}
          <div data-category="starters" className="space-y-6" style={{opacity: 0, transform: 'translateX(-200px)'}}>
            <h3 className="font-playfair text-3xl font-semibold text-gold mb-8 text-center filter drop-shadow-lg">
              Starters
            </h3>
            <div className="space-y-4">
              {menuData.starters.map((item, index) => (
                <div 
                  key={index}
                  data-menu-item
                  className="bg-charcoal-light/50 backdrop-blur-sm p-6 rounded-lg border border-gold/10 hover:border-gold/40 hover:shadow-glow transition-all duration-500 shadow-elegant group"
                  style={{opacity: 0, transform: 'translateY(100px) scale(0.5)'}}
                >
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-playfair text-xl font-medium text-cream group-hover:text-gold transition-colors duration-300">
                      {item.name}
                    </h4>
                    <span 
                      className="font-inter text-xl font-semibold text-gold ml-4 group-hover:text-shadow-glow transition-all duration-300"
                      style={{
                        textShadow: '0 0 0 hsl(45 100% 65% / 0)',
                        transition: 'text-shadow 0.3s ease'
                      }}
                      onMouseEnter={(e) => {
                        gsap.to(e.target, {
                          textShadow: '0 0 20px hsl(45 100% 65% / 0.8), 0 0 40px hsl(45 100% 65% / 0.4)',
                          duration: 0.3,
                          ease: 'power2.out'
                        });
                      }}
                      onMouseLeave={(e) => {
                        gsap.to(e.target, {
                          textShadow: '0 0 0 hsl(45 100% 65% / 0)',
                          duration: 0.3,
                          ease: 'power2.out'
                        });
                      }}
                    >
                      ${item.price}
                    </span>
                  </div>
                  <p className="font-inter text-sm text-muted-foreground leading-relaxed group-hover:text-cream/80 transition-colors duration-300">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Main Courses */}
          <div data-category="mains" className="space-y-6" style={{opacity: 0, transform: 'translateX(200px)'}}>
            <h3 className="font-playfair text-3xl font-semibold text-gold mb-8 text-center filter drop-shadow-lg">
              Main Courses
            </h3>
            <div className="space-y-4">
              {menuData.mains.map((item, index) => (
                <div 
                  key={index}
                  data-menu-item
                  className="bg-charcoal-light/50 backdrop-blur-sm p-6 rounded-lg border border-gold/10 hover:border-gold/40 hover:shadow-glow transition-all duration-500 shadow-elegant group"
                  style={{opacity: 0, transform: 'translateY(100px) scale(0.5)'}}
                >
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-playfair text-xl font-medium text-cream group-hover:text-gold transition-colors duration-300">
                      {item.name}
                    </h4>
                    <span 
                      className="font-inter text-xl font-semibold text-gold ml-4 group-hover:text-shadow-glow transition-all duration-300"
                      style={{
                        textShadow: '0 0 0 hsl(45 100% 65% / 0)',
                        transition: 'text-shadow 0.3s ease'
                      }}
                      onMouseEnter={(e) => {
                        gsap.to(e.target, {
                          textShadow: '0 0 20px hsl(45 100% 65% / 0.8), 0 0 40px hsl(45 100% 65% / 0.4)',
                          duration: 0.3,
                          ease: 'power2.out'
                        });
                      }}
                      onMouseLeave={(e) => {
                        gsap.to(e.target, {
                          textShadow: '0 0 0 hsl(45 100% 65% / 0)',
                          duration: 0.3,
                          ease: 'power2.out'
                        });
                      }}
                    >
                      ${item.price}
                    </span>
                  </div>
                  <p className="font-inter text-sm text-muted-foreground leading-relaxed group-hover:text-cream/80 transition-colors duration-300">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Decorative Line */}
        <div className="w-full h-px bg-gradient-gold mt-8 opacity-60" />
      </div>
    </div>
  );
// Add animation for background zoom in tailwind
// In your tailwind.config.ts, add:
// extend: { keyframes: { foodZoom: { '0%, 100%': { transform: 'scale(1.1)' }, '50%': { transform: 'scale(1.2)' } } }, animation: { 'food-zoom': 'foodZoom 12s ease-in-out infinite' } }
};

export default MenuPage;