import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MessageCircle, Eye } from 'lucide-react';
import { electronicsData } from './electronicsData';

gsap.registerPlugin(ScrollTrigger);

export default function ElectronicsGrid({ selectedCategory, onViewDetails }) {
  const gridRef = useRef(null);
  const cardsRef = useRef([]);

  // Filter electronics by category
  const filteredProducts = electronicsData.filter(product => 
    selectedCategory === 'All' ? true : product.category === selectedCategory
  );

  // GSAP ScrollTrigger stagger entrance reveal
  useEffect(() => {
    // Clear existing triggers if any
    ScrollTrigger.getAll().forEach(t => {
      if (t.vars.id && t.vars.id.includes('elec-card-trigger')) {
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
              id: 'elec-card-trigger',
              trigger: gridRef.current,
              start: 'top 85%',
              toggleActions: 'play none none none',
            }
          }
        );
      }
    }, gridRef);

    return () => ctx.revert();
  }, [filteredProducts]);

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

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    card.style.setProperty('--mouse-x', `${(x / rect.width) * 100}%`);
    card.style.setProperty('--mouse-y', `${(y / rect.height) * 100}%`);
  };

  const handleMouseLeave = (index) => {
    const card = cardsRef.current[index];
    if (!card) return;
    card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
  };

  const handleEnquiry = (product) => {
    const waNumber = '917036356681'; // WhatsApp number: 7036356681
    const text = `Hello Teja Digitals! I am interested in ordering the:
*${product.name}* (${product.price}) from your Electronics showroom catalog.
Could you please provide details about availability and installation support?`;
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/${waNumber}?text=${encoded}`, '_blank');
  };

  return (
    <section id="electronics-grid-section" className="py-12 px-6 md:px-12 max-w-7xl mx-auto z-10 relative">
      
      {/* Title */}
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-display font-extrabold text-white tracking-widest uppercase mb-4">
          Showroom Catalog
        </h2>
        <p className="text-slate-400 text-sm max-w-xl mx-auto font-sans font-light">
          Inspect technical details, compare pricing, or message our sales desk directly via WhatsApp.
        </p>
      </div>

      {/* Grid */}
      <div 
        ref={gridRef}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
      >
        {filteredProducts.map((product, idx) => {
          // Find the original index in the electronicsData catalog to launch detail modal tab
          const originalIndex = electronicsData.findIndex(p => p.id === product.id);

          return (
            <div
              key={product.id}
              ref={(el) => (cardsRef.current[idx] = el)}
              onMouseMove={(e) => handleMouseMove(e, idx)}
              onMouseLeave={() => handleMouseLeave(idx)}
              className="relative p-[1px] rounded-3xl overflow-hidden glass-panel bg-white/[0.02] border border-white/5 shadow-2xl transition-all duration-300 ease-out group cursor-default"
              style={{
                transformStyle: 'preserve-3d',
                backgroundImage: 'radial-gradient(circle 180px at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(112, 0, 255, 0.15), transparent 80%)',
              }}
            >
              {/* Internal Card */}
              <div className="p-6 flex flex-col h-full bg-black/40 rounded-[23px] relative z-10">
                
                {/* Header: Category Badge */}
                <div className="flex justify-between items-center mb-6">
                  <span className="text-[9px] font-sans font-extrabold tracking-[0.2em] text-slate-400 uppercase">
                    {product.category}
                  </span>
                  <div className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-luxury-purple to-luxury-blue shadow-[0_0_8px_rgba(112,0,255,0.8)]" />
                </div>

                {/* Graphic product container */}
                <div className="h-48 w-full flex items-center justify-center relative mb-6 overflow-hidden bg-black/30 rounded-2xl border border-white/5">
                  {/* Grid Lines Overlay */}
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.012)_1px,_transparent_1px),_linear-gradient(90deg,_rgba(255,255,255,0.012)_1px,_transparent_1px)] bg-[size:12px_12px]" />
                  <div className={`absolute w-32 h-32 rounded-full bg-gradient-to-tr ${product.visualColor} opacity-5 blur-2xl group-hover:scale-125 transition-transform duration-500`} />
                  
                  {/* Product Photo */}
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-36 w-auto max-w-[90%] object-contain z-10 transition-transform duration-500 ease-out group-hover:scale-110 filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.6)] rounded-lg"
                    loading="lazy"
                  />
                </div>

                {/* Body details */}
                <h3 className="font-display font-extrabold text-base text-white mb-2 group-hover:text-luxury-purple transition-colors duration-300">
                  {product.name}
                </h3>
                <p className="text-slate-400 font-sans text-xs font-light line-clamp-2 leading-relaxed mb-6">
                  {product.tagline}
                </p>

                {/* Footer price & triggers */}
                <div className="mt-auto pt-2 flex flex-col space-y-4">
                  <div className="flex justify-between items-baseline">
                    <span className="text-[9px] font-sans text-slate-500 tracking-wider">SHOWROOM PRICE</span>
                    <div className="flex items-center space-x-2">
                      {product.originalPrice && (
                        <span className="text-xs font-mono text-slate-500 line-through">
                          {product.originalPrice}
                        </span>
                      )}
                      <span className="text-lg font-display font-extrabold text-luxury-gold tracking-wide">
                        {product.price}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <button
                      onClick={() => onViewDetails(originalIndex)}
                      className="px-3 py-3 rounded-xl border border-white/10 hover:border-luxury-purple/50 bg-white/2 hover:bg-luxury-purple/5 text-slate-300 hover:text-white font-sans text-[10px] font-bold tracking-[0.1em] uppercase flex items-center justify-center space-x-1.5 transition-all duration-300 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Details</span>
                    </button>
                    <button
                      onClick={() => handleEnquiry(product)}
                      className="px-3 py-3 rounded-xl bg-gradient-to-r from-luxury-purple to-luxury-blue hover:shadow-[0_0_15px_rgba(112,0,255,0.4)] text-white font-sans text-[10px] font-bold tracking-[0.1em] uppercase flex items-center justify-center space-x-1.5 transition-all duration-300 cursor-pointer"
                    >
                      <MessageCircle className="w-3.5 h-3.5 fill-white/10" />
                      <span>Enquire</span>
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
