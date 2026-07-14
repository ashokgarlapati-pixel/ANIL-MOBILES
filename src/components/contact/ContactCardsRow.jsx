import React, { useEffect, useRef } from 'react';
import { Phone, MessageCircle, MapPin, ExternalLink } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const Instagram = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

gsap.registerPlugin(ScrollTrigger);

const contactDetails = [
  {
    type: 'phone',
    icon: Phone,
    title: 'Call Showroom',
    value: '+91 96182 29777',
    tagline: 'Direct audio consultations',
    btnLabel: 'Tap to Call',
    action: () => {
      window.open('tel:+919505028143', '_self');
    },
    color: 'from-sky-500 to-indigo-500',
    glow: 'rgba(14, 165, 233, 0.15)'
  },
  {
    type: 'whatsapp',
    icon: MessageCircle,
    title: 'WhatsApp Chat',
    value: '+91 70363 56681',
    tagline: 'Order bookings & queries',
    btnLabel: 'Chat on WhatsApp',
    action: () => {
      const waNumber = '919505028143';
      const text = "Hello Anil Mobiles! I want to consult regarding product availability and custom specifications.";
      const encoded = encodeURIComponent(text);
      window.open(`https://wa.me/${waNumber}?text=${encoded}`, '_blank');
    },
    color: 'from-emerald-500 to-teal-500',
    glow: 'rgba(16, 185, 129, 0.15)'
  },
  {
    type: 'instagram',
    icon: Instagram,
    title: 'Official Instagram',
    value: '@anil_mobiles_and_electronics',
    tagline: 'Follow our premium collections',
    btnLabel: 'Follow Us',
    action: () => {
      window.open('https://www.instagram.com/anil_mobiles_and_electronics/', '_blank');
    },
    color: 'from-purple-500 to-pink-500',
    glow: 'rgba(168, 85, 247, 0.15)'
  },
  {
    type: 'location',
    icon: MapPin,
    title: 'Visit Showroom',
    value: 'beside Reliance Mart',
    tagline: 'Katuru Rd, Vuyyuru 521165',
    btnLabel: 'Get Directions',
    action: () => {
      window.open('https://maps.app.goo.gl/neL4m92qRX3c91cj7', '_blank');
    },
    color: 'from-indigo-500 to-purple-500',
    glow: 'rgba(99, 102, 241, 0.15)'
  }
];

export default function ContactCardsRow() {
  const rowRef = useRef(null);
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
            trigger: rowRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      );
    }, rowRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="contact-cards-section" 
      ref={rowRef}
      className="py-12 px-6 md:px-12 max-w-7xl mx-auto z-10 relative"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {contactDetails.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              ref={(el) => (cardsRef.current[idx] = el)}
              className="p-[1px] rounded-3xl overflow-hidden glass-panel bg-white/[0.01] border border-white/5 shadow-2xl transition-all duration-300 hover:border-sky-500/30 hover:shadow-[0_15px_30px_-10px_rgba(14,165,233,0.2)] group cursor-default"
              style={{
                boxShadow: `0 10px 30px -15px ${item.glow}`
              }}
            >
              {/* Inner Card Content */}
              <div className="p-8 flex flex-col h-full bg-black/60 rounded-[23px] relative z-10">
                
                {/* Icon wrapper */}
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${item.color} flex items-center justify-center text-white mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-5 h-5" />
                </div>

                {/* Body info */}
                <h3 className="font-display font-extrabold text-base text-white mb-2 uppercase tracking-wider">
                  {item.title}
                </h3>
                <p className="text-slate-400 font-sans text-xs font-light mb-4">
                  {item.tagline}
                </p>

                <div className="text-lg font-display font-extrabold text-white tracking-wide mb-8">
                  {item.value}
                </div>

                {/* Action Trigger Button */}
                <button
                  onClick={item.action}
                  className="mt-auto w-full py-3.5 rounded-xl bg-white/2 hover:bg-sky-500/10 border border-white/10 hover:border-sky-500/50 text-slate-300 hover:text-white font-sans text-[10px] font-bold tracking-[0.2em] uppercase flex items-center justify-center space-x-2 transition-all duration-300 cursor-pointer"
                >
                  <span>{item.btnLabel}</span>
                  <ExternalLink className="w-3 h-3" />
                </button>

              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
