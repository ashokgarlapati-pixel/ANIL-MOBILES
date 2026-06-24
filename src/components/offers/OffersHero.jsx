import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ArrowDown, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function OffersHero() {
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });
  const heroRef = useRef(null);

  // Dynamic countdown to next midnight (24h loop)
  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      const nextMidnight = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate() + 1,
        0, 0, 0
      );
      const diff = nextMidnight.getTime() - now.getTime();

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft({ hours, minutes, seconds });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  // GSAP Headline reveals
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-reveal',
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, stagger: 0.15, ease: 'power3.out' }
      );
      gsap.fromTo(
        '.timer-box',
        { scale: 0.9, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1, delay: 0.6, ease: 'back.out(1.5)' }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleScrollDown = () => {
    const grid = document.getElementById('offers-categories-section');
    if (grid) {
      grid.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Helper to format numbers with leading zero
  const formatNum = (num) => String(num).padStart(2, '0');

  return (
    <section 
      ref={heroRef}
      className="relative w-full min-h-screen flex flex-col justify-center items-center text-center px-6 z-10 pt-20"
    >
      {/* Decorative background flare */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-gradient-to-tr from-rose-500/10 to-amber-500/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Ribbon Tag */}
      <div className="hero-reveal inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-rose-500/20 to-amber-500/20 border border-rose-500/20 mb-6 shadow-[0_0_15px_rgba(244,63,94,0.15)]">
        <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
        <span className="text-[10px] font-sans font-extrabold tracking-[0.25em] text-amber-300 uppercase">
          FESTIVAL BONANZA DEALS
        </span>
      </div>

      {/* Main Headline */}
      <h1 className="hero-reveal font-display font-extrabold text-4xl md:text-7xl tracking-wide leading-none uppercase text-white mb-6">
        Exclusive Deals. <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-rose-400 to-cyan-400">
          Unbeatable Prices.
        </span>
      </h1>

      {/* Subtext */}
      <p className="hero-reveal text-slate-300 text-sm md:text-lg font-sans font-light max-w-2xl leading-relaxed mb-12">
        Festival offers on Mobiles, Electronics, Furniture, Jewellery & Fashion. Limited stock available. Grab yours before the countdown hits zero.
      </p>

      {/* Digital Glowing Timer Widget */}
      <div className="timer-box flex items-center space-x-4 md:space-x-8 bg-black/60 border border-white/10 rounded-3xl p-6 md:p-8 backdrop-blur-2xl shadow-[0_0_35px_rgba(230,195,92,0.15)] mb-12 relative overflow-hidden">
        
        {/* Glow boarder highlight */}
        <div className="absolute inset-0 bg-gradient-to-r from-amber-500/5 via-rose-500/5 to-cyan-500/5 opacity-40 pointer-events-none" />

        {/* Time Units */}
        <div className="flex flex-col items-center">
          <span className="font-mono text-3xl md:text-5xl font-extrabold text-amber-400 tracking-wider filter drop-shadow-[0_0_10px_rgba(230,195,92,0.5)]">
            {formatNum(timeLeft.hours)}
          </span>
          <span className="text-[8px] font-sans tracking-widest text-slate-500 uppercase mt-2">Hours</span>
        </div>

        <span className="font-mono text-2xl md:text-4xl text-slate-600 animate-pulse">:</span>

        <div className="flex flex-col items-center">
          <span className="font-mono text-3xl md:text-5xl font-extrabold text-rose-400 tracking-wider filter drop-shadow-[0_0_10px_rgba(244,63,94,0.5)]">
            {formatNum(timeLeft.minutes)}
          </span>
          <span className="text-[8px] font-sans tracking-widest text-slate-500 uppercase mt-2">Minutes</span>
        </div>

        <span className="font-mono text-2xl md:text-4xl text-slate-600 animate-pulse">:</span>

        <div className="flex flex-col items-center">
          <span className="font-mono text-3xl md:text-5xl font-extrabold text-cyan-400 tracking-wider filter drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]">
            {formatNum(timeLeft.seconds)}
          </span>
          <span className="text-[8px] font-sans tracking-widest text-slate-500 uppercase mt-2">Seconds</span>
        </div>

      </div>

      {/* Call to Actions */}
      <div className="hero-reveal flex flex-col sm:flex-row gap-4 justify-center items-center">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleScrollDown}
          className="px-8 py-4.5 rounded-full bg-gradient-to-r from-amber-400 to-rose-500 hover:shadow-[0_0_25px_rgba(230,195,92,0.4)] text-white font-sans text-xs font-bold tracking-[0.2em] uppercase flex items-center space-x-2.5 transition-all duration-300 cursor-pointer"
        >
          <span>Grab the Deal</span>
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </motion.button>
      </div>

    </section>
  );
}
