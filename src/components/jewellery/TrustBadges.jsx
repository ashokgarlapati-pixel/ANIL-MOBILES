import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, ShieldCheck, RotateCcw, Percent } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const badges = [
  {
    icon: Award,
    title: "BIS Hallmarked 916",
    description: "100% Gov certified purity gold ornaments, ensuring absolute authenticity for every purchase.",
    color: "from-amber-600 to-yellow-500",
    glow: "rgba(230, 195, 92, 0.15)"
  },
  {
    icon: ShieldCheck,
    title: "GIA & IGI Certified",
    description: "Every diamond and precious gem comes with global blockchain-backed and verifiable grading certifications.",
    color: "from-yellow-500 to-amber-500",
    glow: "rgba(245, 158, 11, 0.15)"
  },
  {
    icon: RotateCcw,
    title: "Lifetime Exchange",
    description: "Lifetime buyback and exchange guarantee on all gold and diamond collections with zero hassle.",
    color: "from-amber-700 to-yellow-600",
    glow: "rgba(180, 83, 9, 0.15)"
  },
  {
    icon: Percent,
    title: "0% Making Charges",
    description: "Exclusive zero making charge promotions on pre-selected items, maximizing your investment value.",
    color: "from-yellow-600 to-amber-600",
    glow: "rgba(217, 119, 6, 0.15)"
  }
];

export default function TrustBadges() {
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
      className="py-20 px-6 md:px-12 max-w-7xl mx-auto z-10 relative overflow-hidden"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-luxury-gold/5 rounded-full blur-[160px] pointer-events-none" />

      {/* Header */}
      <div className="text-center mb-16">
        <div className="inline-block mb-3 px-4 py-1 rounded-full bg-luxury-gold/10 border border-luxury-gold/20 text-[10px] tracking-[0.25em] text-luxury-gold uppercase font-semibold">
          The Anil Assurance
        </div>
        <h2 className="text-3xl md:text-4xl font-serif font-extrabold text-amber-950 dark:text-white tracking-wide uppercase mb-4">
          Uncompromised Trust
        </h2>
        <p className="text-amber-900/70 dark:text-slate-400 text-sm max-w-xl mx-auto font-sans font-light leading-relaxed">
          We combine government-certified purity guidelines with premier post-purchase service protocols.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {badges.map((badge, idx) => {
          const Icon = badge.icon;
          return (
            <div
              key={idx}
              ref={(el) => (cardsRef.current[idx] = el)}
              className="p-[1px] rounded-3xl bg-white/40 dark:bg-white/5 border border-amber-900/10 dark:border-white/5 hover:border-luxury-gold/50 glass-panel shadow-md hover:shadow-xl transition-all duration-300 relative group overflow-hidden"
              style={{
                boxShadow: `0 10px 30px -15px ${badge.glow}`
              }}
            >
              {/* Internal layout */}
              <div className="p-8 flex flex-col h-full relative z-10">
                
                {/* Glow flare */}
                <div className={`absolute -right-16 -top-16 w-32 h-32 rounded-full bg-gradient-to-tr ${badge.color} opacity-0 group-hover:opacity-15 blur-xl transition-all duration-500`} />

                {/* Icon badge */}
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${badge.color} flex items-center justify-center text-white mb-6 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-5 h-5 animate-pulse" />
                </div>

                <h3 className="font-serif font-extrabold text-lg text-amber-950 dark:text-white tracking-wide mb-4 uppercase">
                  {badge.title}
                </h3>
                
                <p className="text-amber-900/60 dark:text-slate-400 font-sans text-xs font-light leading-relaxed">
                  {badge.description}
                </p>

              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
