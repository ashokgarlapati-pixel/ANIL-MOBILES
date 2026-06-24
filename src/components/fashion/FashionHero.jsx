import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function FashionHero() {
  const containerRef = useRef(null);
  const titleRef = useRef(null);

  useEffect(() => {
    // Splits characters and staggers entrance
    if (titleRef.current) {
      const chars = titleRef.current.innerText.split('');
      titleRef.current.innerHTML = '';
      chars.forEach((c) => {
        const span = document.createElement('span');
        span.innerText = c === ' ' ? '\u00A0' : c;
        span.className = 'inline-block opacity-0 translate-y-8 scale-95';
        titleRef.current.appendChild(span);
      });

      gsap.to(titleRef.current.children, {
        opacity: 1,
        y: 0,
        scale: 1,
        stagger: 0.03,
        duration: 1.0,
        ease: 'power3.out',
        delay: 0.4,
      });
    }
  }, []);

  const scrollToGrid = () => {
    const el = document.getElementById('fashion-catalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleConsult = () => {
    const waNumber = '917036356681'; // Support Desk
    const text = "Hello Teja Digitals! I want to check out the new arrivals in the Monsoon 2025 Fashion Collection.";
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/${waNumber}?text=${encoded}`, '_blank');
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center pt-24 px-6 overflow-hidden bg-transparent text-white"
    >
      {/* Decorative center violet/pink blur aura */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(253,164,189,0.06)_0%,transparent_70%)] pointer-events-none" />

      {/* Behind Hero: CSS-animated wave ribbons to simulate silk banners */}
      <div className="absolute inset-0 opacity-15 pointer-events-none overflow-hidden">
        <div className="absolute w-[200%] h-[300px] top-1/3 left-[-50%] bg-gradient-to-r from-transparent via-rose-500/20 to-transparent rotate-[-12deg] blur-2xl animate-pulse" style={{ animationDuration: '6s' }} />
        <div className="absolute w-[200%] h-[200px] top-1/2 left-[-50%] bg-gradient-to-r from-transparent via-purple-500/10 to-transparent rotate-[8deg] blur-3xl animate-pulse" style={{ animationDuration: '8s' }} />
      </div>

      <div className="max-w-4xl mx-auto text-center z-10 relative">
        
        {/* Upper Tag */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-rose-500/5 border border-rose-500/15 text-[10px] tracking-[0.3em] text-rose-300 uppercase font-bold mb-8"
        >
          <Sparkles className="w-3.5 h-3.5 text-rose-300 animate-pulse" />
          <span>FASHION STUDIO</span>
        </motion.div>

        {/* Rose Gold Gradient Title */}
        <h1
          ref={titleRef}
          className="font-serif font-extrabold text-4xl md:text-7xl leading-tight tracking-wide mb-6 uppercase text-transparent bg-clip-text bg-gradient-to-r from-white via-rose-200 to-[#c084fc]"
        >
          Wear Your Confidence. Define Your Style.
        </h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.8 }}
          className="text-slate-300 text-sm md:text-lg max-w-2xl mx-auto font-sans font-light tracking-wide leading-relaxed mb-12"
        >
          Men's, Women's, Kids' & Seasonal Collections — All at Teja Digitals
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 1.0 }}
          className="flex flex-col sm:flex-row justify-center items-center gap-5"
        >
          {/* Shop Button */}
          <button
            onClick={scrollToGrid}
            className="px-8 py-4 rounded-full bg-gradient-to-r from-rose-500 to-purple-600 hover:shadow-[0_4px_25px_rgba(253,164,189,0.35)] text-white font-bold text-xs uppercase tracking-[0.2em] transition-all duration-300 hover:scale-105 active:scale-98 cursor-pointer flex items-center space-x-1.5"
          >
            <span>Shop Fashion</span>
          </button>

          {/* New Arrivals Button */}
          <button
            onClick={handleConsult}
            className="px-8 py-4 rounded-full border border-white/10 hover:border-rose-400 bg-white/3 hover:bg-rose-500/5 text-slate-300 hover:text-rose-300 font-bold text-xs uppercase tracking-[0.2em] transition-all duration-300 hover:scale-105 active:scale-98 cursor-pointer flex items-center space-x-1.5"
          >
            <span>New Arrivals</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>

      </div>

      {/* Bottom overlay curtain */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#030514] to-transparent pointer-events-none" />
    </section>
  );
}
