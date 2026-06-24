import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MessageCircle, Eye, Tag } from 'lucide-react';
import { motion } from 'framer-motion';
import { offersData } from './offersData';

// Import local catalogs to find correct original indexes for detail triggers
import { phonesData } from '../mobiles/phonesData';
import { electronicsData } from '../electronics/electronicsData';
import { furnitureData } from '../furniture/furnitureData';
import { jewelleryData } from '../jewellery/jewelleryData';
import { fashionData } from '../fashion/fashionData';

gsap.registerPlugin(ScrollTrigger);

const catalogMaps = {
  Mobiles: { key: 'mobiles', data: phonesData },
  Electronics: { key: 'electronics', data: electronicsData },
  Furniture: { key: 'furniture', data: furnitureData },
  Jewellery: { key: 'jewellery', data: jewelleryData },
  Fashion: { key: 'fashion', data: fashionData },
};

export default function OffersGrid({ selectedCategory, onViewDetails }) {
  const gridRef = useRef(null);
  const cardsRef = useRef([]);

  // Filter offers by category
  const filteredOffers = offersData.filter(offer => 
    selectedCategory === 'All' ? true : offer.category === selectedCategory
  );

  // GSAP ScrollTrigger stagger reveal
  useEffect(() => {
    ScrollTrigger.getAll().forEach(t => {
      if (t.vars.id && t.vars.id.includes('offers-card-trigger')) {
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
            stagger: 0.08,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              id: 'offers-card-trigger',
              trigger: gridRef.current,
              start: 'top 85%',
              toggleActions: 'play none none none',
            }
          }
        );
      }
    }, gridRef);

    return () => ctx.revert();
  }, [filteredOffers]);

  const handleMouseMove = (e, index) => {
    const card = cardsRef.current[index];
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((centerY - y) / centerY) * 12; // tilt max 12deg
    const rotateY = ((x - centerX) / centerX) * 12;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.025, 1.025, 1.025)`;
    card.style.setProperty('--mouse-x', `${(x / rect.width) * 100}%`);
    card.style.setProperty('--mouse-y', `${(y / rect.height) * 100}%`);
  };

  const handleMouseLeave = (index) => {
    const card = cardsRef.current[index];
    if (!card) return;
    card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
  };

  const handleEnquiry = (offer) => {
    const waNumber = '917036356681'; // WhatsApp support: 7036356681
    const text = `Hello Teja Digitals! I want to claim the Festival Offer for:
