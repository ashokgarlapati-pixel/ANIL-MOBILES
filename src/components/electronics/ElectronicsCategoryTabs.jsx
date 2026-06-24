import React from 'react';
import { motion } from 'framer-motion';

const tabs = [
  { id: 'All', name: 'All Products' },
  { id: 'TVs', name: 'Smart TVs' },
  { id: 'Refrigerators', name: 'Refrigerators' },
  { id: 'ACs', name: 'Air Conditioners' },
  { id: 'Washing Machines', name: 'Washing Machines' },
  { id: 'Laptops', name: 'Laptops' },
  { id: 'Speakers', name: 'Speakers' },
];

export default function ElectronicsCategoryTabs({ selectedCategory, onSelectCategory }) {
  return (
    <div className="w-full flex justify-center py-6 overflow-x-auto no-scrollbar scroll-smooth px-6 z-20 relative">
      <div className="flex space-x-2 items-center bg-black/40 border border-white/5 p-2 rounded-full backdrop-blur-xl shadow-[0_0_40px_rgba(0,0,0,0.4)]">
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
                  layoutId="activeElectronicsPill"
                  className="absolute inset-0 bg-gradient-to-r from-luxury-blue/30 to-luxury-purple/20 rounded-full border border-luxury-blue/30 shadow-[0_0_15px_rgba(0,240,255,0.25)]"
                  transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                />
              )}

              <span 
                className={`relative z-10 transition-colors duration-300 ${
                  isActive 
                    ? 'text-white drop-shadow-[0_0_8px_rgba(0,240,255,0.7)] font-extrabold' 
                    : 'text-slate-400 hover:text-white'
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
