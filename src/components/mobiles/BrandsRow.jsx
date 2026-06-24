import React from 'react';
import { motion } from 'framer-motion';

const brands = [
  { id: 'All', name: 'All Brands', color: 'from-luxury-blue to-luxury-purple' },
  { id: 'Apple', name: 'Apple', color: 'from-zinc-400 to-zinc-200' },
  { id: 'Samsung', name: 'Samsung', color: 'from-blue-600 to-indigo-500' },
  { id: 'OnePlus', name: 'OnePlus', color: 'from-red-600 to-red-400' },
  { id: 'Google', name: 'Google Pixel', color: 'from-zinc-700 to-slate-500' },
];

export default function BrandsRow({ selectedBrand, onSelectBrand }) {
  return (
    <div className="w-full flex justify-center py-6 overflow-x-auto no-scrollbar scroll-smooth px-6">
      <div className="flex space-x-4 items-center bg-white/2 border border-white/5 p-2 rounded-full backdrop-blur-xl shadow-[0_0_30px_rgba(0,0,0,0.3)]">
        {brands.map((brand) => {
          const isActive = selectedBrand === brand.id;
          return (
            <button
              key={brand.id}
              onClick={() => onSelectBrand(brand.id)}
              className="relative px-6 py-2.5 rounded-full text-xs font-sans font-bold tracking-[0.2em] uppercase focus:outline-none transition-all duration-300 whitespace-nowrap cursor-pointer"
            >
              {/* Highlight background on active */}
              {isActive && (
                <motion.div
                  layoutId="activeBrandPill"
                  className={`absolute inset-0 bg-gradient-to-r ${brand.color} rounded-full opacity-20 shadow-[0_0_15px_rgba(0,240,255,0.15)]`}
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}

              <span 
                className={`relative z-10 transition-colors duration-300 ${
                  isActive 
                    ? 'text-white drop-shadow-[0_0_5px_rgba(255,255,255,0.6)] font-extrabold' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {brand.name}
              </span>

              {/* Glowing dot indicator for active brand */}
              {isActive && (
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-white animate-pulse" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
