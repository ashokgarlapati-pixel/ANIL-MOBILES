import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ArrowDown, Layers } from 'lucide-react';

export default function MobilesHero() {
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);
  const mockupRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    // Set video playback rate to slow-motion (50% speed) for elegant rotation
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.55;
    }

    // GSAP entrance animation
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out', duration: 1.2 } });

      tl.fromTo(titleRef.current, 
        { y: 80, opacity: 0 }, 
        { y: 0, opacity: 1, delay: 0.5 }
      )
      .fromTo(subtitleRef.current, 
        { y: 40, opacity: 0 }, 
        { y: 0, opacity: 1 }, 
        '-=0.8'
      )
      .fromTo(ctaRef.current.children, 
        { scale: 0.8, opacity: 0 }, 
        { scale: 1, opacity: 1, stagger: 0.15 }, 
        '-=0.8'
      )
      .fromTo(mockupRef.current, 
        { scale: 0.9, opacity: 0 }, 
        { scale: 1, opacity: 1, duration: 1.5 }, 
        '-=1.2'
      );

      // Idle float animation for the phone mockup
      gsap.to(mockupRef.current, {
        y: '-=12',
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut'
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      ref={containerRef} 
      className="relative min-h-[90vh] flex items-center justify-center px-6 md:px-12 pt-28 pb-12 overflow-hidden"
    >
      {/* SVG Chroma Key Filter to remove black background from the video */}
      <svg className="w-0 h-0 absolute pointer-events-none" aria-hidden="true">
        <defs>
          <filter id="remove-black-bg">
            <feColorMatrix
              type="matrix"
              values="1 0 0 0 0
                      0 1 0 0 0
                      0 0 1 0 0
                      15 15 15 0 -0.85"
            />
          </filter>
        </defs>
      </svg>

      {/* Background radial glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 w-96 h-96 bg-luxury-blue/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 w-96 h-96 bg-luxury-purple/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
        
        {/* Left Column: Heading and Subtitle */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left">
          {/* Tagline */}
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/3 border border-white/5 w-fit mb-6 shadow-[0_0_15px_rgba(255,255,255,0.02)]">
            <span className="w-2 h-2 rounded-full bg-luxury-blue animate-pulse" />
            <span className="text-[10px] font-sans tracking-[0.25em] text-slate-300 uppercase">THE SHOWROOM DIRECTORY</span>
          </div>

          {/* Headline */}
          <h1 
            ref={titleRef}
            className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold text-white leading-[1.1] uppercase tracking-wide mb-6"
          >
            Next-Level <br className="hidden md:inline" />
            <span className="text-gradient-blue-purple drop-shadow-[0_0_20px_rgba(0,240,255,0.2)]">Smartphones</span>. <br />
            Delivered to Your Door.
          </h1>

          {/* Subheadline */}
          <p 
            ref={subtitleRef}
            className="text-slate-300 font-sans text-sm md:text-base font-light max-w-xl leading-relaxed mb-10"
          >
            Explore our curated selection of the world's most premium mobile devices. Get the iPhone 16 series, Samsung S25 lineup, and latest OnePlus flagships with door-step delivery, flexible EMI, and full warranties.
          </p>

          {/* CTA Buttons */}
          <div ref={ctaRef} className="flex flex-wrap gap-4 items-center">
            <button
              onClick={() => scrollToSection('mobiles-grid')}
              className="btn-sweep px-8 py-4 rounded-full bg-gradient-to-r from-luxury-blue to-luxury-purple text-white text-xs font-bold tracking-[0.2em] uppercase shadow-[0_0_25px_rgba(0,240,255,0.35)] flex items-center space-x-2 transition-all duration-300"
            >
              <span>Explore Catalog</span>
              <ArrowDown className="w-4 h-4 animate-bounce" />
            </button>

            <button
              onClick={() => scrollToSection('mobiles-compare')}
              className="px-8 py-4 rounded-full border border-white/10 hover:border-luxury-purple text-slate-300 hover:text-white text-xs font-bold tracking-[0.2em] uppercase bg-white/2 hover:bg-white/5 flex items-center space-x-2 transition-all duration-300"
            >
              <Layers className="w-4 h-4" />
              <span>Compare Models</span>
            </button>
          </div>
        </div>

        {/* Right Column: Premium Transparent Rotating Phone Showcase */}
        <div className="lg:col-span-5 flex justify-center items-center relative min-h-[560px] sm:min-h-[580px]">
          {/* Soft studio vignette backdrop to keep the transparent phone's screen & lenses black in Light Mode */}
          <div className="absolute w-64 h-[440px] sm:w-64 sm:h-[440px] lg:w-44 lg:h-80 rounded-full bg-black/95 dark:bg-black/30 blur-2xl pointer-events-none z-0" />

          {/* Bezel-free, transparent wrapper for the phone video */}
          <div 
            ref={mockupRef}
            className="relative w-[340px] h-[560px] sm:w-[360px] sm:h-[580px] lg:w-80 lg:h-[500px] flex flex-col justify-center items-center overflow-visible z-10"
          >
            {/* Photorealistic Rotating Phone Video with removed black background */}
            <video
              ref={videoRef}
              className="w-full h-full object-contain z-10 pointer-events-none select-none"
              style={{ filter: 'url(#remove-black-bg)' }}
              src="https://github.com/ashokgarlapati-pixel/iphone/raw/main/ipho.mp4"
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
            />

            {/* Screen Overlay Content: Clean, professional, and neat typography */}
            <div className="absolute bottom-2 inset-x-0 text-center z-20 pointer-events-none select-none flex flex-col items-center">
              <span className="text-[10px] font-sans tracking-[0.3em] text-slate-500 dark:text-slate-400 uppercase block mb-1">
                Anil Mobiles
              </span>
              <h2 className="text-2xl md:text-3xl font-display font-extrabold text-slate-900 dark:text-white tracking-[0.2em] uppercase">
                ANIL MOBILES
              </h2>
              <div className="w-12 h-[2px] bg-gradient-to-r from-luxury-blue to-luxury-purple mt-2" />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
