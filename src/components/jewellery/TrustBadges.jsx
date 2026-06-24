import React from 'react';
import { Award, RotateCcw, Percent, CheckCircle } from 'lucide-react';

const badges = [
  {
    icon: <Award className="w-8 h-8 text-luxury-gold" />,
    title: "BIS Hallmarked 916",
    desc: "100% Gov certified purity gold ornaments."
  },
  {
    icon: <CheckCircle className="w-8 h-8 text-luxury-gold" />,
    title: "GIA & IGI Certified",
    desc: "Every diamond comes with blockchain-backed certification."
  },
  {
    icon: <RotateCcw className="w-8 h-8 text-luxury-gold" />,
    title: "Lifetime Exchange",
    desc: "Lifetime buyback guarantee on gold and diamonds."
  },
  {
    icon: <Percent className="w-8 h-8 text-luxury-gold" />,
    title: "0% Making Charges",
    desc: "Zero making charge promotions on pre-selected items."
  }
];

export default function TrustBadges() {
  return (
    <section className="py-16 px-6 md:px-12 bg-white/30 border-y border-amber-900/10 relative z-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {badges.map((badge, idx) => (
          <div 
            key={idx} 
            className="flex flex-col items-center text-center p-6 bg-white/40 border border-amber-900/5 rounded-2xl backdrop-blur-md shadow-md hover:border-luxury-gold/30 transition-all duration-300 group"
          >
            <div className="mb-4 transform group-hover:scale-110 transition-transform duration-300">
              {badge.icon}
            </div>
            <h3 className="font-serif font-extrabold text-sm text-amber-950 uppercase tracking-wider mb-2">
              {badge.title}
            </h3>
            <p className="text-amber-900/70 text-xs font-sans font-light leading-relaxed">
              {badge.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
