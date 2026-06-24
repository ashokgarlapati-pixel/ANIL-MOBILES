import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TreePine, Truck, Compass, ShieldCheck } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const benefits = [
  {
    icon: TreePine,
    title: "Solid Wood Build",
    description: "Premium Sheesham, Teak, and Acacia hardwood frames constructed for lifetime durability and natural grain beauty.",
    color: "from-amber-700 to-amber-500",
    glow: "rgba(139, 90, 43, 0.15)"
  },
  {
    icon: Truck,
    title: "Free Delivery & Demo",
    description: "Zero delivery fees within Kuchipudi and immediate free showroom installation and assembly assistance at your home.",
    color: "from-luxury-gold to-yellow-500",
    glow: "rgba(230, 195, 92, 0.15)"
  },
  {
    icon: Compass,
    title: "100% Custom Orders",
    description: "Customise sizes, select fabrics, or specify wood polish choices to match your interior blueprint precisely.",
    color: "from-amber-600 to-yellow-600",
    glow: "rgba(180, 83, 9, 0.15)"
  },
  {
    icon: ShieldCheck,
    title: "2-Year Warranty",
    description: "Full warranty support covering joint splits, hardware alignments, and wood integrity for complete peace of mind.",
    color: "from-emerald-600 to-teal-500",
    glow: "rgba(16, 185, 129, 0.15)"
  }
];

export default function WhyChooseFurniture() {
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
          stagger: 0.1,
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
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-luxury-gold/5 rounded-full blur-[160px] pointer-events-none" />

      {/* Header */}
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-serif font-extrabold text-amber-950 tracking-wide uppercase mb-4">
          Uncompromised Quality
        </h2>
        <p className="text-amber-900/70 text-sm max-w-xl mx-auto font-sans font-light">
          We bring you hand-picked furniture constructed by elite craftsmen using time-tested materials.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {benefits.map((benefit, idx) => {
          const Icon = benefit.icon;
          return (
            <div
              key={idx}
              ref={(el) => (cardsRef.current[idx] = el)}
              className="p-[1px] rounded-3xl bg-white/40 border border-amber-900/10 hover:border-luxury-gold/50 glass-panel bg-black/20 shadow-md hover:shadow-xl transition-all duration-300 relative group overflow-hidden"
              style={{
                boxShadow: `0 10px 30px -15px ${benefit.glow}`
              }}
            >
              {/* Internal layout */}
              <div className="p-8 flex flex-col h-full relative z-10">
                
                {/* Glow flare */}
                <div className={`absolute -right-16 -top-16 w-32 h-32 rounded-full bg-gradient-to-tr ${benefit.color} opacity-0 group-hover:opacity-10 blur-xl transition-all duration-500`} />

                {/* Icon badge */}
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${benefit.color} flex items-center justify-center text-white mb-6 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-5 h-5 animate-pulse" />
                </div>

                <h3 className="font-serif font-extrabold text-lg text-amber-950 tracking-wide mb-4">
                  {benefit.title}
                </h3>
                
                <p className="text-amber-900/60 font-sans text-xs font-light leading-relaxed">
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
