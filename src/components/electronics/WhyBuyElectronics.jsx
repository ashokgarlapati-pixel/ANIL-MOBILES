import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BadgeCheck, Wrench, RefreshCw, BadgePercent } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: BadgeCheck,
    title: "Authorised Dealer",
    description: "All products are 100% genuine, sealed in box with official brand warranty cards and documentation.",
    color: "from-luxury-purple to-indigo-500",
    glow: "rgba(112, 0, 255, 0.15)"
  },
  {
    icon: Wrench,
    title: "Installation Support",
    description: "Get quick brand-certified installation and product demo support right at your home for hassle-free setup.",
    color: "from-luxury-blue to-cyan-500",
    glow: "rgba(0, 240, 255, 0.15)"
  },
  {
    icon: RefreshCw,
    title: "Exchange Offers",
    description: "Upgrade seamlessly. Bring in your older appliances and get the best valuation adjustments on new purchases.",
    color: "from-emerald-500 to-teal-400",
    glow: "rgba(16, 185, 129, 0.15)"
  },
  {
    icon: BadgePercent,
    title: "Price Match",
    description: "We offer the most competitive rates in Kuchipudi and matching pricing structures on all premium electronics.",
    color: "from-luxury-gold to-yellow-500",
    glow: "rgba(230, 195, 92, 0.15)"
  }
];

export default function WhyBuyElectronics() {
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
          stagger: 0.12,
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
      className="py-16 px-6 md:px-12 max-w-7xl mx-auto z-10 relative"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-luxury-purple/5 rounded-full blur-[160px] pointer-events-none" />

      {/* Header */}
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-display font-extrabold text-white tracking-widest uppercase mb-4">
          Anil Premium Services
        </h2>
        <p className="text-slate-400 text-sm max-w-xl mx-auto font-sans font-light">
          Enjoy secure purchasing, flexible financing, and certified brand setup for total peace of mind.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((feature, idx) => {
          const Icon = feature.icon;
          return (
            <div
              key={idx}
              ref={(el) => (cardsRef.current[idx] = el)}
              className="p-[1px] rounded-3xl bg-white/5 border border-white/5 hover:border-white/15 glass-panel bg-black/20 shadow-xl transition-all duration-300 relative group overflow-hidden"
              style={{
                boxShadow: `0 10px 30px -15px ${feature.glow}`
              }}
            >
              {/* Internal layout */}
              <div className="p-8 flex flex-col h-full relative z-10">
                
                {/* Glow highlight */}
                <div className={`absolute -right-16 -top-16 w-32 h-32 rounded-full bg-gradient-to-tr ${feature.color} opacity-0 group-hover:opacity-10 blur-xl transition-all duration-500`} />

                {/* Icon badge */}
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${feature.color} flex items-center justify-center text-white mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-5 h-5 animate-pulse" />
                </div>

                <h3 className="font-display font-extrabold text-lg text-white tracking-wide mb-4">
                  {feature.title}
                </h3>
                
                <p className="text-slate-400 font-sans text-xs font-light leading-relaxed">
                  {feature.description}
                </p>

              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
