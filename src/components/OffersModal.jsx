import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageCircle, Sparkles, Percent, Tag, ShieldCheck } from 'lucide-react';

const offers = [
  {
    tag: "PRE-BOOK DEAL",
    title: "Mobiles Showcase",
    deal: "Samsung Galaxy S25 Series",
    description: "Get flat 10% instant showroom discount + free carbon fiber protective casing + complimentary screen protection guard.",
    details: "Valued at ₹5,999 — Valid on all color variants.",
    icon: <Sparkles className="w-5 h-5 text-luxury-blue" />,
    color: "from-luxury-blue/20 to-luxury-purple/10 border-luxury-blue/30 shadow-luxury-blue/10",
    glowColor: "rgba(0, 240, 255, 0.15)",
    waText: "Hello Teja Digitals! I would like to pre-book the Samsung Galaxy S25 series and claim the instant showroom discount package."
  },
  {
    tag: "EMI PRIVILEGE",
    title: "Electronics Showcase",
    deal: "Smart Appliances & Audio",
    description: "Zero down payment with flat 0% interest (No-Cost EMI) starting at just ₹999/month on all major smart refrigerators, washing machines, and premium audio systems.",
    details: "Plus get up to ₹5,000 exchange bonus on old working items.",
    icon: <Percent className="w-5 h-5 text-luxury-purple" />,
    color: "from-luxury-purple/20 to-luxury-pink/10 border-luxury-purple/30 shadow-luxury-purple/10",
    glowColor: "rgba(112, 0, 255, 0.15)",
    waText: "Hello Teja Digitals! I want to check out the No-Cost EMI options and exchange offers for home electronics."
  },
  {
    tag: "HOUSEWARMING GIFT",
    title: "Furniture Showcase",
    deal: "Luxury Living & Bed Sets",
    description: "Claim a premium Solid Wood Coffee Table (worth ₹8,999) absolutely FREE when ordering custom L-shape sofa sets or King Size beds above ₹40,000.",
    details: "Free premium home delivery & professional assembly included.",
    icon: <Tag className="w-5 h-5 text-luxury-gold" />,
    color: "from-luxury-gold/20 to-amber-500/10 border-luxury-gold/30 shadow-luxury-gold/10",
    glowColor: "rgba(230, 195, 92, 0.15)",
    waText: "Hello Teja Digitals! I want to order custom furniture and claim the free Solid Wood Coffee Table housewarming offer."
  },
  {
    tag: "SPECIAL LAUNCH",
    title: "Fashion & Jewellery",
    deal: "Elite Gold & Smart Apparel",
    description: "Buy 1 Get 1 Free on all custom-tailored smart thermal jackets, plus flat ₹5,000 flat concession on ornament making charges.",
    details: "Available on certified gold items and smart textiles.",
    icon: <ShieldCheck className="w-5 h-5 text-emerald-400" />,
    color: "from-emerald-500/20 to-teal-500/10 border-emerald-500/30 shadow-emerald-500/10",
    glowColor: "rgba(16, 185, 129, 0.15)",
    waText: "Hello Teja Digitals! I want to inquire about the fashion Buy 1 Get 1 free offer and gold ornament making charges discount."
  }
];

