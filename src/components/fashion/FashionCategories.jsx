import React from 'react';
import { motion } from 'framer-motion';

const tabs = [
  { id: 'All', name: 'All Studio' },
  { id: 'Ethnic Wear', name: 'Ethnic Wear' },
  { id: 'Western Wear', name: 'Western Wear' },
  { id: 'Kids Wear', name: 'Kids Collection' },
];

export default function FashionCategories({ selectedCategory, onSelectCategory }) {
  return (
    <div className="w-full flex justify-center py-8 overflow-x-auto no-scrollbar scroll-smooth px-6 z-20 relative">
      <div className="flex space-x-2 items-center bg-black/50 border border-rose-500/10 p-2 rounded-full backdrop-blur-2xl shadow-[0_15px_35px_-10px_rgba(0,0,0,0.8)]">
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
                  layoutId="activeFashionPill"
                  className="absolute inset-0 bg-gradient-to-r from-rose-500/30 to-purple-600/20 rounded-full border border-rose-500/30 shadow-[0_0_15px_rgba(253,164,189,0.25)]"
                  transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                />
              )}

              <span 
                className={`relative z-10 transition-colors duration-300 ${
                  isActive 
                    ? 'text-white font-extrabold drop-shadow-[0_0_8px_rgba(253,164,189,0.5)]' 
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
