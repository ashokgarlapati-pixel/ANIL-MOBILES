import React from 'react';
import { Phone, MessageCircle, MapPin, Sparkles } from 'lucide-react';

export default function JewelleryContact() {
  const handleCall = () => {
    window.open('tel:+919505028143', '_self');
  };

  const handleWhatsApp = () => {
    const waNumber = '919505028143'; // WhatsApp Support
    const text = "Hello Anil Mobiles! I want to inquire about direct pricing and customizations for your premium Jewellery items.";
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/${waNumber}?text=${encoded}`, '_blank');
  };

  const handleMap = () => {
    window.open('https://maps.google.com/?q=TEJA+DIGITALS', '_blank');
  };

  return (
    <section className="py-20 px-6 md:px-12 bg-transparent relative z-10 text-amber-950">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Side Info */}
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-luxury-gold/10 border border-luxury-gold/25 text-[9px] tracking-[0.25em] text-amber-900 uppercase font-bold mb-6">
            <Sparkles className="w-3.5 h-3.5 text-luxury-gold animate-pulse" />
            <span>VIP CONSULTATIONS</span>
          </div>

          <h2 className="font-serif font-extrabold text-3xl md:text-5xl tracking-wide uppercase leading-tight mb-6">
            Visit Our Jewellery Showroom
          </h2>
          <p className="text-amber-900/70 text-sm font-sans font-light leading-relaxed mb-8 max-w-lg">
            Inspect our designs in person, get direct weight measurements, and consult with our jewellery specialists for customized wedding purchases.
          </p>

          <div className="space-y-6">
            <div 
              onClick={handleMap}
              className="flex items-start space-x-4 cursor-pointer group/map"
            >
              <div className="p-3 bg-white/40 rounded-xl border border-amber-900/10 text-luxury-gold mt-1 group-hover/map:border-luxury-gold/50 transition-colors duration-300">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-xs tracking-wider uppercase text-amber-950 mb-1 group-hover/map:text-luxury-gold transition-colors duration-300">SHOWROOM ADDR</h4>
                <p className="text-amber-900/70 text-xs leading-relaxed font-light group-hover/map:text-amber-950 transition-colors duration-300">
                  Anil Mobiles, Premium Jewellery Section,<br />
                  OPP SBI BANK, Vuyyuru, Krishna District, AP 521165, India.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side Call-to-Actions */}
        <div className="p-8 md:p-12 rounded-3xl bg-white/40 border border-amber-900/10 backdrop-blur-xl shadow-md flex flex-col justify-between h-full">
          <div>
            <span className="text-[10px] font-mono tracking-widest text-amber-900/60 uppercase block mb-1">INQUIRY DESK</span>
            <h3 className="font-serif font-extrabold text-xl text-amber-950 tracking-wide uppercase mb-6">
              Connect Directly with us
            </h3>
            <p className="text-amber-900/70 text-xs font-sans font-light leading-relaxed mb-8">
              Send us screen grabs of designs you love on WhatsApp to get real-time price estimations and gold rate calculations.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={handleWhatsApp}
              className="w-full py-4 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:shadow-[0_4px_15px_rgba(16,185,129,0.3)] text-white font-bold text-xs uppercase tracking-[0.2em] flex items-center justify-center space-x-2 cursor-pointer transition-all duration-300 hover:scale-103"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>WhatsApp Inquiry</span>
            </button>
            <button
              onClick={handleCall}
              className="w-full py-4 rounded-full border border-amber-905/15 hover:border-luxury-gold bg-white/40 hover:bg-luxury-gold/5 text-amber-900 hover:text-luxury-gold font-bold text-xs uppercase tracking-[0.2em] flex items-center justify-center space-x-2 cursor-pointer transition-all duration-300 hover:scale-103"
            >
              <Phone className="w-4 h-4" />
              <span>Call Showroom</span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
