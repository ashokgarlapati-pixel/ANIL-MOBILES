import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TrendingUp, Crown, ShieldCheck, Scissors } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: TrendingUp,
    title: "Latest Trends",
    description: "Curated collections capturing contemporary Indian & Western runway aesthetics directly in showroom.",
    color: "from-rose-500 to-pink-500",
    glow: "rgba(244, 63, 94, 0.15)"
  },
  {
    icon: Crown,
    title: "Premium Brands",
    description: "Authentic heavy-stitch designer materials, handlooms, and branded boutique items.",
    color: "from-amber-400 to-rose-500",
    glow: "rgba(245, 158, 11, 0.15)"
  },
  {
    icon: ShieldCheck,
    title: "Easy Customizations",
    description: "In-house tailoring assistance for precise fitting, adjustability, and custom designs.",
    color: "from-purple-600 to-indigo-600",
    glow: "rgba(124, 58, 237, 0.15)"
  },
  {
    icon: Scissors,
    title: "Exclusive Designs",
    description: "Limited-edition patterns and bespoke fabrics that ensure you stand out at every celebration.",
    color: "from-rose-400 to-purple-500",
    glow: "rgba(251, 113, 133, 0.15)"
  }
];

export default function StyleFeatures() {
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
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-rose-500/5 rounded-full blur-[160px] pointer-events-none" />

      {/* Header */}
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-display font-extrabold text-white tracking-widest uppercase mb-4">
          The Teja Style Standard
        </h2>
        <p className="text-slate-400 text-sm max-w-xl mx-auto font-sans font-light">
          Enjoy premium fabrics, precise in-house tailoring services, and personalized designer consultations.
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
              className="p-[1px] rounded-3xl bg-white/5 border border-white/5 hover:border-rose-500/20 glass-panel bg-black/20 shadow-xl transition-all duration-300 relative group overflow-hidden"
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
