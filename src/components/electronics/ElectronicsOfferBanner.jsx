import React from 'react';
import { Sparkles, Star } from 'lucide-react';

export default function ElectronicsOfferBanner() {
  const offerText = "EMI starts at ₹999/month — Zero interest on select products";
  
  // Multiply the text to ensure a continuous and seamless loop across wide displays
  const marqueeItems = Array(8).fill(offerText);

  return (
    <div className="w-full bg-luxury-purple/5 backdrop-blur-md border-y border-white/5 py-6 overflow-hidden relative z-10 select-none my-12">
      {/* Background glowing highlights */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-12 bg-luxury-blue/10 rounded-full blur-[40px] pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-12 bg-luxury-purple/10 rounded-full blur-[40px] pointer-events-none" />

      {/* Marquee Track container */}
      <div className="marquee-container">
        <div className="marquee-content flex items-center">
          {marqueeItems.map((item, idx) => (
            <div key={idx} className="flex items-center space-x-8 shrink-0">
              <span className="font-display font-extrabold text-xs md:text-sm tracking-[0.25em] text-white uppercase flex items-center space-x-2">
                <Sparkles className="w-3.5 h-3.5 text-luxury-gold animate-pulse mr-2" />
                <span>{item}</span>
              </span>
              <Star className="w-3 h-3 text-luxury-blue fill-luxury-blue opacity-50 animate-spin-slow" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
