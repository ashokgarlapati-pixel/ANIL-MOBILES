import React from 'react';
import { Star } from 'lucide-react';

const marqueeItems = [
  "MOBILES",
  "ELECTRONICS",
  "FURNITURE",
  "JEWELLERY",
  "FASHION & CLOTHING",
  "TEJA DIGITALS",
  "GENUINE PRODUCTS",
  "UNCOMPROMISED QUALITY",
  "TRUSTED EXPERIENCE",
];

export default function MarqueeStrip() {
  // We double the array to ensure a seamless looping effect across screen widths
  const doubleItems = [...marqueeItems, ...marqueeItems];

  return (
    <div className="w-full bg-luxury-black/60 backdrop-blur-sm border-y border-white/5 py-6 overflow-hidden relative z-10 select-none">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-12 bg-luxury-blue/5 rounded-full blur-[40px] pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-12 bg-luxury-purple/5 rounded-full blur-[40px] pointer-events-none" />

      <div className="marquee-container">
        <div className="marquee-content flex items-center">
          {doubleItems.map((item, idx) => (
            <div key={idx} className="flex items-center space-x-6 shrink-0">
              <span className={`font-display font-bold text-sm md:text-base tracking-[0.3em] uppercase ${
                item === 'TEJA DIGITALS' 
                  ? 'text-gradient-gold drop-shadow-[0_0_10px_rgba(230,195,92,0.3)]' 
                  : item === 'GENUINE PRODUCTS' || item === 'UNCOMPROMISED QUALITY' || item === 'TRUSTED EXPERIENCE'
                    ? 'text-slate-400 font-light'
                    : 'text-white hover:text-luxury-blue transition-colors duration-300'
              }`}>
                {item}
              </span>
              <Star className="w-3 h-3 text-luxury-gold fill-luxury-gold opacity-60 animate-spin-slow shadow-[0_0_5px_rgba(230,195,92,0.5)]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
