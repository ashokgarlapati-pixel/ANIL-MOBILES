import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShieldCheck, Sparkles, Zap, HeartHandshake, Crown } from 'lucide-react';

// Register GSAP ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    title: 'Genuine Products',
    description: '100% authentic devices, electronics, and apparel sourced directly from authorized global manufacturers.',
    icon: ShieldCheck,
    color: 'from-cyan-400 to-blue-500',
    glowClass: 'border-glow-blue',
    iconColor: 'text-luxury-blue',
  },
  {
    title: 'Best Prices',
    description: 'Unbeatable value and flexible financing options to ensure luxury remains accessible and rewarding.',
    icon: Sparkles,
    color: 'from-amber-400 to-yellow-600',
    glowClass: 'border-glow-gold',
    iconColor: 'text-luxury-gold',
  },
  {
    title: 'Latest Collections',
    description: 'Be the first to own the future. Instant access to newly released flagships, designs, and smart tech.',
    icon: Zap,
    color: 'from-pink-500 to-purple-600',
    glowClass: 'border-glow-purple',
    iconColor: 'text-luxury-purple',
  },
  {
    title: 'Trusted Service',
    description: 'Dedicated 24/7 client care, expert guidance, and seamless post-purchase lifetime support.',
    icon: HeartHandshake,
    color: 'from-emerald-400 to-teal-500',
    glowClass: 'border-glow-blue',
    iconColor: 'text-emerald-400',
  },
  {
    title: 'Quality Assurance',
    description: 'Every single product undergoes multi-point premium inspections and carries comprehensive warranties.',
    icon: Crown,
    color: 'from-yellow-400 to-orange-500',
    glowClass: 'border-glow-gold',
    iconColor: 'text-luxury-gold',
  },
];

export default function WhyChooseUs() {
  const containerRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title and Subtitle scroll animations
      gsap.fromTo(
        '.why-header',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          scrollTrigger: {
            trigger: '.why-header',
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );

      // Staggered cards reveal
      gsap.fromTo(
        cardsRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1.0,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="why-us"
      ref={containerRef}
      className="relative w-full py-24 md:py-32 px-6 md:px-12 bg-transparent z-10 overflow-hidden"
    >
      {/* Dynamic ambient background glows */}
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-luxury-purple/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-0 w-80 h-80 bg-luxury-blue/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Section Header */}
      <div className="why-header max-w-3xl mx-auto text-center mb-16 md:mb-24">
        <div className="inline-block mb-3 px-4 py-1 rounded-full bg-luxury-gold/10 border border-luxury-gold/20 text-[10px] tracking-[0.25em] text-luxury-gold uppercase font-semibold">
          THE TEJA ADVANTAGE
        </div>
        <h2 className="font-display font-bold text-3xl md:text-5xl text-white mb-6 tracking-wide uppercase">
          Why Choose <span className="text-gradient-gold">Teja Digitals</span>
        </h2>
        <p className="text-slate-300 text-sm md:text-base tracking-wide max-w-2xl mx-auto font-light leading-relaxed">
          We combine cutting-edge tech, luxury styling, and unmatched reliability to curate a shopping experience worthy of our elite clientele.
        </p>
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 justify-center">
        {features.map((feature, idx) => {
          const Icon = feature.icon;
          return (
            <div
              key={idx}
              ref={(el) => (cardsRef.current[idx] = el)}
              className={`why-card glass-panel rounded-2xl p-8 hover:-translate-y-2 flex flex-col items-start text-left border border-white/5 ${feature.glowClass} ${
                idx === 3 || idx === 4 ? 'lg:col-span-1 lg:max-w-[420px] lg:mx-auto' : ''
              }`}
              style={{
                gridColumn: idx === 3 ? 'lg:span 1' : idx === 4 ? 'lg:span 1' : '',
              }}
            >
              {/* Animated Floating Icon Container */}
              <div className="mb-6 p-4 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center relative group overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-tr ${feature.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />
                <Icon className={`w-8 h-8 ${feature.iconColor} relative z-10 animate-float-medium`} />
              </div>

              {/* Title & Description */}
              <h3 className="font-display font-bold text-lg md:text-xl text-white mb-3 tracking-wide uppercase">
                {feature.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed font-light tracking-wide">
                {feature.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
