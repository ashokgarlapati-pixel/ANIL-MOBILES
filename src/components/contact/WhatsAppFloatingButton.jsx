import React from 'react';
import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function WhatsAppFloatingButton() {
  const handleClick = () => {
    const waNumber = '917036356681'; // WhatsApp support: 7036356681
    const text = "Hello Teja Digitals! I am browsing your showroom website and need quick help or product information.";
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/${waNumber}?text=${encoded}`, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-[9990] pointer-events-auto select-none">
      <style>{`
        @keyframes pulse-ring {
          0% { transform: scale(0.95); opacity: 0.8; }
          50% { transform: scale(1.3); opacity: 0; }
          100% { transform: scale(0.95); opacity: 0; }
        }
        .whatsapp-pulse {
          animation: pulse-ring 2s cubic-bezier(0.25, 0, 0, 1) infinite;
        }
      `}</style>

      {/* Button wrapper */}
      <div className="relative">
        
        {/* Pulsating Ring 1 */}
        <div className="whatsapp-pulse absolute inset-0 rounded-full bg-emerald-500/60 pointer-events-none" />
        
        {/* Pulsating Ring 2 (delayed offset) */}
        <div className="whatsapp-pulse absolute inset-0 rounded-full bg-emerald-400/40 pointer-events-none" style={{ animationDelay: '0.6s' }} />

        {/* Core Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleClick}
          className="relative w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-600 flex items-center justify-center text-white shadow-[0_4px_20px_rgba(16,185,129,0.4)] transition-colors duration-300 cursor-pointer"
          aria-label="Contact support on WhatsApp"
        >
          <MessageCircle className="w-7 h-7 fill-white/15 text-white" />
        </motion.button>

      </div>
    </div>
  );
}
