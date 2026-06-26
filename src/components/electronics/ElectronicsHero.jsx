import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Zap, ArrowDown, Activity } from 'lucide-react';

export default function ElectronicsHero() {
  const containerRef = useRef(null);
  const charsRef = useRef([]);
  const subtextRef = useRef(null);
  const ctaRef = useRef(null);
  const badgeRef = useRef(null);

  const headline = "Power Up Your Home with Premium Electronics";

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      // 1. Badge slide down
      tl.fromTo(badgeRef.current,
        { y: -30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.0, delay: 0.5 }
      );

      // 2. Spark Text Reveal: Animate letters with high-frequency opacity flickers
      if (charsRef.current.length > 0) {
        // First animate each letter in with a stagger, starting at opacity 0 but flickering
        charsRef.current.forEach((char, idx) => {
          if (!char) return;
          
          // Generate a individual random flicker timeline for each character
          const flickerTl = gsap.timeline();
          flickerTl.to(char, {
            opacity: 0.3,
            duration: 0.05 + Math.random() * 0.05,
            repeat: 3 + Math.floor(Math.random() * 4),
            yoyo: true,
            ease: 'none',
            delay: idx * 0.02
          })
          .to(char, {
            opacity: 1,
            textShadow: '0 0 15px rgba(112,0,255,0.8), 0 0 30px rgba(0,240,255,0.4)',
            color: '#ffffff',
            duration: 0.2
          });
        });
      }

      // 3. Subtext slide up
      tl.fromTo(subtextRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.0 },
        '-=0.2'
      );

      // 4. CTA buttons zoom
      tl.fromTo(ctaRef.current.children,
        { scale: 0.9, opacity: 0 },
        { scale: 1, opacity: 1, stagger: 0.1, duration: 0.8 },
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
      className="relative min-h-[85vh] flex items-center justify-center px-6 md:px-12 pt-28 pb-12 overflow-hidden"
    >
      {/* Background neon glows */}
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 w-[450px] h-[450px] bg-luxury-purple/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 w-[400px] h-[400px] bg-luxury-blue/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl w-full text-center z-10 flex flex-col items-center">
        
        {/* Voltage Tag Badge */}
        <div 
          ref={badgeRef}
          className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-black/40 border border-white/5 shadow-[0_0_20px_rgba(112,0,255,0.15)] mb-8"
        >
          <Zap className="w-3.5 h-3.5 text-luxury-purple animate-pulse" />
          <span className="text-[10px] font-sans tracking-[0.3em] text-slate-300 uppercase">HIGH-VOLTAGE SHOWCASE</span>
        </div>

        {/* Electric Spark Headline */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold text-white/5 leading-[1.1] uppercase tracking-wide mb-8 max-w-3xl">
          {headline.split(" ").map((word, wordIdx, wordArr) => (
            <span key={wordIdx} className="inline-block whitespace-nowrap">
              {word.split("").map((char, charIdx) => {
                let globalIdx = 0;
                for (let i = 0; i < wordIdx; i++) {
                  globalIdx += wordArr[i].length + 1; // +1 for the space
                }
                globalIdx += charIdx;
                return (
                  <span
                    key={charIdx}
                    ref={(el) => (charsRef.current[globalIdx] = el)}
                    className="inline-block opacity-0"
                    style={{ textShadow: 'none' }}
                  >
                    {char}
                  </span>
                );
              })}
              {/* Space after word */}
              {wordIdx < wordArr.length - 1 && (
                <span 
                  ref={(el) => {
                    let globalIdx = 0;
                    for (let i = 0; i < wordIdx; i++) {
                      globalIdx += wordArr[i].length + 1;
                    }
                    globalIdx += word.length;
                    charsRef.current[globalIdx] = el;
                  }}
                  className="inline-block opacity-0"
                >
                  &nbsp;
                </span>
              )}
            </span>
          ))}
        </h1>

        {/* Subtitle */}
        <p 
          ref={subtextRef}
          className="text-slate-300 font-sans text-sm md:text-base font-light max-w-xl leading-relaxed mb-10"
        >
          TVs, Refrigerators, ACs, Washing Machines, Laptops & More. Experience the ultimate in smart living with certified brand guarantees, free installations, and exclusive door-step deliveries.
        </p>

        {/* CTAs */}
        <div ref={ctaRef} className="flex flex-wrap gap-4 items-center justify-center">
          <button
            onClick={() => scrollTo('electronics-grid-section')}
            className="btn-sweep px-8 py-4 rounded-full bg-gradient-to-r from-luxury-purple to-luxury-blue text-white text-xs font-bold tracking-[0.2em] uppercase shadow-[0_0_25px_rgba(112,0,255,0.4)] flex items-center space-x-2 transition-all duration-300 cursor-pointer"
          >
            <span>Browse Electronics</span>
            <ArrowDown className="w-4 h-4 animate-bounce" />
          </button>

          <button
            onClick={() => scrollTo('electronics-contact')}
            className="px-8 py-4 rounded-full border border-white/10 hover:border-luxury-gold text-slate-300 hover:text-white text-xs font-bold tracking-[0.2em] uppercase bg-white/2 hover:bg-white/5 flex items-center space-x-2 transition-all duration-300"
          >
            <Activity className="w-4 h-4 text-luxury-gold" />
            <span>Get Best Price</span>
          </button>
        </div>

      </div>
    </section>
  );
}
