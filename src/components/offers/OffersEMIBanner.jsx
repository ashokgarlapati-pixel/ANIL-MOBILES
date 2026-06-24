import React from 'react';
import { Sparkles, CreditCard } from 'lucide-react';

export default function OffersEMIBanner() {
  const offerText = "0% EMI on purchases above ₹10,000 — No Cost EMI Available";
  const marqueeItems = Array(6).fill(offerText);

  return (
    <div className="w-full px-6 md:px-12 max-w-7xl mx-auto z-10 relative my-16">
      
      {/* Dynamic Keyframe style block for neon pulsing shadow border */}
      <style>{`
        @keyframes neon-border-pulse {
          0%, 100% {
            border-color: rgba(230, 195, 92, 0.4);
            box-shadow: 0 0 15px rgba(230, 195, 92, 0.15), inset 0 0 15px rgba(230, 195, 92, 0.05);
          }
          50% {
            border-color: rgba(244, 63, 94, 0.8);
            box-shadow: 0 0 25px rgba(244, 63, 94, 0.35), inset 0 0 20px rgba(244, 63, 94, 0.15);
          }
        }
        .neon-offers-border {
          animation: neon-border-pulse 4s infinite ease-in-out;
        }
      `}</style>

      {/* Banner Box */}
      <div className="neon-offers-border w-full bg-black/75 backdrop-blur-md border rounded-3xl py-6 overflow-hidden relative select-none">
        
        {/* Background flares */}
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-64 h-8 bg-rose-500/10 rounded-full blur-[35px] pointer-events-none" />
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-64 h-8 bg-amber-500/10 rounded-full blur-[35px] pointer-events-none" />

        {/* Marquee Track */}
        <div className="marquee-container">
          <div className="marquee-content flex items-center">
            {marqueeItems.map((item, idx) => (
              <div key={idx} className="flex items-center space-x-12 shrink-0">
                <span className="font-display font-extrabold text-xs md:text-sm tracking-[0.25em] text-white uppercase flex items-center space-x-3">
                  <CreditCard className="w-4.5 h-4.5 text-amber-300 mr-2" />
                  <span>{item}</span>
                </span>
                <Sparkles className="w-3.5 h-3.5 text-rose-400 animate-pulse" />
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
