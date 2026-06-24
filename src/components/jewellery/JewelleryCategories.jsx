import React from 'react';
import { motion } from 'framer-motion';

const tabs = [
  { id: 'All', name: 'All Collection' },
  { id: 'Gold Collection', name: 'Gold Collection' },
  { id: 'Diamond Collection', name: 'Diamond Collection' },
  { id: 'Silver Collection', name: 'Silver Collection' },
  { id: 'Bridal Set', name: 'Bridal Sets' },
  { id: 'Rings & Pendants', name: 'Rings & Pendants' },
];

export default function JewelleryCategories({ selectedCategory, onSelectCategory }) {
  return (
    <div className="w-full flex justify-center py-8 overflow-x-auto no-scrollbar scroll-smooth px-6 z-20 relative">
      <div className="flex space-x-2 items-center bg-white/40 border border-amber-900/10 p-2 rounded-full backdrop-blur-xl shadow-[0_8px_30px_-10px_rgba(139,90,43,0.08)]">
        {tabs.map((tab) => {
          const isActive = selectedCategory === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onSelectCategory(tab.id)}
              className="relative px-5 py-2.5 rounded-full text-[10px] font-sans font-bold tracking-[0.2em] uppercase focus:outline-none transition-all duration-300 whitespace-nowrap cursor-pointer"
            >
              {/* Sliding Highlight Pill */}
              {isActive && (
                <motion.div
                  layoutId="activeJewelleryPill"
                  className="absolute inset-0 bg-gradient-to-r from-luxury-gold/30 to-amber-500/20 rounded-full border border-luxury-gold/30 shadow-[0_0_15px_rgba(230,195,92,0.25)]"
                  transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                />
              )}

              <span 
                className={`relative z-10 transition-colors duration-300 ${
                  isActive 
                    ? 'text-amber-950 font-extrabold drop-shadow-[0_0_8px_rgba(230,195,92,0.4)]' 
                    : 'text-amber-900/60 hover:text-amber-950'
                }`}
              >
                {tab.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
