import React from 'react';
import { Gem, Sparkles, Crown, Moon, Award, Heart } from 'lucide-react';

const categories = [
  {
    id: 'Rings',
    name: 'Rings',
    count: '240+ styles',
    icon: Gem,
    iconColor: 'text-purple-400',
    bgColor: 'bg-purple-500/10'
  },
  {
    id: 'Necklaces',
    name: 'Necklaces',
    count: '180+ styles',
    icon: Heart,
    iconColor: 'text-pink-400',
    bgColor: 'bg-pink-500/10'
  },
  {
    id: 'Earrings',
    name: 'Earrings',
    count: '320+ styles',
    icon: Sparkles,
    iconColor: 'text-amber-500',
    bgColor: 'bg-amber-500/10'
  },
  {
    id: 'Bangles',
    name: 'Bangles',
    count: '150+ styles',
    icon: Award,
    iconColor: 'text-yellow-500',
    bgColor: 'bg-yellow-500/10'
  },
  {
    id: 'Bridal',
    name: 'Bridal',
    count: '90+ sets',
    icon: Crown,
    iconColor: 'text-amber-600',
    bgColor: 'bg-amber-600/10'
  },
  {
    id: 'Silver',
    name: 'Silver',
    count: '210+ styles',
    icon: Moon,
    iconColor: 'text-blue-400',
    bgColor: 'bg-blue-500/10'
  }
];

export default function CreativeCategories({ selectedCategory, onSelectCategory }) {
  return (
    <section className="py-12 px-6 md:px-12 max-w-7xl mx-auto z-10 relative">
      <div className="text-center mb-10">
        <h2 className="text-2xl md:text-3xl font-serif text-amber-950 dark:text-white mb-2">
          Shop by <span className="font-extrabold italic text-luxury-gold">Category</span>
        </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 justify-center">
        {categories.map((category) => {
          const Icon = category.icon;
          const isActive = selectedCategory === category.id;

          return (
            <button
              key={category.id}
              onClick={() => onSelectCategory(category.id)}
              className={`flex flex-col items-center justify-center p-6 rounded-[24px] border transition-all duration-300 group cursor-pointer ${
                isActive
                  ? 'bg-gradient-to-tr from-luxury-gold/15 to-amber-500/10 border-luxury-gold shadow-md'
                  : 'bg-white/40 dark:bg-white/5 border-amber-900/10 dark:border-white/5 hover:border-luxury-gold/50 hover:shadow-md'
              }`}
            >
              {/* Icon Container */}
              <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110 ${
                  isActive ? 'bg-luxury-gold/25' : category.bgColor
                }`}
              >
                <Icon className={`w-7 h-7 ${isActive ? 'text-luxury-gold' : category.iconColor}`} />
              </div>

              {/* Title & Styles count */}
              <h3 className="font-serif font-extrabold text-sm text-amber-950 dark:text-white mb-1 group-hover:text-luxury-gold transition-colors duration-300">
                {category.name}
              </h3>
              <p className="text-[10px] text-amber-900/50 dark:text-slate-400 font-sans tracking-wide">
                {category.count}
              </p>
            </button>
          );
        })}
      </div>
    </section>
  );
}
