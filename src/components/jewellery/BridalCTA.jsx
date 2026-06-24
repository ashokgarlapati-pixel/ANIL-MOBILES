import React from 'react';
import { Sparkles, MessageCircle } from 'lucide-react';

export default function BridalCTA() {
  const handleInquiry = () => {
    const waNumber = '917036356681'; // Support Desk
    const text = "Hello Teja Digitals! I am planning my wedding and would like to claim the customized Bridal Collection consultation packages.";
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/${waNumber}?text=${encoded}`, '_blank');
  };

  return (
    <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto z-10 relative">
      <div className="relative rounded-3xl overflow-hidden p-8 md:p-16 border border-luxury-gold/20 shadow-xl bg-gradient-to-br from-[#fbf9f5] via-[#faf6ee] to-[#f4ebd0]">
        
        {/* Floating gold particle overlay using keyframes */}
        <div className="absolute inset-0 opacity-15 pointer-events-none overflow-hidden">
          <div className="absolute w-2 h-2 bg-luxury-gold rounded-full top-1/4 left-1/4 animate-ping" />
          <div className="absolute w-3 h-3 bg-yellow-600 rounded-full top-3/4 left-1/3 animate-pulse" />
          <div className="absolute w-1.5 h-1.5 bg-luxury-gold rounded-full top-1/3 left-2/3 animate-ping" style={{ animationDelay: '1s' }} />
          <div className="absolute w-2 h-2 bg-yellow-500 rounded-full top-2/3 left-4/5 animate-pulse" style={{ animationDelay: '0.5s' }} />
          <div className="absolute w-4 h-4 bg-luxury-gold rounded-full top-1/5 left-3/4 animate-pulse" style={{ animationDelay: '1.5s' }} />
        </div>

        {/* Text Contents */}
        <div className="relative z-10 text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-luxury-gold/15 border border-luxury-gold/30 text-[9px] tracking-[0.25em] text-amber-950 uppercase font-bold mb-6">
            <Sparkles className="w-3 h-3 text-amber-950 animate-spin-slow" />
            <span>BRIDAL SPECIALS</span>
          </div>

          <h2 className="font-serif font-extrabold text-3xl md:text-5xl text-amber-950 leading-tight uppercase mb-6 tracking-wide">
            Complete Your Bridal Look with Teja Jewellery
          </h2>
          
          <p className="text-amber-900/80 text-sm font-sans font-light leading-relaxed mb-10 tracking-wide">
            Customize our standard designs to match your wedding attire. Schedule a digital or in-showroom design consultation with our master craftsmen today.
          </p>

          <button
            onClick={handleInquiry}
            className="px-8 py-4 rounded-full bg-gradient-to-r from-luxury-gold to-amber-600 hover:shadow-[0_4px_20px_rgba(230,195,92,0.3)] text-white font-bold text-xs uppercase tracking-[0.2em] transition-all duration-300 hover:scale-105 active:scale-98 cursor-pointer flex items-center justify-center space-x-2 mx-auto"
          >
            <MessageCircle className="w-4 h-4 fill-white" />
            <span>Book Bridal Consultation</span>
          </button>
        </div>
      </div>
    </section>
  );
}
