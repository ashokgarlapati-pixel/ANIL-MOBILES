import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Eye, MessageCircle } from 'lucide-react';
import { jewelleryData } from './jewelleryData';

gsap.registerPlugin(ScrollTrigger);

export default function JewelleryGrid({ selectedCategory, onViewDetails }) {
  const gridRef = useRef(null);
  const cardsRef = useRef([]);

  // Filter products by selected category
  const filteredProducts = jewelleryData.filter(product => {
    if (selectedCategory === 'All') return true;
    
    const cat = selectedCategory.toLowerCase();
    const name = product.name.toLowerCase();
    const prodCat = product.category.toLowerCase();
    
    if (cat === 'rings') {
      return (name.includes('ring') && !name.includes('earring')) || name.includes('pendant');
    }
    if (cat === 'necklaces') {
      return name.includes('necklace') || name.includes('choker') || name.includes('chain');
    }
    if (cat === 'bangles') {
      return name.includes('bangle') || name.includes('bracelet');
    }
    if (cat === 'earrings') {
      return name.includes('earring') || name.includes('jhumka');
    }
    if (cat === 'bridal') {
      return prodCat.includes('bridal') || name.includes('bridal') || name.includes('choker');
    }
    if (cat === 'silver') {
      return prodCat.includes('silver') || name.includes('silver') || name.includes('anklet');
    }
    
    return product.category === selectedCategory;
  });

  useEffect(() => {
    // Clear old triggers if any
    ScrollTrigger.getAll().forEach(t => {
      if (t.vars.id && t.vars.id.includes('jew-card-trigger')) {
        t.kill();
      }
    });

    const ctx = gsap.context(() => {
      if (cardsRef.current.length > 0) {
        gsap.fromTo(
          cardsRef.current.filter(Boolean),
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.08,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              id: 'jew-card-trigger',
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

    const rotateX = ((centerY - y) / centerY) * 10;
    const rotateY = ((x - centerX) / centerX) * 10;

    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    card.style.setProperty('--mouse-x', `${(x / rect.width) * 100}%`);
    card.style.setProperty('--mouse-y', `${(y / rect.height) * 100}%`);
  };

  const handleMouseLeave = (index) => {
    const card = cardsRef.current[index];
    if (!card) return;
    card.style.transform = `perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
  };

  const handleInquiry = (product) => {
    const waNumber = '917036356681'; // Support Desk
    const text = `Hello Teja Digitals! I am browsing your online Jewellery showcase and would like to inquire about customized pricing, making charges, and availability details for:
*${product.name}* (Price: ${product.price}, Category: ${product.category}).

Thank you!`;
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/${waNumber}?text=${encoded}`, '_blank');
  };

  return (
    <section id="jewellery-catalog" className="py-12 px-6 md:px-12 max-w-7xl mx-auto z-10 relative">
      
      {/* Title */}
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-serif font-extrabold text-amber-950 tracking-wide uppercase mb-4">
          Featured Collection
        </h2>
        <p className="text-amber-900/70 text-sm max-w-xl mx-auto font-sans font-light leading-relaxed">
          Hover to experience the fine refraction highlights. Click "Details" to inspect custom diamond weights and certifications.
        </p>
      </div>

      {/* Grid */}
      <div 
        ref={gridRef}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
      >
        {filteredProducts.map((product, idx) => {
          // Find original index inside jewelleryData to launch modal tab
          const originalIndex = jewelleryData.findIndex(p => p.id === product.id);

          return (
            <div
              key={product.id}
              ref={(el) => (cardsRef.current[idx] = el)}
              onMouseMove={(e) => handleMouseMove(e, idx)}
              onMouseLeave={() => handleMouseLeave(idx)}
              className="relative p-[1px] rounded-3xl overflow-hidden glass-panel bg-white/30 border border-amber-900/10 hover:border-luxury-gold/50 shadow-md hover:shadow-xl transition-all duration-300 ease-out group"
              style={{
                transformStyle: 'preserve-3d',
                backgroundImage: 'radial-gradient(circle 180px at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(230, 195, 92, 0.25), transparent 80%)',
                boxShadow: '0 8px 30px -10px rgba(139, 90, 43, 0.08)'
              }}
            >
              {/* Internal Card Wrapper */}
              <div className="p-6 flex flex-col h-full bg-[#FAF6EE]/70 rounded-[23px] relative z-10">
                
                {/* Header Tag */}
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[9px] font-sans font-bold tracking-[0.2em] text-amber-900/60 uppercase">
                    {product.category}
                  </span>
                  <div className="w-2 h-2 rounded-full bg-luxury-gold shadow-[0_0_8px_rgba(230,195,92,0.6)]" />
                </div>

                {/* Photo frame */}
                <div className="h-48 w-full flex items-center justify-center relative mb-5 overflow-hidden bg-[#fbf9f5] rounded-2xl border border-amber-900/5">
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(139,90,43,0.015)_1px,_transparent_1px),_linear-gradient(90deg,_rgba(139,90,43,0.015)_1px,_transparent_1px)] bg-[size:16px_16px]" />
                  <div className="absolute w-24 h-24 rounded-full bg-luxury-gold/5 blur-xl group-hover:scale-125 transition-transform duration-500" />
                  
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-36 w-auto max-w-[95%] object-contain z-10 transition-transform duration-500 ease-out group-hover:scale-108 filter drop-shadow-[0_8px_20px_rgba(139,90,43,0.15)] rounded-lg"
                    loading="lazy"
                  />
                </div>

                {/* Body Details */}
                <h3 className="font-serif font-extrabold text-base text-amber-950 mb-2 group-hover:text-luxury-gold transition-colors duration-300 uppercase tracking-wide">
                  {product.name}
                </h3>
                <p className="text-amber-900/70 font-sans text-xs font-light line-clamp-2 leading-relaxed mb-6">
                  {product.tagline}
                </p>

                {/* Footer price & actions */}
                <div className="mt-auto pt-2 flex flex-col space-y-4">
                  <div className="flex justify-between items-baseline border-t border-amber-900/5 pt-4">
                    <span className="text-[9px] font-sans text-amber-900/40 tracking-wider">SHOWROOM COST</span>
                    <div className="flex items-center space-x-2">
                      {product.originalPrice && (
                        <span className="text-xs font-mono text-slate-400 line-through">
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
                      className="px-3 py-3 rounded-xl border border-amber-950/15 hover:border-luxury-gold bg-white/40 hover:bg-white/70 text-amber-900 hover:text-black font-sans text-[10px] font-bold tracking-[0.1em] uppercase flex items-center justify-center space-x-1.5 transition-all duration-300 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Details</span>
                    </button>
                    <button
                      onClick={() => handleInquiry(product)}
                      className="px-3 py-3 rounded-xl bg-gradient-to-r from-luxury-gold to-amber-600 hover:shadow-[0_4px_15px_rgba(230,195,92,0.3)] text-white font-sans text-[10px] font-bold tracking-[0.1em] uppercase flex items-center justify-center space-x-1.5 transition-all duration-300 cursor-pointer"
                    >
                      <MessageCircle className="w-3.5 h-3.5 fill-white" />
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
