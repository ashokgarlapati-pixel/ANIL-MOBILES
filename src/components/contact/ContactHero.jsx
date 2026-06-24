import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ArrowDown, MailOpen } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ContactHero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-hero-reveal',
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.0, stagger: 0.15, ease: 'power3.out' }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleScrollDown = () => {
    const section = document.getElementById('contact-cards-section');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      ref={heroRef}
      className="relative w-full h-[60vh] flex flex-col justify-center items-center text-center px-6 z-10 pt-24"
    >
      {/* Decorative ambient navy blue background flare */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-sky-500/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Mini Tag */}
      <div className="contact-hero-reveal inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/20 mb-6">
        <MailOpen className="w-3.5 h-3.5 text-sky-300 animate-pulse" />
        <span className="text-[10px] font-sans font-extrabold tracking-[0.25em] text-sky-300 uppercase">
          Lounge Consultation Desk
        </span>
      </div>

      {/* Title */}
      <h1 className="contact-hero-reveal font-display font-extrabold text-4xl md:text-6xl tracking-wide uppercase text-white mb-6">
        We're Here to <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-cyan-200 to-indigo-400">
          Help You
        </span>
      </h1>

      {/* Subtext */}
      <p className="contact-hero-reveal text-slate-300 text-sm md:text-base font-sans font-light max-w-xl leading-relaxed mb-10">
        Visit our flagship showroom, speak directly with sales, or start a WhatsApp chat. We response fast to all enquiries.
      </p>

      {/* Action scroll trigger */}
      <motion.button
        whileHover={{ y: 3 }}
        onClick={handleScrollDown}
        className="contact-hero-reveal p-3.5 rounded-full border border-white/10 bg-white/2 text-slate-300 hover:text-white hover:border-sky-500/50 hover:bg-sky-500/5 transition-all duration-300 cursor-pointer"
        aria-label="Scroll down to contact info"
      >
        <ArrowDown className="w-4 h-4" />
      </motion.button>

    </section>
  );
}
