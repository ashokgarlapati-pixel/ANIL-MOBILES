import React from 'react';
import { Sparkles, Star, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function SeasonBanner() {
  const message = "NEW SEASON ARRIVALS — MONSOON 2025 COLLECTION IS HERE";
  const marqueeItems = Array(6).fill(message);

  const handleCTA = () => {
    const section = document.getElementById('fashion-grid-section');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-16 px-6 md:px-12 max-w-7xl mx-auto z-10 relative">
      {/* Luxurious Ribbon Panel */}
      <div className="relative rounded-[2.5rem] overflow-hidden p-8 md:p-16 border border-rose-500/10 bg-gradient-to-r from-slate-950 via-purple-950/20 to-slate-950 shadow-2xl backdrop-blur-3xl flex flex-col md:flex-row items-center justify-between gap-8">
        
        {/* Glowing backgrounds */}
        <div className="absolute -top-12 -left-12 w-64 h-64 bg-rose-500/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-purple-600/5 rounded-full blur-[100px] pointer-events-none" />

        {/* Content Side */}
        <div className="relative z-10 max-w-2xl text-center md:text-left">
          <div className="inline-flex items-center space-x-2 bg-rose-500/10 border border-rose-500/20 px-3.5 py-1.5 rounded-full mb-6">
            <Sparkles className="w-3.5 h-3.5 text-rose-300 animate-pulse" />
            <span className="text-[10px] font-sans font-extrabold tracking-[0.2em] text-rose-300 uppercase">
              Limited Edition Release
            </span>
          </div>

          <h2 className="text-3xl md:text-5xl font-display font-extrabold text-white tracking-wide leading-tight mb-4 uppercase">
            Monsoon 2025 <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-pink-300 to-purple-400">
              Luxury Couture
            </span>
          </h2>
          
          <p className="text-slate-400 text-sm md:text-base font-sans font-light max-w-lg leading-relaxed">
            Discover lightweight, water-resistant fabrics paired with traditional rich Indian embroideries. Designed specifically for monsoon elegance and comfort.
          </p>
        </div>

        {/* CTA Button Side */}
        <div className="relative z-10 shrink-0">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleCTA}
            className="group px-8 py-4.5 rounded-full bg-gradient-to-r from-rose-500 to-purple-600 hover:shadow-[0_0_25px_rgba(244,63,94,0.4)] text-white font-sans text-xs font-bold tracking-[0.2em] uppercase flex items-center space-x-2.5 transition-all duration-300 cursor-pointer"
          >
            <span>Explore Collection</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
          </motion.button>
        </div>

      </div>

      {/* Marquee Ticker Loop Below Ribbon */}
      <div className="w-full bg-rose-500/5 backdrop-blur-md border-y border-rose-500/10 py-5 overflow-hidden relative z-10 select-none my-12 rounded-2xl">
        <div className="marquee-container">
          <div className="marquee-content flex items-center">
            {marqueeItems.map((item, idx) => (
              <div key={idx} className="flex items-center space-x-8 shrink-0">
                <span className="font-display font-extrabold text-[10px] md:text-xs tracking-[0.3em] text-white uppercase flex items-center space-x-2">
                  <Star className="w-3 h-3 text-rose-300 animate-pulse-slow mr-2" />
                  <span>{item}</span>
                </span>
                <span className="text-purple-400 opacity-60">•</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
