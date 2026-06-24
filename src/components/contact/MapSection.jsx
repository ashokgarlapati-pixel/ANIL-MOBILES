import React from 'react';
import { MapPin } from 'lucide-react';

export default function MapSection() {
  return (
    <section className="py-12 px-6 md:px-12 max-w-7xl mx-auto z-10 relative">
      
      {/* Container Frame */}
      <div className="glass-panel p-4 rounded-[2rem] border border-white/5 bg-white/[0.01] shadow-2xl relative overflow-hidden">
        
        {/* Dark theme filter overlay & responsive iframe */}
        <div className="relative w-full h-[350px] md:h-[450px] rounded-[1.5rem] overflow-hidden border border-white/5">
          
          {/* Custom designer filter: converts maps iframe into custom dark thematic graphics */}
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3829.4700778848766!2d80.84253477583642!3d16.367189784357388!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a49e54d80590a37%3A0xe21dfa8b0933ee18!2sTEJA%20DIGITALS!5e0!3m2!1sen!2sin!4v1719263158913!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ 
              border: 0,
              filter: 'grayscale(0.9) invert(0.9) contrast(1.1) brightness(0.9)',
            }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="TEJA DIGITALS Showroom Map"
          />

          {/* Floating Address Bar */}
          <div className="absolute bottom-6 left-6 right-6 md:right-auto md:max-w-sm p-5 rounded-2xl bg-neutral-950/80 backdrop-blur-md border border-white/10 text-left flex items-start space-x-3 shadow-xl">
            <MapPin className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-display font-extrabold text-sm text-white uppercase tracking-wider mb-1">
                Vuyyuru Showroom
              </h4>
              <p className="text-slate-400 font-sans text-xs font-light leading-relaxed">
                TEJA DIGITALS, Katuru Rd, beside Reliance Mart, Vuyyuru, Andhra Pradesh 521165 (Chaitanya School Road)
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
