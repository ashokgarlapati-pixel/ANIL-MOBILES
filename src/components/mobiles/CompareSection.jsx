import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Layers, ChevronDown } from 'lucide-react';
import { phonesData } from './phonesData';

gsap.registerPlugin(ScrollTrigger);

// Max values for comparison metrics
const METRICS_MAX = {
  ram: 24,         // Max is 24GB
  storage: 512,    // Scale base max comparison to 512GB (or 1024)
  battery: 6000,   // Max is 6000mAh
  camera: 200,     // Max is 200MP
  price: 180000,   // Price scale reference
};

export default function CompareSection() {
  const [selectedIds, setSelectedIds] = useState([
    'iphone-16-pro-max',
    'samsung-galaxy-s25-ultra',
    'oneplus-13'
  ]);

  const sectionRef = useRef(null);
  const cardsRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1.0,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none'
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handlePhoneChange = (columnIdx, newId) => {
    const updated = [...selectedIds];
    updated[columnIdx] = newId;
    setSelectedIds(updated);
  };

  const getCompareMetric = (phone, metricName) => {
    if (phone && phone.compareSpecs && phone.compareSpecs[metricName] !== undefined) {
      return phone.compareSpecs[metricName];
    }
    // Fallback: try parsing from specs array
    if (phone && phone.specs && Array.isArray(phone.specs)) {
      const spec = phone.specs.find(s => s.label.toLowerCase().includes(metricName.toLowerCase()));
      if (spec) {
        const num = parseInt(spec.val.replace(/[^\d]/g, ''));
        if (!isNaN(num)) return num;
      }
    }
    // Final fallback defaults
    const defaults = { ram: 8, storage: 128, battery: 4000, camera: 48 };
    return defaults[metricName] || 0;
  };

  const getMetricPercentage = (val, max) => {
    return Math.min(100, Math.max(5, (val / max) * 100));
  };

  // Resolve selected phones from catalog
  const selectedPhones = selectedIds.map(id => 
    phonesData.find(phone => phone.id === id) || phonesData[0]
  );

  return (
    <section 
      id="mobiles-compare" 
      ref={sectionRef}
      className="py-20 px-6 md:px-12 max-w-7xl mx-auto z-10 relative"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-luxury-blue/5 via-transparent to-luxury-purple/5 pointer-events-none rounded-3xl" />
      
      {/* Header */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center justify-center p-2 rounded-xl bg-luxury-blue/10 border border-luxury-blue/20 mb-4 shadow-[0_0_15px_rgba(0,240,255,0.1)]">
          <Layers className="w-5 h-5 text-luxury-blue animate-pulse" />
        </div>
        <h2 className="text-3xl md:text-4xl font-display font-extrabold text-white tracking-widest uppercase mb-4">
          Compare Devices
        </h2>
        <p className="text-slate-400 text-sm max-w-xl mx-auto font-sans font-light">
          Compare technical configurations, battery capacity, camera modules, and pricing across three devices side-by-side.
        </p>
      </div>

      {/* Grid of 3 columns */}
      <div 
        ref={cardsRef}
        className="grid grid-cols-1 md:grid-cols-3 gap-8"
      >
        {selectedPhones.map((phone, colIdx) => (
          <div 
            key={colIdx} 
            className="p-[1px] rounded-3xl bg-white/5 border border-white/10 glass-panel backdrop-blur-xl bg-black/30 shadow-2xl relative"
          >
            {/* Active Border Glow */}
            <div className="absolute inset-x-0 -top-[1px] h-[2px] bg-gradient-to-r from-transparent via-luxury-blue to-transparent opacity-50" />

            <div className="p-6 flex flex-col h-full relative z-10">
              
              {/* Dropdown Selector */}
              <div className="relative mb-8">
                <label className="text-[9px] font-mono tracking-widest text-amber-900/60 dark:text-slate-500 uppercase block mb-2">
                  Device Slot 0{colIdx + 1}
                </label>
                <div className="relative select-container">
                  <select
                    value={phone.id}
                    onChange={(e) => handlePhoneChange(colIdx, e.target.value)}
                    className="w-full bg-amber-900/5 hover:bg-amber-900/10 dark:bg-white/3 dark:hover:bg-white/5 border border-amber-900/15 dark:border-white/10 rounded-xl px-4 py-3 text-xs font-sans text-amber-950 dark:text-white font-semibold appearance-none cursor-pointer tracking-wider focus:outline-none focus:border-luxury-gold/50 dark:focus:border-luxury-blue/50 transition-all duration-300"
                  >
                    {phonesData.map(p => (
                      <option key={p.id} value={p.id} style={{ color: 'black', backgroundColor: 'white' }} className="text-black bg-white py-2">
                        {p.name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-900/50 dark:text-slate-400 pointer-events-none" />
                </div>
              </div>

              {/* Phone Showcase Header */}
              <div className="flex items-center space-x-4 border-b border-white/5 pb-6 mb-6">
                <div className="w-16 h-16 rounded-xl bg-black/20 border border-white/5 flex items-center justify-center p-2 relative overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-tr ${phone.visualColor} opacity-5 blur-md`} />
                  <img 
                    src={phone.image} 
                    alt={phone.name} 
                    className="w-12 h-12 object-contain relative z-10 filter drop-shadow-[0_4px_6px_rgba(0,0,0,0.3)]"
                  />
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-sm text-white tracking-wide">
                    {phone.name}
                  </h3>
                  <span className="text-[9px] font-mono text-luxury-gold tracking-widest uppercase">
                    {phone.brand}
                  </span>
                </div>
              </div>

              {/* Metrics Specs Bars */}
              <div className="space-y-6 flex-grow">
                
                {/* Metric: RAM */}
                <div>
                  <div className="flex justify-between items-baseline mb-2">
                    <span className="text-[10px] font-sans text-slate-400 font-medium">Memory (RAM)</span>
                    <span className="text-xs font-mono font-bold text-white">{getCompareMetric(phone, 'ram')} GB</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-luxury-blue to-blue-400 rounded-full transition-all duration-700 ease-out" 
                      style={{ width: `${getMetricPercentage(getCompareMetric(phone, 'ram'), METRICS_MAX.ram)}%` }}
                    />
                  </div>
                </div>

                {/* Metric: Storage */}
                <div>
                  <div className="flex justify-between items-baseline mb-2">
                    <span className="text-[10px] font-sans text-slate-400 font-medium">Base Storage</span>
                    <span className="text-xs font-mono font-bold text-white">{getCompareMetric(phone, 'storage')} GB</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-luxury-purple to-purple-400 rounded-full transition-all duration-700 ease-out" 
                      style={{ width: `${getMetricPercentage(getCompareMetric(phone, 'storage'), METRICS_MAX.storage)}%` }}
                    />
                  </div>
                </div>

                {/* Metric: Battery */}
                <div>
                  <div className="flex justify-between items-baseline mb-2">
                    <span className="text-[10px] font-sans text-slate-400 font-medium">Battery Capacity</span>
                    <span className="text-xs font-mono font-bold text-white">{getCompareMetric(phone, 'battery')} mAh</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-teal-500 to-emerald-400 rounded-full transition-all duration-700 ease-out" 
                      style={{ width: `${getMetricPercentage(getCompareMetric(phone, 'battery'), METRICS_MAX.battery)}%` }}
                    />
                  </div>
                </div>

                {/* Metric: Camera */}
                <div>
                  <div className="flex justify-between items-baseline mb-2">
                    <span className="text-[10px] font-sans text-slate-400 font-medium">Camera Sensor</span>
                    <span className="text-xs font-mono font-bold text-white">{getCompareMetric(phone, 'camera')} MP</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-luxury-gold to-yellow-400 rounded-full transition-all duration-700 ease-out" 
                      style={{ width: `${getMetricPercentage(getCompareMetric(phone, 'camera'), METRICS_MAX.camera)}%` }}
                    />
                  </div>
                </div>

              </div>

              {/* Price Tag Footer */}
              <div className="mt-8 pt-6 border-t border-white/5 flex flex-col space-y-4">
                <div className="flex justify-between items-baseline">
                  <span className="text-[9px] font-sans text-slate-500 tracking-wider">SHOWROOM COST</span>
                  <div className="flex items-center space-x-2">
                    {phone.originalPrice && (
                      <span className="text-sm font-mono text-slate-500 line-through">
                        {phone.originalPrice}
                      </span>
                    )}
                    <span className="text-2xl font-display font-extrabold text-luxury-gold tracking-wide">
                      {phone.price}
                    </span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
