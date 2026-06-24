import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Phone, MessageCircle, ArrowRight, Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function FashionContact() {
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
    window.open('tel:+919618229777', '_self'); // Call number: 9618229777
  };

  const handleWhatsApp = () => {
    const waNumber = '917036356681'; // WhatsApp number: 7036356681
    const text = "Hello Teja Digitals! I want to consult with a fashion coordinator regarding customization and stock availability.";
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/${waNumber}?text=${encoded}`, '_blank');
  };

  return (
    <section id="fashion-contact" className="py-20 px-6 md:px-12 max-w-7xl mx-auto z-10 relative">
      <div 
        ref={panelRef}
        className="p-8 md:p-16 rounded-[36px] glass-panel bg-gradient-to-tr from-black/60 to-white/[0.01] border border-white/5 shadow-2xl relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-12"
      >
        {/* Glow vector highlights */}
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-rose-500/5 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-600/5 rounded-full blur-[140px] pointer-events-none" />
        
        {/* Tech dots grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.003)_1px,_transparent_1px),_linear-gradient(90deg,_rgba(255,255,255,0.003)_1px,_transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

        {/* Content */}
        <div className="flex-1 text-left relative z-10">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 mb-6 shadow-[0_0_15px_rgba(244,63,94,0.1)]">
            <Sparkles className="w-3.5 h-3.5 text-rose-300 animate-bounce" />
            <span className="text-[10px] font-sans tracking-[0.25em] text-rose-300 uppercase">STYLING DESK</span>
          </div>

          <h2 className="text-3xl md:text-4xl font-display font-extrabold text-white leading-tight uppercase tracking-wider mb-4">
            Consult Our <br />
            Fashion Coordinator
          </h2>
          
          <p className="text-slate-400 font-sans text-sm font-light max-w-lg leading-relaxed mb-6">
            Need customized measurements, matching color schemes, or want to reserve heavy bridal sarees and sherwanis for trials? Reach out to our showroom stylists for professional wardrobe consultation and custom booking services.
          </p>

          <div className="flex items-center space-x-2 text-slate-500 font-sans text-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="tracking-wide">Support Desk Active 9:00 AM — 9:00 PM IST</span>
          </div>
        </div>

        {/* Actions */}
        <div className="w-full lg:w-auto flex flex-col sm:flex-row lg:flex-col gap-4 relative z-10 min-w-[280px]">
          {/* WhatsApp Button */}
          <button
            onClick={handleWhatsApp}
            className="w-full px-8 py-4.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:shadow-[0_0_25px_rgba(16,185,129,0.35)] text-white font-sans text-xs font-bold tracking-[0.2em] uppercase flex items-center justify-center space-x-3 transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
          >
            <MessageCircle className="w-5 h-5 fill-white/10" />
            <span>Consult on WhatsApp</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          {/* Call Showroom Button */}
          <button
            onClick={handleCall}
            className="w-full px-8 py-4.5 rounded-2xl border border-white/10 hover:border-rose-500 bg-white/2 hover:bg-rose-500/5 hover:shadow-[0_0_20px_rgba(244,63,94,0.15)] text-slate-300 hover:text-white font-sans text-xs font-bold tracking-[0.2em] uppercase flex items-center justify-center space-x-3 transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
          >
            <Phone className="w-5 h-5 text-rose-300 animate-pulse" />
            <span>Call Showroom Direct</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
