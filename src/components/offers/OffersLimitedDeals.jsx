import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MessageCircle, Clock, Zap } from 'lucide-react';
import { limitedDeals } from './offersData';

gsap.registerPlugin(ScrollTrigger);

// Helper component for each horizontal deal countdown
function DealCountdown({ initialHours }) {
  const [secondsLeft, setSecondsLeft] = useState(initialHours * 3600);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [secondsLeft]);

  const h = Math.floor(secondsLeft / 3600);
  const m = Math.floor((secondsLeft % 3600) / 60);
  const s = secondsLeft % 60;

  const pad = (n) => String(n).padStart(2, '0');

  return (
    <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 font-mono text-xs font-bold tracking-wider shadow-[0_0_10px_rgba(244,63,94,0.15)]">
      <Clock className="w-3.5 h-3.5 animate-pulse" />
      <span>{pad(h)}h : {pad(m)}m : {pad(s)}s</span>
    </div>
  );
}

export default function OffersLimitedDeals() {
  const containerRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardsRef.current.filter(Boolean),
        { x: -50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          stagger: 0.12,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleClaim = (deal) => {
    const number = '917036356681'; // WhatsApp number: 7036356681
    const text = `Hello Teja Digitals! I want to claim the Limited Time Flash Deal for:
*${deal.name}* at the special price of *${deal.price}* (originally ${deal.originalPrice}, ${deal.discount}).
Please reserve this item for me. Thank you!`;
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/${number}?text=${encoded}`, '_blank');
  };

  return (
    <section 
      ref={containerRef}
      className="py-16 px-6 md:px-12 max-w-7xl mx-auto z-10 relative"
    >
      {/* Title */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 mb-4">
          <Zap className="w-3.5 h-3.5 text-rose-300 animate-bounce" />
          <span className="text-[10px] font-sans tracking-[0.2em] text-rose-300 uppercase font-bold">Flash Sales</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-display font-extrabold text-white tracking-widest uppercase mb-4">
          Limited Time Deals
        </h2>
        <p className="text-slate-400 text-sm max-w-xl mx-auto font-sans font-light">
          Supercharged discounts valid only for a few hours. Claim yours immediately via WhatsApp.
        </p>
      </div>

      {/* Horizontal Cards list */}
      <div className="flex flex-col space-y-6">
        {limitedDeals.map((deal, idx) => (
          <div
            key={deal.id}
            ref={(el) => (cardsRef.current[idx] = el)}
            className="glass-panel p-6 rounded-3xl border border-white/5 bg-white/[0.01] hover:border-rose-500/20 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl transition-all duration-300 hover:scale-[1.01]"
          >
            {/* Left Column: Image and title details */}
            <div className="flex flex-col sm:flex-row items-center gap-6 w-full md:w-auto">
              
              {/* Product Photo */}
              <div className="w-24 h-24 rounded-2xl overflow-hidden bg-black/40 border border-white/5 flex items-center justify-center shrink-0">
                <img
                  src={deal.image}
                  alt={deal.name}
                  className="w-full h-full object-cover rounded-lg"
                  loading="lazy"
                />
              </div>

              {/* Title & category */}
              <div className="text-center sm:text-left">
                <span className="text-[9px] font-sans font-extrabold tracking-[0.25em] text-rose-400 uppercase">
                  {deal.category}
                </span>
                <h3 className="font-display font-extrabold text-lg text-white mb-2 mt-1">
                  {deal.name}
                </h3>
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
                  <span className="text-[10px] font-sans text-slate-500 uppercase">Discount:</span>
                  <span className="text-xs font-mono font-extrabold text-rose-300 bg-rose-500/10 px-2.5 py-0.5 rounded-full border border-rose-500/20">
                    {deal.discount}
                  </span>
                </div>
              </div>

            </div>

            {/* Middle Column: Countdown and Pricing details */}
            <div className="flex flex-col sm:flex-row items-center gap-6 md:gap-12 w-full md:w-auto justify-center">
              
              {/* Countdown Ticker */}
              <DealCountdown initialHours={deal.hoursLeft} />

              {/* Price display */}
              <div className="flex items-center space-x-4">
                <div className="flex flex-col text-right">
                  <span className="text-[8px] font-sans text-slate-500 tracking-wider uppercase">Original</span>
                  <span className="text-sm font-mono text-slate-400 line-through">
                    {deal.originalPrice}
                  </span>
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[8px] font-sans text-amber-400 tracking-wider uppercase font-bold">Flash Price</span>
                  <span className="text-xl font-display font-extrabold text-amber-300 filter drop-shadow-[0_0_6px_rgba(230,195,92,0.4)]">
                    {deal.price}
                  </span>
                </div>
              </div>

            </div>

            {/* Right Column: Claim Button */}
            <div className="w-full md:w-auto shrink-0">
              <button
                onClick={() => handleClaim(deal)}
                className="w-full md:w-auto px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 to-rose-500 hover:shadow-[0_0_20px_rgba(230,195,92,0.35)] text-white font-sans text-[10px] font-bold tracking-[0.2em] uppercase flex items-center justify-center space-x-2 transition-all duration-300 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 fill-white/10" />
                <span>Claim This Deal</span>
              </button>
            </div>

          </div>
        ))}
      </div>

    </section>
  );
}
