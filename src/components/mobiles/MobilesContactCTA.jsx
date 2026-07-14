import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Phone, MessageCircle, ArrowRight, MapPin } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function MobilesContactCTA() {
  const cardRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, scale: 0.95, y: 40 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1.0,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cardRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      );
    }, cardRef);

    return () => ctx.revert();
  }, []);

  const handleCall = () => {
    window.open('tel:+919505028143', '_self');
  };

  const handleWhatsApp = () => {
    const waNumber = '919505028143';
    const text = "Hello Anil Mobiles! I am interested in inquiring about mobile deals from your smartphone showroom.";
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/${waNumber}?text=${encoded}`, '_blank');
  };

  return (
    <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto z-10 relative">
      <div 
        ref={cardRef}
        className="p-8 md:p-16 rounded-[36px] glass-panel bg-gradient-to-tr from-black/60 to-white/[0.02] border border-white/5 shadow-2xl relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-12"
      >
        {/* Glowing floating graphics */}
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-luxury-blue/5 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-luxury-purple/5 rounded-full blur-[140px] pointer-events-none" />
        
        {/* Subtle grid pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.005)_1px,_transparent_1px),_linear-gradient(90deg,_rgba(255,255,255,0.005)_1px,_transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

        {/* Left Panel: Content */}
        <div className="flex-1 text-left relative z-10">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-luxury-blue/10 border border-luxury-blue/20 mb-6 shadow-[0_0_15px_rgba(0,240,255,0.1)]">
            <span className="w-2 h-2 rounded-full bg-luxury-blue animate-ping" />
            <span className="text-[10px] font-sans tracking-[0.25em] text-luxury-blue uppercase">ORDER DESK</span>
          </div>

          <h2 className="text-3xl md:text-4xl font-display font-extrabold text-white leading-tight uppercase tracking-wider mb-4">
            Ready to Upgrade <br />
            Your Device?
          </h2>
          
          <p className="text-slate-400 font-sans text-sm font-light max-w-lg leading-relaxed mb-6">
            Get personalized assistance to complete your purchase. Contact our team directly via WhatsApp to initiate delivery, check stock availability, or ask for custom EMI configurations.
          </p>

          <div className="flex items-center space-x-2 text-slate-500 font-sans text-xs">
            <MapPin className="w-4 h-4 text-luxury-gold" />
            <span className="tracking-wide">Anil Mobiles, OPP SBI BANK, Vuyyuru, Krishna District, AP 521165</span>
          </div>
        </div>

        {/* Right Panel: Actions */}
        <div className="w-full lg:w-auto flex flex-col sm:flex-row lg:flex-col gap-4 relative z-10 min-w-[280px]">
          {/* WhatsApp Button */}
          <button
            onClick={handleWhatsApp}
            className="w-full px-8 py-4.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:shadow-[0_0_25px_rgba(16,185,129,0.35)] text-white font-sans text-xs font-bold tracking-[0.2em] uppercase flex items-center justify-center space-x-3 transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
          >
            <MessageCircle className="w-5 h-5 fill-white/10" />
            <span>WhatsApp Order</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          {/* Call Showroom Button */}
          <button
            onClick={handleCall}
            className="w-full px-8 py-4.5 rounded-2xl border border-white/10 hover:border-luxury-blue bg-white/2 hover:bg-luxury-blue/5 hover:shadow-[0_0_20px_rgba(0,240,255,0.15)] text-slate-300 hover:text-white font-sans text-xs font-bold tracking-[0.2em] uppercase flex items-center justify-center space-x-3 transition-all duration-300 transform hover:-translate-y-0.5"
          >
            <Phone className="w-5 h-5 text-luxury-blue animate-pulse" />
            <span>Call Showroom</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