export default function OffersModal({ isOpen, onClose }) {
  // Prevent background scroll
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleClaim = (waText) => {
    const waNumber = '917036356681'; // WhatsApp Desk
    const encoded = encodeURIComponent(waText);
    window.open(`https://wa.me/${waNumber}?text=${encoded}`, '_blank');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 md:p-6 overflow-hidden">
          {/* Glass Overlay backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/85 backdrop-blur-xl"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 30 }}
            transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
            className="glass-panel w-full max-w-4xl rounded-3xl overflow-hidden border border-white/10 flex flex-col relative max-h-[85vh] bg-luxury-dark/95 shadow-2xl z-10"
          >
            {/* Top Close Button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 p-2.5 rounded-full border border-white/10 bg-white/3 text-slate-400 hover:text-white hover:border-white/30 hover:bg-white/10 transition-all duration-300 hover:scale-110 z-50 cursor-pointer"
              aria-label="Close offers"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Header */}
            <div className="p-8 md:p-10 border-b border-white/5 relative overflow-hidden">
              <div className="absolute top-0 left-1/4 w-48 h-48 bg-luxury-gold/5 rounded-full blur-[80px] pointer-events-none" />
              <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-luxury-blue/5 rounded-full blur-[80px] pointer-events-none" />
              
              <div className="inline-flex items-center space-x-2 mb-3 px-4 py-1.5 rounded-full bg-luxury-gold/10 border border-luxury-gold/20 text-[10px] tracking-[0.25em] text-luxury-gold uppercase font-bold">
                <Sparkles className="w-3.5 h-3.5 text-luxury-gold animate-pulse" />
                <span>LIMITED TIME PRIVILEGES</span>
              </div>
              <h2 className="font-display font-extrabold text-2xl md:text-4xl text-white tracking-wide uppercase">
                Active Showroom <span className="text-gradient-gold">Offers</span>
              </h2>
              <p className="text-slate-400 text-xs md:text-sm font-sans font-light mt-2 max-w-xl">
                Redeem these limited-time deals at the Teja Digitals showroom or claim them directly via WhatsApp consultation.
              </p>
            </div>

            {/* Scrollable Offers List */}
            <div className="p-8 md:p-10 overflow-y-auto no-scrollbar flex-1 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {offers.map((offer, idx) => (
                  <div
                    key={idx}
                    className={`relative p-[1px] rounded-2xl bg-gradient-to-br ${offer.color} border transition-all duration-300 hover:scale-[1.01]`}
                    style={{
                      backgroundImage: `radial-gradient(circle at center, ${offer.glowColor}, transparent 80%)`,
                    }}
                  >
                    <div className="p-6 bg-black/60 rounded-[15px] h-full flex flex-col justify-between">
                      <div>
                        {/* Tag */}
                        <div className="flex justify-between items-center mb-4">
                          <span className="text-[9px] font-sans font-bold tracking-[0.2em] text-luxury-gold uppercase">
                            {offer.tag}
                          </span>
                          {offer.icon}
                        </div>

                        {/* Title & Deal */}
                        <span className="text-[10px] font-mono tracking-widest text-slate-400 block mb-1 uppercase">
                          {offer.title}
                        </span>
                        <h3 className="font-display font-bold text-lg text-white mb-2 leading-snug">
                          {offer.deal}
                        </h3>
                        <p className="text-slate-300 text-xs font-light leading-relaxed mb-3">
                          {offer.description}
                        </p>
                        <p className="text-slate-400 text-[10px] italic mb-6">
                          {offer.details}
                        </p>
                      </div>

                      {/* CTA button */}
                      <button
                        onClick={() => handleClaim(offer.waText)}
                        className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:shadow-[0_4px_15px_rgba(16,185,129,0.3)] text-white font-sans text-[10px] font-bold tracking-[0.15em] uppercase flex items-center justify-center space-x-1.5 transition-all duration-300 cursor-pointer"
                      >
                        <MessageCircle className="w-4 h-4 fill-white" />
                        <span>Claim Deal via WhatsApp</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="p-6 md:px-10 bg-black/40 border-t border-white/5 text-center flex flex-col sm:flex-row justify-between items-center gap-4">
              <span className="text-slate-500 text-[10px] font-sans">
                *T&C apply. Offers are valid on physical showroom bookings.
              </span>
              <button
                onClick={onClose}
                className="px-6 py-2 rounded-full border border-white/10 text-slate-400 hover:text-white hover:border-white/30 text-[10px] font-sans font-bold tracking-widest uppercase transition-all duration-300 cursor-pointer"
              >
                Back to Showroom
              </button>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