*${offer.name}* at the special price of *${offer.price}* (originally ${offer.originalPrice}, ${offer.discount}).
Could you please confirm if this deal is still active in-store?`;
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/${waNumber}?text=${encoded}`, '_blank');
  };

  const handleTriggerDetails = (offer) => {
    const mapInfo = catalogMaps[offer.category];
    if (!mapInfo) return;

    // Find the index of matching item name/id in the catalog
    let idx = mapInfo.data.findIndex(p => p.id === offer.id || p.name === offer.name);
    if (idx === -1) {
      idx = 0; // fallback
    }
    onViewDetails(mapInfo.key, idx);
  };

  return (
    <section id="offers-grid-section" className="py-12 px-6 md:px-12 max-w-7xl mx-auto z-10 relative">
      
      {/* Dynamic Keyframe Animation Stylesheet Block */}
      <style>{`
        @keyframes anim-border-gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animated-deals-border {
          background-size: 200% 200%;
          animation: anim-border-gradient 3.5s linear infinite;
        }
      `}</style>

      {/* Grid */}
      <div 
        ref={gridRef}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16 animate-fade-in"
      >
        {filteredOffers.map((offer, idx) => {
          return (
            <div
              key={offer.id}
              ref={(el) => (cardsRef.current[idx] = el)}
              onMouseMove={(e) => handleMouseMove(e, idx)}
              onMouseLeave={() => handleMouseLeave(idx)}
              className="relative p-[1.5px] rounded-3xl overflow-hidden glass-panel bg-white/[0.01] animated-deals-border border shadow-2xl transition-all duration-300 ease-out group cursor-default"
              style={{
                transformStyle: 'preserve-3d',
                backgroundImage: 'linear-gradient(135deg, #e6c35c, #ff3366, #00f0ff, #e6c35c)',
              }}
            >
              {/* Internal Card Content */}
              <div className="p-6 flex flex-col h-full bg-black/70 rounded-[23px] relative z-10">
                
                {/* Header: Category and floating discount tag */}
                <div className="flex justify-between items-center mb-6">
                  <span className="text-[9px] font-sans font-extrabold tracking-[0.25em] text-slate-400 uppercase">
                    {offer.category}
                  </span>
                  
                  {/* Floating Discount Tag */}
                  <motion.div 
                    initial={{ scale: 0.9 }}
                    animate={{ scale: [0.95, 1.05, 0.95] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                    className="flex items-center space-x-1 px-2.5 py-1 rounded-full bg-rose-500/20 border border-rose-500/30 shadow-[0_0_10px_rgba(244,63,94,0.4)]"
                  >
                    <Tag className="w-3 h-3 text-rose-300" />
                    <span className="text-[9px] font-mono font-extrabold text-rose-300 tracking-wide uppercase">
                      {offer.discount}
                    </span>
                  </motion.div>
                </div>

                {/* Graphic product container */}
                <div className="h-44 w-full flex items-center justify-center relative mb-6 overflow-hidden bg-black/40 rounded-2xl border border-white/5">
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,_transparent_1px),_linear-gradient(90deg,_rgba(255,255,255,0.01)_1px,_transparent_1px)] bg-[size:10px_10px]" />
                  <div className={`absolute w-28 h-28 rounded-full bg-gradient-to-tr ${offer.visualColor} opacity-5 blur-2xl group-hover:scale-130 transition-transform duration-500`} />
                  
                  {/* Product Photo */}
                  <img
                    src={offer.image}
                    alt={offer.name}
                    className="h-32 w-auto max-w-[85%] object-contain z-10 transition-transform duration-500 ease-out group-hover:scale-110 filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.6)] rounded-lg"
                    loading="lazy"
                  />
                </div>

                {/* Body details */}
                <h3 className="font-display font-extrabold text-base text-white mb-2 group-hover:text-amber-300 transition-colors duration-300">
                  {offer.name}
                </h3>
                <p className="text-slate-400 font-sans text-xs font-light line-clamp-2 leading-relaxed mb-6">
                  {offer.tagline}
                </p>

                {/* Footer price & triggers */}
                <div className="mt-auto pt-2 flex flex-col space-y-4">
                  {/* Original was price struck through vs Special deal price */}
                  <div className="flex justify-between items-end border-t border-white/5 pt-4">
                    <div className="flex flex-col text-left">
                      <span className="text-[8px] font-sans text-slate-500 tracking-wider uppercase">Original Price</span>
                      <span className="text-xs font-mono text-slate-400 line-through tracking-wide">
                        {offer.originalPrice}
                      </span>
                    </div>
                    <div className="flex flex-col text-right">
                      <span className="text-[8px] font-sans text-amber-400 tracking-wider uppercase font-bold">FESTIVE DEAL</span>
                      <span className="text-lg font-display font-extrabold text-amber-300 tracking-wide filter drop-shadow-[0_0_6px_rgba(230,195,92,0.4)]">
                        {offer.price}
                      </span>
                    </div>
                  </div>

                  {/* Operational Triggers */}
                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <button
                      onClick={() => handleTriggerDetails(offer)}
                      className="px-3 py-3 rounded-xl border border-white/10 hover:border-amber-400/50 bg-white/2 hover:bg-amber-400/5 text-slate-300 hover:text-white font-sans text-[10px] font-bold tracking-[0.1em] uppercase flex items-center justify-center space-x-1.5 transition-all duration-300 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Details</span>
                    </button>
                    <button
                      onClick={() => handleEnquiry(offer)}
                      className="px-3 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-rose-500 hover:shadow-[0_0_15px_rgba(230,195,92,0.4)] text-white font-sans text-[10px] font-bold tracking-[0.1em] uppercase flex items-center justify-center space-x-1.5 transition-all duration-300 cursor-pointer"
                    >
                      <MessageCircle className="w-3.5 h-3.5 fill-white/10" />
                      <span>Claim</span>
                    </button>
                  </div>
                </div>

              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
