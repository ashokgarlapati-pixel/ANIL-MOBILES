import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShieldCheck, Tag, CreditCard, Award } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const benefits = [
  {
    icon: ShieldCheck,
    title: "Genuine Products",
    description: "100% authentic, sealed devices sourced directly from official brand distribution networks, complete with full manufacturer warranty.",
    color: "from-luxury-blue to-cyan-500",
    glow: "rgba(0, 240, 255, 0.15)"
  },
  {
    icon: Tag,
    title: "Best Showroom Rates",
    description: "Highly competitive pricing on the latest models, matched with exclusive in-store discount events and launch bundles.",
    color: "from-luxury-purple to-pink-500",
    glow: "rgba(112, 0, 255, 0.15)"
  },
  {
    icon: CreditCard,
    title: "Flexible EMI Options",
    description: "Zero-Downpayment programs, zero-cost EMI tenures, and instant credit card discount tie-ups for a seamless purchase experience.",
    color: "from-luxury-gold to-yellow-500",
    glow: "rgba(230, 195, 92, 0.15)"
  },
  {
    icon: Award,
    title: "Expert Assistance",
    description: "Personalized comparison guides, system setup help, and data transfer services provided by our specialized showroom staff.",
    color: "from-emerald-500 to-teal-400",
    glow: "rgba(16, 185, 129, 0.15)"
  }
];

export default function WhyBuyMobiles() {
  const containerRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardsRef.current.filter(Boolean),
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.15,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef}
      className="py-20 px-6 md:px-12 max-w-7xl mx-auto z-10 relative"
    >
      {/* Background visual element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-luxury-blue/5 rounded-full blur-[160px] pointer-events-none" />

      {/* Header */}
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-display font-extrabold text-white tracking-widest uppercase mb-4">
          Why Choose Teja Digitals
        </h2>
        <p className="text-slate-400 text-sm max-w-xl mx-auto font-sans font-light">
          Enjoy a premium purchasing experience with complete peace of mind, expert care, and payment flexibility.
        </p>
      </div>

      {/* 4 Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {benefits.map((benefit, idx) => {
          const Icon = benefit.icon;
          return (
            <div
              key={idx}
              ref={(el) => (cardsRef.current[idx] = el)}
              className="p-[1px] rounded-3xl bg-white/5 border border-white/5 hover:border-white/15 glass-panel bg-black/20 shadow-xl transition-all duration-300 relative group overflow-hidden"
              style={{
                boxShadow: `0 10px 30px -15px ${benefit.glow}`
              }}
            >
              {/* Internal layout */}
              <div className="p-8 flex flex-col h-full relative z-10">
                
                {/* Glowing Background gradient hover trigger */}
                <div className={`absolute -right-16 -top-16 w-32 h-32 rounded-full bg-gradient-to-tr ${benefit.color} opacity-0 group-hover:opacity-10 blur-xl transition-all duration-500`} />

                {/* Animated Icon badge */}
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${benefit.color} flex items-center justify-center text-white mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-6 h-6 animate-pulse" />
                </div>

                <h3 className="font-display font-extrabold text-lg text-white tracking-wide mb-4">
                  {benefit.title}
                </h3>
                
                <p className="text-slate-400 font-sans text-xs font-light leading-relaxed">
                  {benefit.description}
                </p>

              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
