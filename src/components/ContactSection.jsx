import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Phone, MessageCircle, MapPin, Clock, ArrowUp } from 'lucide-react';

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

export default function ContactSection() {
  const sectionRef = useRef(null);
  const cardRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate card entrance
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, scale: 0.95, y: 40 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleWhatsApp = () => {
    const phoneNumber = '917036356681'; // User's real WhatsApp number
    const message = 'Hello Teja Digitals, I would like to inquire about your premium products and showroom collections!';
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
  };

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative w-full py-24 md:py-32 px-6 md:px-12 bg-transparent z-10 overflow-hidden"
    >
      {/* Decorative golden ambient spot */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-luxury-gold/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Title */}
      <div className="max-w-3xl mx-auto text-center mb-16">
        <div className="inline-block mb-3 px-4 py-1 rounded-full bg-luxury-blue/10 border border-luxury-blue/20 text-[10px] tracking-[0.25em] text-luxury-blue uppercase font-semibold">
          CONNECT WITH US
        </div>
        <h2 className="font-display font-bold text-3xl md:text-5xl text-white tracking-wide uppercase">
          Step Into the <span className="text-gradient-gold">Showroom</span>
        </h2>
      </div>

      {/* Main Luxury Contact Card */}
      <div
        ref={cardRef}
        className="max-w-5xl mx-auto glass-panel rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/5 grid grid-cols-1 lg:grid-cols-12 gap-8 p-8 md:p-12"
      >
        {/* Column 1: The VIP Member Card (Decorative 3D feel) (Lg: 5cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between p-6 rounded-2xl bg-gradient-to-br from-slate-900 via-luxury-navy to-slate-950 border border-white/10 relative overflow-hidden h-72 md:h-80 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1),0_15px_30px_rgba(0,0,0,0.3)]">
          {/* Holographic glowing swipe */}
          <div className="absolute top-0 -left-1/4 w-[150%] h-[150%] bg-[radial-gradient(ellipse_at_top,rgba(0,240,255,0.15)_0%,rgba(112,0,255,0.05)_40%,transparent_60%)] pointer-events-none rotate-12" />
          <div className="absolute bottom-0 right-0 w-24 h-24 bg-luxury-gold/10 rounded-full blur-2xl pointer-events-none" />

          {/* Top of Card */}
          <div className="flex justify-between items-start z-10">
            <div>
              <span className="font-display font-black text-white tracking-[0.2em] text-sm uppercase block">TEJA DIGITALS</span>
              <span className="text-[8px] text-slate-400 tracking-[0.3em] uppercase">VIP EXPERIENCE ACCESS</span>
            </div>
            {/* Holographic SVG Chip */}
            <div className="w-10 h-8 rounded bg-gradient-to-tr from-luxury-gold via-yellow-200 to-luxury-gold flex flex-col justify-between p-1 opacity-80 shadow-md">
              <div className="flex justify-between w-full h-[1px] bg-slate-950/20" />
              <div className="flex justify-between w-full h-[1px] bg-slate-950/20" />
              <div className="flex justify-between w-full h-[1px] bg-slate-950/20" />
            </div>
          </div>

          {/* Middle of Card: Business Hours */}
          <div className="z-10 my-4">
            <div className="flex items-center space-x-2 text-luxury-gold text-xs mb-1 font-mono tracking-widest uppercase">
              <Clock className="w-3.5 h-3.5" />
              <span>SHOWROOM HOURS</span>
            </div>
            <p className="text-white font-medium text-sm tracking-wide font-sans">
              Open Daily: 10:00 AM — 9:00 PM
            </p>
            <p className="text-[10px] text-slate-400 mt-1 italic tracking-wider">
              Appointments highly recommended for VIP consultation.
            </p>
          </div>

          {/* Bottom of Card: Hologram & Code */}
          <div className="flex justify-between items-end z-10 mt-auto">
            <span className="text-[10px] font-mono tracking-[0.2em] text-slate-400">
              MEMBER NO: TD-2026-VIP
            </span>
            <div className="flex space-x-1 items-center">
              <div className="w-5 h-5 rounded-full bg-luxury-blue/40 backdrop-blur-xs border border-white/20" />
              <div className="w-5 h-5 rounded-full bg-luxury-purple/40 backdrop-blur-xs border border-white/20 -ml-3" />
            </div>
          </div>
        </div>

        {/* Column 2: Detailed Contacts Form/Info (Lg: 7cols) */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-8">
          <div className="space-y-6">
            <h3 className="font-display font-bold text-xl text-white tracking-wide uppercase">
              SHOWROOM CONTACTS & INQUIRIES
            </h3>
            <p className="text-slate-400 text-sm font-light tracking-wide leading-relaxed">
              Connect with our relationship managers today. We offer personalized attention, detailed specifications, and custom logistics for premium electronics, furniture, and jewelry collections.
            </p>
          </div>

          {/* Contact Details List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Phone Option */}
            <div className="flex items-start space-x-4 p-4 rounded-xl bg-white/3 hover:bg-white/5 border border-white/5 transition-all duration-300">
              <div className="p-3 rounded-lg bg-luxury-blue/10 border border-luxury-blue/20 text-luxury-blue">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-slate-400 tracking-wider uppercase block mb-1">Direct Call Line</span>
                <a href="tel:+919618229777" className="text-white hover:text-luxury-blue font-medium text-sm tracking-wider transition-colors duration-300">
                  +91 96182 29777
                </a>
              </div>
            </div>

            {/* Instagram Option */}
            <a 
              href="https://www.instagram.com/teja_digitals" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-start space-x-4 p-4 rounded-xl bg-white/3 hover:bg-white/5 border border-white/5 transition-all duration-300 group"
            >
              <div className="p-3 rounded-lg bg-luxury-purple/10 border border-luxury-purple/20 text-luxury-purple group-hover:text-white transition-colors duration-300">
                <Instagram className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-slate-400 tracking-wider uppercase block mb-1">Official Instagram</span>
                <span className="text-white group-hover:text-luxury-purple font-medium text-sm tracking-wider transition-colors duration-300 block">
                  @teja_digitals
                </span>
              </div>
            </a>

            {/* Location Option */}
            <a 
              href="https://maps.app.goo.gl/neL4m92qRX3c91cj7" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-start space-x-4 p-4 rounded-xl bg-white/3 hover:bg-white/5 border border-white/5 transition-all duration-300 md:col-span-2 group"
            >
              <div className="p-3 rounded-lg bg-luxury-gold/10 border border-luxury-gold/20 text-luxury-gold shrink-0 group-hover:text-white transition-colors duration-300">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-slate-400 tracking-wider uppercase block mb-1">Showroom Address (Open Google Maps)</span>
                <p className="text-white font-light text-sm tracking-wide leading-relaxed group-hover:text-luxury-gold transition-colors duration-300">
                  Katuru Rd, beside Reliance Mart, Vuyyuru, Andhra Pradesh 521165
                </p>
              </div>
            </a>

          </div>

          {/* VIP WhatsApp CTA */}
          <div className="pt-4">
            <button
              onClick={handleWhatsApp}
              className="btn-sweep w-full px-6 py-4 rounded-full bg-gradient-to-r from-emerald-500 via-teal-600 to-emerald-500 bg-[length:200%_auto] hover:bg-right text-white text-xs tracking-[0.2em] font-bold uppercase shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_35px_rgba(16,185,129,0.5)] flex items-center justify-center space-x-2 border border-white/5 hover:scale-101 transition-all duration-500"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Initiate VIP WhatsApp Chat</span>
            </button>
          </div>

        </div>
      </div>

      {/* Footer Section */}
      <div className="max-w-7xl mx-auto mt-24 pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left select-none relative z-10">
        
        {/* Logo and Tagline */}
        <div className="space-y-2">
          <div className="flex items-center justify-center md:justify-start space-x-2">
            <div className="w-6 h-6 rounded-md bg-gradient-to-tr from-luxury-blue to-luxury-purple flex items-center justify-center font-display font-bold text-xs text-white shadow-md">
              T
            </div>
            <span className="font-display font-bold tracking-[0.2em] text-white text-base">
              TEJA<span className="text-luxury-gold ml-1">DIGITALS</span>
            </span>
          </div>
          <p className="text-xs text-slate-500 tracking-wider">
            Premium Furniture, Smart Electronics & Luxury Clothing Brand.
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-wrap justify-center gap-6 text-xs text-slate-400 uppercase tracking-widest">
          <a href="#home" className="hover:text-luxury-blue transition-colors duration-300">Home</a>
          <a href="#categories" className="hover:text-luxury-blue transition-colors duration-300">Categories</a>
          <a href="#why-us" className="hover:text-luxury-blue transition-colors duration-300">Why Us</a>
          <a href="#contact" className="hover:text-luxury-blue transition-colors duration-300">Contact</a>
        </div>

        {/* Back to Top */}
        <button
          onClick={handleScrollTop}
          className="p-3 rounded-full bg-white/3 border border-white/10 hover:border-luxury-blue text-slate-400 hover:text-luxury-blue transition-all duration-300 hover:-translate-y-1"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>

      </div>
      
      {/* Authorized Admin Access Console Logo/Badge */}
      <div className="max-w-7xl mx-auto mt-20 mb-6 flex flex-col justify-center items-center relative z-10">
        <Link
          to="/admin"
          className="group relative flex flex-col items-center justify-center px-8 py-5 rounded-2xl glass-panel border border-white/5 hover:border-luxury-gold/30 bg-white/[0.01] shadow-2xl overflow-hidden transition-all duration-500 hover:shadow-[0_0_40px_rgba(230,195,92,0.15)] hover:-translate-y-1 hover:scale-102"
          aria-label="Admin Portal Access Gateway"
        >
          {/* Glowing scanner line animation inside container */}
          <div className="absolute top-0 -left-full w-[200%] h-full bg-gradient-to-r from-transparent via-luxury-gold/5 to-transparent group-hover:animate-sweep pointer-events-none" />

          {/* Elegant Hexagonal Shield Lock Logo */}
          <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-neutral-900 to-neutral-950 border border-white/10 flex items-center justify-center text-luxury-gold group-hover:text-white transition-colors duration-300 relative shadow-inner mb-3">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-6 h-6 animate-pulse"
            >
              {/* Authorized Keyhole & Shield shape */}
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <circle cx="12" cy="11" r="2.5" />
              <path d="M12 13.5V17" />
            </svg>
          </div>

          <div className="text-center select-none">
            <span className="block font-display font-black text-white text-[9px] tracking-[0.35em] uppercase group-hover:text-luxury-gold transition-colors duration-300">
              SECURE ADMIN PORTAL
            </span>
            <span className="block text-[7px] text-slate-500 tracking-[0.25em] font-mono uppercase mt-1">
              AUTHORIZED ACCESS GATEWAY
            </span>
          </div>
        </Link>
      </div>

      {/* Copyright Strip */}
      <div className="max-w-7xl mx-auto mt-6 text-center text-[9px] text-slate-600 font-mono tracking-widest uppercase relative z-10">
        <span>&copy; {new Date().getFullYear()} TEJA DIGITALS. ALL RIGHTS RESERVED. DESIGNED FOR ULTIMATE FUTURISTIC LUXURY.</span>
      </div>
    </section>
  );
}
