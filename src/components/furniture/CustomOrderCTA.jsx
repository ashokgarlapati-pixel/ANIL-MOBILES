import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Compass, MessageCircle, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function CustomOrderCTA() {
  const bannerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        bannerRef.current,
        { opacity: 0, scale: 0.96, y: 30 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1.0,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: bannerRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      );
    }, bannerRef);

    return () => ctx.revert();
  }, []);

  const handleEnquiry = () => {
    const waNumber = '917036356681'; // WhatsApp link support
    const text = "Hello Teja Digitals! I want a custom sized/colored furniture piece. Please help me consult with a designer.";
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/${waNumber}?text=${encoded}`, '_blank');
  };

  return (
    <section className="py-12 px-6 md:px-12 max-w-7xl mx-auto z-10 relative">
      <div 
        ref={bannerRef}
        className="p-8 md:p-12 rounded-[32px] glass-panel bg-white/40 border border-amber-900/10 shadow-lg relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6"
      >
        {/* Background glows */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-luxury-gold/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-500/5 rounded-full blur-[100px] pointer-events-none" />

        {/* Text */}
        <div className="flex items-center space-x-4 text-left relative z-10">
          <div className="w-12 h-12 rounded-xl bg-amber-900/5 flex items-center justify-center text-luxury-gold shrink-0">
            <Compass className="w-6 h-6 animate-spin-slow" />
          </div>
          <div>
            <h3 className="font-serif font-extrabold text-lg md:text-xl text-amber-950">
              Want a custom size or colour?
            </h3>
            <p className="text-amber-900/70 font-sans text-xs md:text-sm font-light mt-1">
              We design and construct bespoke variations to fit your exact floor spacing specifications.
            </p>
          </div>
        </div>

        {/* Button */}
        <button
          onClick={handleEnquiry}
          className="px-6 py-4.5 rounded-2xl bg-gradient-to-r from-luxury-gold to-amber-600 hover:shadow-[0_4px_15px_rgba(230,195,92,0.3)] text-white font-sans text-xs font-bold tracking-[0.2em] uppercase flex items-center justify-center space-x-2 transition-all duration-300 shrink-0 transform hover:-translate-y-0.5 cursor-pointer"
        >
          <MessageCircle className="w-4 h-4 fill-white/10" />
          <span>Enquire Now</span>
          <ArrowRight className="w-4 h-4" />
        </button>

      </div>
    </section>
  );
}
