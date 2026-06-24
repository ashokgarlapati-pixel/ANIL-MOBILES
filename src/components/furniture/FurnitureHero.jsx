import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Sofa, ArrowDown, Calendar } from 'lucide-react';

export default function FurnitureHero() {
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);
  const badgeRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out', duration: 1.2 } });

      tl.fromTo(badgeRef.current,
        { y: -30, opacity: 0 },
        { y: 0, opacity: 1, delay: 0.4 }
      )
      .fromTo(titleRef.current,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1 },
        '-=0.8'
      )
      .fromTo(subtitleRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1 },
        '-=0.8'
      )
      .fromTo(ctaRef.current.children,
        { scale: 0.9, opacity: 0 },
        { scale: 1, opacity: 1, stagger: 0.1 },
        '-=0.8'
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      ref={containerRef}
      className="relative min-h-[85vh] flex items-center justify-center px-6 md:px-12 pt-28 pb-12 overflow-hidden text-center"
    >
      {/* Background warm flares */}
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 w-[400px] h-[400px] bg-luxury-gold/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 w-[400px] h-[400px] bg-amber-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl w-full z-10 flex flex-col items-center">
        
        {/* Luxury Tag Badge */}
        <div 
          ref={badgeRef}
          className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/40 border border-amber-900/10 shadow-[0_4px_20px_rgba(230,195,92,0.1)] mb-8"
        >
          <Sofa className="w-3.5 h-3.5 text-luxury-gold" />
          <span className="text-[10px] font-sans tracking-[0.3em] text-amber-950/80 uppercase font-semibold">PREMIUM LIVING SHOWROOM</span>
        </div>

        {/* Elegant Serif Headline */}
        <h1 
          ref={titleRef}
          className="text-4xl md:text-5xl lg:text-6xl font-serif font-extrabold text-amber-950 leading-[1.15] tracking-wide mb-8 max-w-3xl"
        >
          Luxury Furniture <br />
          for <span className="text-luxury-gold italic font-normal">Every Room</span>
        </h1>

        {/* Subtitle */}
        <p 
          ref={subtitleRef}
          className="text-amber-900/80 font-sans text-sm md:text-base font-light max-w-xl leading-relaxed mb-10"
        >
          Sofas, Beds, Dining Tables, Wardrobes & Office Collections. Custom handcrafted luxury interior concepts carved in solid wood and premium finishes.
        </p>

        {/* CTAs */}
        <div ref={ctaRef} className="flex flex-wrap gap-4 items-center justify-center">
          <button
            onClick={() => scrollTo('furniture-grid-section')}
            className="px-8 py-4 rounded-full bg-gradient-to-r from-luxury-gold to-amber-600 hover:from-luxury-gold/90 hover:to-amber-600/90 text-white text-xs font-bold tracking-[0.2em] uppercase shadow-[0_8px_30px_rgba(230,195,92,0.3)] flex items-center space-x-2 transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
          >
            <span>Explore Collection</span>
            <ArrowDown className="w-4 h-4 animate-bounce" />
          </button>

          <button
            onClick={() => scrollTo('furniture-contact-section')}
            className="px-8 py-4 rounded-full border border-amber-950/20 hover:border-amber-950 text-amber-950 hover:text-black text-xs font-bold tracking-[0.2em] uppercase bg-white/40 hover:bg-white/60 flex items-center space-x-2 transition-all duration-300 transform hover:-translate-y-0.5"
          >
            <Calendar className="w-4 h-4 text-luxury-gold" />
            <span>Book Home Visit</span>
          </button>
        </div>

      </div>
    </section>
  );
}
