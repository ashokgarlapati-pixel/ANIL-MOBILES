import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShoppingCart, Eye, Sparkles } from 'lucide-react';
import { phonesData } from './phonesData';

gsap.registerPlugin(ScrollTrigger);

export default function MobilesGrid({ selectedBrand, onViewDetails }) {
  const [visibleCount, setVisibleCount] = useState(8);
  const gridRef = useRef(null);
  const cardsRef = useRef([]);

  // Filter phones by brand
  const filteredPhones = phonesData.filter(phone => 
    selectedBrand === 'All' ? true : phone.brand === selectedBrand
  );

  // Reset visibility limit when filtering
  useEffect(() => {
    setVisibleCount(8);
  }, [selectedBrand]);

  // GSAP ScrollTrigger for entering product cards
  useEffect(() => {
    // Clear existing triggers if any
    ScrollTrigger.getAll().forEach(t => {
      if (t.vars.id && t.vars.id.includes('mobile-card-trigger')) {
        t.kill();
      }
    });

    const ctx = gsap.context(() => {
      if (cardsRef.current.length > 0) {
        gsap.fromTo(
          cardsRef.current.filter(Boolean),
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              id: 'mobile-card-trigger',
              trigger: gridRef.current,
              start: 'top 85%',
              toggleActions: 'play none none none',
            }
          }
        );
      }
    }, gridRef);

    return () => ctx.revert();
  }, [filteredPhones, visibleCount]);

  const handleMouseMove = (e, index) => {
    const card = cardsRef.current[index];
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((centerY - y) / centerY) * 12; // tilt degrees max 12
    const rotateY = ((x - centerX) / centerX) * 12;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    card.style.setProperty('--mouse-x', `${(x / rect.width) * 100}%`);
    card.style.setProperty('--mouse-y', `${(y / rect.height) * 100}%`);
  };

  const handleMouseLeave = (index) => {
    const card = cardsRef.current[index];
    if (!card) return;
    card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
  };

  // WhatsApp Order Link Generator
  const handleOrder = (phone) => {
    const waNumber = '917036356681'; // WhatsApp: 7036356681
    const text = `Hello Teja Digitals! I want to order the:
*${phone.name}* (${phone.price}) from your Mobile Showroom catalog.
Please let me know availability and delivery options.`;
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/${waNumber}?text=${encoded}`, '_blank');
  };

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + 4);
  };

  return (
    <section id="mobiles-grid" className="py-20 px-6 md:px-12 max-w-7xl mx-auto z-10 relative">
      
      {/* Dynamic Title Context */}
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-display font-extrabold text-white tracking-widest uppercase mb-4">
          Showroom Catalog
        </h2>
        <p className="text-slate-400 text-sm max-w-xl mx-auto font-sans font-light">
          Filter by brand, click for detailed specifications, or WhatsApp directly to purchase.
        </p>
      </div>

      {/* Grid container */}
      <div 
        ref={gridRef}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
      >
        {filteredPhones.slice(0, visibleCount).map((phone, idx) => {
          // Find original index in phonesData to pass to modal
          const originalIndex = phonesData.findIndex(p => p.id === phone.id);

          return (
            <div
              key={phone.id}
              ref={(el) => (cardsRef.current[idx] = el)}
              onMouseMove={(e) => handleMouseMove(e, idx)}
              onMouseLeave={() => handleMouseLeave(idx)}
              className="relative p-[1px] rounded-3xl overflow-hidden glass-panel bg-white/[0.02] border border-white/5 shadow-2xl transition-all duration-300 ease-out group"
              style={{
                transformStyle: 'preserve-3d',
                backgroundImage: 'radial-gradient(circle 180px at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(0, 240, 255, 0.1), transparent 80%)',
              }}
            >
              {/* Card Container */}
              <div className="p-6 flex flex-col h-full bg-black/40 rounded-[23px] relative z-10">
                
                {/* Brand Logo & Pill */}
                <div className="flex justify-between items-center mb-6">
                  <span className="text-[10px] font-sans font-bold tracking-[0.2em] text-slate-400 uppercase">
                    {phone.brand}
                  </span>
                  <div className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-luxury-blue to-luxury-purple shadow-[0_0_8px_rgba(0,240,255,0.8)]" />
                </div>

                {/* Product Image Panel */}
                <div className="h-52 w-full flex items-center justify-center relative mb-6 overflow-hidden bg-black/30 rounded-2xl border border-white/5">
                  {/* Subtle Grid overlay for high-tech feel */}
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,_transparent_1px),_linear-gradient(90deg,_rgba(255,255,255,0.015)_1px,_transparent_1px)] bg-[size:10px_10px]" />
                  <div className={`absolute w-32 h-32 rounded-full bg-gradient-to-tr ${phone.visualColor} opacity-10 blur-2xl group-hover:scale-125 transition-transform duration-500`} />
                  
                  {/* Phone Image */}
                  <img
                    src={phone.image}
                    alt={phone.name}
                    className="h-40 w-auto object-contain z-10 transition-transform duration-500 ease-out group-hover:scale-110 filter drop-shadow-[0_10px_15px_rgba(0,0,0,0.5)]"
                    loading="lazy"
                  />
                </div>

                {/* Info Text */}
                <h3 className="font-display font-extrabold text-lg text-white mb-1 group-hover:text-luxury-blue transition-colors duration-300">
                  {phone.name}
                </h3>
                <p className="text-slate-400 font-sans text-xs font-light line-clamp-2 leading-relaxed mb-4">
                  {phone.tagline}
                </p>

                <div className="mt-auto pt-4 flex flex-col space-y-4">
                  {/* Price */}
                  <div className="flex justify-between items-baseline">
                    <span className="text-[9px] font-sans text-slate-500 tracking-wider">SHOWROOM PRICE</span>
                    <div className="flex items-center space-x-2">
                      {phone.originalPrice && (
                        <span className="text-xs font-mono text-slate-500 line-through">
                          {phone.originalPrice}
                        </span>
                      )}
                      <span className="text-xl font-display font-extrabold text-luxury-gold tracking-wide">
                        {phone.price}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <button
                      onClick={() => onViewDetails(originalIndex)}
                      className="px-3 py-3 rounded-xl border border-white/10 hover:border-luxury-purple/50 bg-white/2 hover:bg-luxury-purple/5 text-slate-300 hover:text-white font-sans text-[10px] font-bold tracking-[0.1em] uppercase flex items-center justify-center space-x-1.5 transition-all duration-300"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Details</span>
                    </button>
                    <button
                      onClick={() => handleOrder(phone)}
                      className="px-3 py-3 rounded-xl bg-gradient-to-r from-luxury-blue to-luxury-purple hover:shadow-[0_0_15px_rgba(0,240,255,0.4)] text-white font-sans text-[10px] font-bold tracking-[0.1em] uppercase flex items-center justify-center space-x-1.5 transition-all duration-300 cursor-pointer"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" />
                      <span>Order</span>
                    </button>
                  </div>
                </div>

              </div>
            </div>
          );
        })}
      </div>

      {/* Load More Button */}
      {filteredPhones.length > visibleCount && (
        <div className="flex justify-center mt-8">
          <button
            onClick={handleLoadMore}
            className="px-8 py-3.5 rounded-full border border-luxury-gold/30 hover:border-luxury-gold text-luxury-gold hover:text-white bg-transparent hover:bg-luxury-gold/5 text-xs font-bold tracking-[0.2em] uppercase flex items-center space-x-2 transition-all duration-300 shadow-[0_0_15px_rgba(230,195,92,0.05)] hover:shadow-[0_0_20px_rgba(230,195,92,0.2)]"
          >
            <Sparkles className="w-4 h-4 animate-spin-slow" />
            <span>Load Remaining Models</span>
          </button>
        </div>
      )}
    </section>
  );
}
