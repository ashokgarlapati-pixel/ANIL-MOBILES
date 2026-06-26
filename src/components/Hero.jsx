import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Compass, MessageSquare } from 'lucide-react';

export default function Hero() {
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const tagsRef = useRef(null);
  const buttonsRef = useRef(null);
  const scrollIndicatorRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Create a cinematic entrance timeline
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      // Title reveal: scale-up, fade-in, and letter-spacing expansion
      tl.fromTo(
        titleRef.current,
        { opacity: 0, scale: 0.85, y: 40, letterSpacing: '0.05em' },
        { opacity: 1, scale: 1, y: 0, letterSpacing: '0.15em', duration: 1.6, delay: 1.8 }
      );

      // Subtitle reveal: slide up and fade
      tl.fromTo(
        subtitleRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1.2 },
        '-=1.0'
      );

      // Category tags list reveal
      tl.fromTo(
        tagsRef.current,
        { opacity: 0, y: 20 },
        { opacity: 0.7, y: 0, duration: 1.0 },
        '-=0.8'
      );

      // CTA Buttons fade in
      tl.fromTo(
        buttonsRef.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 1.0 },
        '-=0.6'
      );

      // Scroll indicator fade in and loop animation
      tl.fromTo(
        scrollIndicatorRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1.0 },
        '-=0.4'
      );

      // Mouse scroll wheel continuous bounce
      gsap.to('.scroll-wheel', {
        y: 8,
        repeat: -1,
        yoyo: true,
        duration: 1.2,
        ease: 'power2.inOut',
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (e, targetId) => {
    e.preventDefault();
    const element = document.querySelector(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleMouseMove = (e) => {
    const hero = containerRef.current;
    if (!hero) return;
    
    const r = hero.getBoundingClientRect();
    const cx = (e.clientX - r.left - r.width / 2) / r.width;
    const cy = (e.clientY - r.top - r.height / 2) / r.height;

    // Layered Parallax translations using GSAP for smooth interpolation
    // Background Glow Blobs (moves opposite and slower)
    gsap.to('.parallax-bg-glow', {
      x: cx * -45,
      y: cy * -45,
      duration: 0.8,
      ease: 'power2.out',
      overwrite: 'auto'
    });

    // Title (moves with mouse, standard depth)
    gsap.to(titleRef.current, {
      x: cx * 25,
      y: cy * 25,
      duration: 0.8,
      ease: 'power2.out',
      overwrite: 'auto'
    });

    // Subtitle & Tags (moves with mouse, slightly shallower depth)
    gsap.to([subtitleRef.current, tagsRef.current], {
      x: cx * 15,
      y: cy * 15,
      duration: 0.8,
      ease: 'power2.out',
      overwrite: 'auto'
    });

    // Interactive Buttons (moves with mouse, feels closest/deepest)
    gsap.to(buttonsRef.current, {
      x: cx * 35,
      y: cy * 35,
      duration: 0.8,
      ease: 'power2.out',
      overwrite: 'auto'
    });
  };

  const handleMouseLeave = () => {
    // Reset all layers smoothly to their starting position
    gsap.to(['.parallax-bg-glow', titleRef.current, subtitleRef.current, tagsRef.current, buttonsRef.current], {
      x: 0,
      y: 0,
      duration: 1.0,
      ease: 'power2.out',
      overwrite: 'auto'
    });
  };

  return (
    <section
      id="home"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden z-10 select-none pointer-events-auto"
    >
      {/* Cinematic subtle spotlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] md:w-[70%] h-[70%] bg-[radial-gradient(circle_at_center,rgba(0,240,255,0.06)_0%,rgba(112,0,255,0.04)_40%,transparent_70%)] pointer-events-none" />

      {/* Layered decorative background glow blobs for parallax depth */}
      <div className="parallax-bg-glow absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-luxury-purple/10 blur-[80px] pointer-events-none" />
      <div className="parallax-bg-glow absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-luxury-blue/8 blur-[90px] pointer-events-none" />

      {/* Hero Content */}
      <div className="relative max-w-5xl flex flex-col items-center pointer-events-auto">
        
        {/* Floating Top Accent */}
        <div className="mb-6 px-4 py-1.5 rounded-full glass-panel border border-white/5 flex items-center space-x-2 text-[10px] tracking-[0.3em] text-slate-400 uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-luxury-blue animate-pulse" />
          <span>ESTABLISHED LUXURY</span>
        </div>

        {/* Massive 3D Title */}
        <h1
          ref={titleRef}
          className="font-display font-black text-5xl md:text-8xl text-white tracking-[0.15em] uppercase select-none mb-6 drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
        >
          TEJA <span className="text-gradient-gold font-normal">DIGITALS</span>
        </h1>

        {/* Luxury Subtitle */}
        <p
          ref={subtitleRef}
          className="font-sans font-light text-lg md:text-2xl text-slate-200 tracking-wider max-w-2xl mb-4 leading-relaxed"
        >
          Everything You Need Under One Roof
        </p>

        {/* Premium Category Tags */}
        <p
          ref={tagsRef}
          className="text-xs md:text-sm font-medium tracking-[0.25em] text-slate-400 max-w-3xl mb-12 uppercase"
        >
          Premium Mobiles <span className="text-luxury-blue">•</span> Electronics <span className="text-luxury-purple">•</span> Furniture <span className="text-luxury-gold">•</span> Jewellery <span className="text-luxury-blue">•</span> Fashion
        </p>

        {/* Interactive Buttons */}
        <div
          ref={buttonsRef}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full"
        >
          <a
            href="#categories"
            onClick={(e) => scrollToSection(e, '#categories')}
            className="btn-sweep w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-luxury-blue via-luxury-purple to-luxury-blue bg-[length:200%_auto] hover:bg-right text-white text-xs tracking-[0.25em] font-bold uppercase shadow-[0_0_30px_rgba(112,0,255,0.45)] hover:shadow-[0_0_40px_rgba(0,240,255,0.6)] flex items-center justify-center space-x-2 border border-white/10 hover:scale-102 transition-all duration-500"
          >
            <Compass className="w-4 h-4" />
            <span>Explore Categories</span>
          </a>
          
          <a
            href="#contact"
            onClick={(e) => scrollToSection(e, '#contact')}
            className="btn-sweep w-full sm:w-auto px-8 py-4 rounded-full border border-luxury-gold/40 hover:border-luxury-gold text-luxury-gold hover:text-white text-xs tracking-[0.25em] font-bold uppercase bg-black/30 hover:bg-luxury-gold/15 flex items-center justify-center space-x-2 hover:scale-102 transition-all duration-500 shadow-[0_0_15px_rgba(230,195,92,0.1)]"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Contact Us</span>
          </a>
        </div>
      </div>

      {/* Elegant Scroll Down Indicator */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-8 flex flex-col items-center text-[10px] tracking-[0.3em] text-slate-500 pointer-events-auto"
      >
        <span className="mb-2 uppercase">Discover Showroom</span>
        <a
          href="#categories"
          onClick={(e) => scrollToSection(e, '#categories')}
          className="w-6 h-10 rounded-full border border-slate-500 flex items-start justify-center p-1 hover:border-luxury-blue transition-colors duration-300"
        >
          <div className="w-1.5 h-1.5 rounded-full bg-luxury-blue scroll-wheel" />
        </a>
      </div>
    </section>
  );
}
