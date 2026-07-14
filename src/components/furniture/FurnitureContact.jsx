import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Phone, MessageCircle, ArrowRight, Home } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function FurnitureContact() {
  const panelRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        panelRef.current,
        { opacity: 0, scale: 0.96, y: 40 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1.0,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: panelRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      );
    }, panelRef);

    return () => ctx.revert();
  }, []);

  const handleCall = () => {
    window.open('tel:+919505028143', '_self');
  };

  const handleWhatsApp = () => {
    const waNumber = '919505028143';
    const text = "Hello Anil Mobiles! I want to visit your furniture showroom. Please guide me with store timings and catalogue samples.";
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/${waNumber}?text=${encoded}`, '_blank');
  };

  return (
    <section id="furniture-contact-section" className="py-20 px-6 md:px-12 max-w-7xl mx-auto z-10 relative">
      <div 
        ref={panelRef}
        className="p-8 md:p-16 rounded-[36px] glass-panel bg-white/40 border border-amber-900/10 shadow-2xl relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-12"
      >
        {/* Glowing visual graphics */}
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-luxury-gold/5 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-amber-500/5 rounded-full blur-[140px] pointer-events-none" />
        
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(139,90,43,0.003)_1px,_transparent_1px),_linear-gradient(90deg,_rgba(139,90,43,0.003)_1px,_transparent_1px)] bg-[size:28px_28px] pointer-events-none" />

        {/* Content */}
        <div className="flex-1 text-left relative z-10">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-900/5 border border-amber-900/10 mb-6 shadow-sm">
            <Home className="w-3.5 h-3.5 text-luxury-gold" />
            <span className="text-[10px] font-sans tracking-[0.25em] text-amber-950 uppercase font-semibold">SHOWROOM VISIT</span>
          </div>

          <h2 className="text-3xl md:text-4xl font-serif font-extrabold text-amber-950 leading-tight uppercase tracking-wider mb-4">
            Visit Our Showroom <br />
            or WhatsApp Us
          </h2>
          
          <p className="text-amber-900/70 font-sans text-sm font-light max-w-lg leading-relaxed mb-6">
            Step into our premium Kuchipudi store to experience wood finishes, examine texture catalogs, and consult with our interior design experts. Feel free to call or WhatsApp us for instant directions and enquiries.
          </p>

          <div className="flex items-center space-x-2 text-amber-900/80 font-sans text-xs">
            <MapPin className="w-4 h-4 text-luxury-gold" />
            <span className="tracking-wide">Anil Mobiles, OPP SBI BANK, Vuyyuru, Krishna District, AP 521165 - 521136</span>
          </div>
        </div>

        {/* Triggers */}
        <div className="w-full lg:w-auto flex flex-col sm:flex-row lg:flex-col gap-4 relative z-10 min-w-[280px]">
          {/* WhatsApp Button */}
          <button
            onClick={handleWhatsApp}
            className="w-full px-8 py-4.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:shadow-[0_4px_15px_rgba(16,185,129,0.3)] text-white font-sans text-xs font-bold tracking-[0.2em] uppercase flex items-center justify-center space-x-3 transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
          >
            <MessageCircle className="w-5 h-5 fill-white/10" />
            <span>Chat on WhatsApp</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          {/* Call Showroom Button */}
          <button
            onClick={handleCall}
            className="w-full px-8 py-4.5 rounded-2xl border border-amber-950/15 hover:border-luxury-gold bg-white/40 hover:bg-white/70 hover:shadow-[0_4px_15px_rgba(230,195,92,0.1)] text-amber-900 hover:text-black font-sans text-xs font-bold tracking-[0.2em] uppercase flex items-center justify-center space-x-3 transition-all duration-300 transform hover:-translate-y-0.5"
          >
            <Phone className="w-5 h-5 text-luxury-gold animate-pulse" />
            <span>Call Showroom Desk</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
