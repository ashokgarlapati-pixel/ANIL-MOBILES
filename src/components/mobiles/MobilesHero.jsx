import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ArrowDown, Layers } from 'lucide-react';

export default function MobilesHero() {
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);
  const mockupRef = useRef(null);

  useEffect(() => {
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
        { y: 50, rotateX: 20, rotateY: -30, opacity: 0 }, 
        { y: 0, rotateX: 10, rotateY: -15, opacity: 1, duration: 1.6 }, 
        '-=1.2'
      );

      // Idle float animation for the phone mockup
      gsap.to(mockupRef.current, {
        y: '-=15',
        rotateY: '+=5',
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

        {/* Right Column: Holographic Phone Mockup */}
        <div className="lg:col-span-5 flex justify-center items-center">
          <div 
            ref={mockupRef}
            className="relative w-72 h-[500px] rounded-[40px] bg-black/40 border-2 border-white/10 shadow-[0_0_60px_rgba(0,240,255,0.15)] flex flex-col items-center justify-between p-4 overflow-hidden backdrop-blur-md group"
            style={{ 
              perspective: '1000px',
              transformStyle: 'preserve-3d'
            }}
          >
            {/* Gloss shine overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out pointer-events-none" />

            {/* Glowing bezel borders */}
            <div className="absolute inset-[3px] rounded-[36px] border border-white/5 pointer-events-none" />

            {/* Dynamic Screen contents (SVG Hologram) */}
            <div className="w-full h-full flex flex-col justify-between items-center relative py-6">
              
              {/* Dynamic Island / Notch */}
              <div className="w-28 h-6 rounded-full bg-black/80 border border-white/5 flex items-center justify-around px-2 shadow-inner">
                <div className="w-2.5 h-2.5 rounded-full bg-blue-900/50 flex items-center justify-center">
                  <div className="w-1 h-1 rounded-full bg-blue-400" />
                </div>
                <div className="w-8 h-1 rounded-full bg-zinc-800" />
              </div>

              {/* Holographic Logo Center */}
              <div className="flex flex-col items-center justify-center py-10 relative">
                {/* Glowing ring under logo */}
                <div className="absolute w-32 h-32 rounded-full border border-luxury-blue/30 animate-ping opacity-25" />
                <div className="absolute w-24 h-24 rounded-full border border-luxury-purple/40 animate-pulse opacity-40" />

                <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-luxury-blue to-luxury-purple flex items-center justify-center font-display font-extrabold text-2xl text-white shadow-[0_0_30px_rgba(0,240,255,0.5)]">
                  T
                </div>
                <span className="text-white font-display text-sm tracking-[0.2em] mt-4 font-bold">TEJA SHOWROOM</span>
                <span className="text-luxury-gold font-mono text-[9px] tracking-widest mt-1">SECURE NETWORK</span>
              </div>

              {/* Micro specs printout */}
              <div className="w-full px-6 flex flex-col space-y-2 font-mono text-[9px] text-slate-400">
                <div className="flex justify-between border-b border-white/5 pb-1">
                  <span>SYSTEM FEED</span>
                  <span className="text-luxury-blue font-bold">ONLINE</span>
                </div>
                <div className="flex justify-between">
                  <span>ENCRYPT</span>
                  <span>TLS_AES_256</span>
                </div>
                <div className="flex justify-between">
                  <span>DISP RATE</span>
                  <span className="text-luxury-purple">120HZ PRO</span>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
