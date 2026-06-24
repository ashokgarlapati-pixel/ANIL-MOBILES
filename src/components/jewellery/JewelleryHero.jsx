import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { Sparkles, Calendar } from 'lucide-react';

export default function JewelleryHero() {
  const containerRef = useRef(null);
  const headlineRef = useRef(null);
  const sparklesRef = useRef([]);

  useEffect(() => {
    // Elegant letter animation using GSAP
    if (headlineRef.current) {
      const chars = headlineRef.current.innerText.split('');
      headlineRef.current.innerHTML = '';
      chars.forEach((c) => {
        const span = document.createElement('span');
        span.innerText = c === ' ' ? '\u00A0' : c;
        span.className = 'inline-block opacity-0';
        headlineRef.current.appendChild(span);
      });

      gsap.to(headlineRef.current.children, {
        opacity: 1,
        y: 0,
        rotateX: 0,
        stagger: 0.04,
        duration: 1.2,
        ease: 'power4.out',
        delay: 0.5,
      });
    }

    // Sparkle twinkling animation loop
    sparklesRef.current.forEach(el => {
      if (el) {
        gsap.to(el, {
          opacity: 0.8,
          scale: 1.3,
          duration: 1.5 + Math.random(),
          repeat: -1,
          yoyo: true,
          delay: Math.random() * 2,
          ease: 'sine.inOut'
        });
      }
    });
  }, []);

  const scrollToCatalog = () => {
    const element = document.getElementById('jewellery-catalog');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleConsultation = () => {
    const waNumber = '917036356681'; // Support Desk
    const text = 'Hello Teja Digitals! I want to schedule a VIP showroom jewellery consultation or inquire about customization options.';
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/${waNumber}?text=${encoded}`, '_blank');
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center pt-24 px-6 overflow-hidden bg-transparent text-amber-950"
    >
      {/* Decorative radial mask */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(230,195,92,0.1)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center z-10 relative">
        {/* Sparkles clusters surrounding the headline */}
        <div ref={(el) => (sparklesRef.current[0] = el)} className="absolute -top-12 -left-6 opacity-30 pointer-events-none">
          <Sparkles className="w-8 h-8 text-luxury-gold" />
        </div>
        <div ref={(el) => (sparklesRef.current[1] = el)} className="absolute -bottom-10 -right-6 opacity-35 pointer-events-none">
          <Sparkles className="w-10 h-10 text-luxury-gold" />
        </div>
        <div ref={(el) => (sparklesRef.current[2] = el)} className="absolute top-1/4 -right-16 opacity-40 pointer-events-none">
          <Sparkles className="w-6 h-6 text-luxury-gold" />
        </div>

        {/* Small Tag */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-luxury-gold/10 border border-luxury-gold/25 text-[10px] tracking-[0.3em] text-amber-900 uppercase font-bold mb-8"
        >
          <span>Ultra-Luxury Boutique</span>
        </motion.div>

        {/* Golden Gradient Title */}
        <h1
          ref={headlineRef}
          className="font-serif font-extrabold text-4xl md:text-7xl leading-tight tracking-wide mb-6 uppercase text-transparent bg-clip-text bg-gradient-to-r from-amber-950 via-amber-900 to-[#b45309]"
        >
          Timeless Jewellery. Crafted for You.
        </h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.8 }}
          className="text-amber-900/80 text-sm md:text-lg max-w-2xl mx-auto font-sans font-light tracking-wide leading-relaxed mb-12"
        >
          Gold, Diamond, Silver, Bridal & Wedding Collections
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 1.0 }}
          className="flex flex-col sm:flex-row justify-center items-center gap-5"
        >
          {/* Explore Collection Button */}
          <button
            onClick={scrollToCatalog}
            className="px-8 py-4 rounded-full bg-gradient-to-r from-luxury-gold to-amber-600 hover:shadow-[0_4px_20px_rgba(230,195,92,0.3)] text-white font-bold text-xs uppercase tracking-[0.2em] transition-all duration-300 hover:scale-105 active:scale-98 cursor-pointer flex items-center space-x-2"
          >
            <span>Explore Collection</span>
          </button>

          {/* Book Consultation Button */}
          <button
            onClick={handleConsultation}
            className="px-8 py-4 rounded-full border border-amber-900/15 hover:border-luxury-gold bg-white/20 hover:bg-luxury-gold/5 text-amber-900 hover:text-luxury-gold font-bold text-xs uppercase tracking-[0.2em] transition-all duration-300 hover:scale-105 active:scale-98 cursor-pointer flex items-center space-x-2"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Consultation</span>
          </button>
        </motion.div>
      </div>

      {/* Luxury gold sweeping gradient mesh at bottom */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#FAF6EE] to-transparent pointer-events-none" />
    </section>
  );
}
