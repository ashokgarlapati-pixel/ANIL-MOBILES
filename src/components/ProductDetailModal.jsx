import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageCircle, Phone, Sparkles } from 'lucide-react';
import { phonesData } from './mobiles/phonesData';
import { electronicsData } from './electronics/electronicsData';
import { furnitureData } from './furniture/furnitureData';
import { jewelleryData } from './jewellery/jewelleryData';
import { fashionData } from './fashion/fashionData';

const productsData = {
  mobiles: phonesData,
  electronics: electronicsData,
  furniture: furnitureData,
  jewellery: jewelleryData,
  fashion: fashionData
};

// ----------------------------------------------------------------------
// ANIMATED SVG PREVIEW COMPONENT
// ----------------------------------------------------------------------
function ProductVisual({ type, colorClass }) {
  return (
    <div className="relative w-64 h-64 flex items-center justify-center select-none">
      {/* Background Hologram circles */}
      <div className={`absolute inset-0 bg-gradient-to-tr ${colorClass} opacity-10 rounded-full blur-3xl animate-pulse-slow`} />
      
      {/* Outer spinning dash ring */}
      <svg className="absolute w-60 h-60 animate-spin-slow opacity-30" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="46" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 8" fill="none" className="text-white" />
      </svg>
      
      {/* Animated Graphic based on Product Type */}
      <div className="relative z-10 w-44 h-44 flex items-center justify-center">
        {type === "foldable" && (
          <svg className="w-full h-full text-luxury-blue" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
            {/* Folding panels animated with CSS */}
            <motion.rect 
              x="22" y="15" width="26" height="70" rx="3" 
              animate={{ transform: ["rotateY(0deg)", "rotateY(35deg)", "rotateY(0deg)"] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "right center" }}
            />
            <motion.rect 
              x="52" y="15" width="26" height="70" rx="3" 
              animate={{ transform: ["rotateY(0deg)", "rotateY(-35deg)", "rotateY(0deg)"] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "left center" }}
            />
            {/* Holographic screen rays */}
            <line x1="50" y1="20" x2="50" y2="80" strokeDasharray="2 4" opacity="0.5" />
            <motion.circle 
              cx="50" cy="50" r="10" stroke="#7000ff" strokeWidth="1" strokeDasharray="3 3"
              animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0.8, 0.3] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
          </svg>
        )}

        {type === "titanium" && (
          <svg className="w-full h-full text-slate-300" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
            {/* Sleek metal phone frame */}
            <rect x="25" y="15" width="50" height="70" rx="6" strokeWidth="2" />
            {/* Triple camera circles with glows */}
            <circle cx="50" cy="28" r="5" stroke="#00f0ff" strokeWidth="1" />
            <circle cx="50" cy="40" r="7" stroke="#e6c35c" strokeWidth="1" />
            <circle cx="50" cy="52" r="5" stroke="#7000ff" strokeWidth="1" />
            {/* Satellite signal arcs */}
            <motion.path 
              d="M38 8 A 20 20 0 0 1 62 8" 
              animate={{ opacity: [0.2, 1, 0.2], y: [0, -3, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.path 
              d="M32 2 A 25 25 0 0 1 68 2" 
              animate={{ opacity: [0.1, 0.8, 0.1], y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
            />
          </svg>
        )}

        {type === "rollable" && (
          <svg className="w-full h-full text-luxury-blue" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
            {/* Core chassis */}
            <rect x="35" y="15" width="30" height="70" rx="4" strokeWidth="2" />
            {/* Roller side screen */}
            <motion.rect 
              y="15" height="70" rx="4"
              animate={{ x: [35, 20, 35], width: [30, 60, 30] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              stroke="#7000ff"
            />
            {/* Dynamic UI grids on expanded area */}
            <line x1="35" y1="25" x2="35" y2="75" strokeDasharray="2 2" />
            <line x1="50" y1="25" x2="50" y2="75" strokeDasharray="2 2" opacity="0.6" />
          </svg>
        )}

        {type === "sphere" && (
          <svg className="w-full h-full text-luxury-blue" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
            {/* Base platform */}
            <path d="M25 80 L75 80 L65 88 L35 88 Z" fill="rgba(255,255,255,0.05)" />
            {/* Levitating central sphere */}
            <motion.circle 
              cx="50" cy="42" r="22" strokeWidth="2" stroke="#7000ff"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
            {/* Dotted sound waves orbit */}
            <motion.ellipse 
              cx="50" cy="42" rx="32" ry="8"
              animate={{ y: [0, -8, 0], rotate: [0, 360] }}
              transition={{ y: { duration: 3, repeat: Infinity, ease: "easeInOut" }, rotate: { duration: 15, repeat: Infinity, ease: "linear" } }}
              stroke="#00f0ff" strokeDasharray="4 4"
            />
          </svg>
        )}

        {type === "vr" && (
          <svg className="w-full h-full text-luxury-purple" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
            {/* VR Visor frame */}
            <motion.path 
              d="M15 40 Q25 35 50 35 Q75 35 85 40 L80 62 Q75 67 50 67 Q25 67 20 62 Z" 
              strokeWidth="2"
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
            {/* visor screen neon matrix */}
            <motion.path 
              d="M22 45 H78 V55 H22 Z" 
              fill="rgba(0, 240, 255, 0.15)" stroke="#00f0ff" strokeWidth="0.8"
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            {/* Headstrap wireframe */}
            <path d="M15 45 C 5 45, 5 60, 18 60" strokeDasharray="3 3" opacity="0.5" />
            <path d="M85 45 C 95 45, 95 60, 82 60" strokeDasharray="3 3" opacity="0.5" />
          </svg>
        )}

        {type === "projector" && (
          <svg className="w-full h-full text-luxury-gold" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
            {/* Projector Box body */}
            <rect x="20" y="45" width="60" height="30" rx="3" strokeWidth="2" />
            {/* Projection Laser lens */}
            <circle cx="50" cy="45" r="8" fill="#e6c35c" opacity="0.3" />
            <circle cx="50" cy="45" r="4" stroke="#ffffff" />
            {/* Laser light projection beams */}
            <motion.polygon 
              points="50,45 10,10 90,10" 
              fill="url(#laserGrad)" 
              animate={{ opacity: [0.2, 0.6, 0.2] }}
              transition={{ duration: 2.5, repeat: Infinity }}
            />
            <defs>
              <linearGradient id="laserGrad" x1="50%" y1="100%" x2="50%" y2="0%">
                <stop offset="0%" stopColor="#e6c35c" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#00f0ff" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        )}

        {type === "chair" && (
          <svg className="w-full h-full text-luxury-gold" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
            {/* Abstract Wireframe Chair */}
            <motion.g 
              animate={{ y: [0, -5, 0], rotateY: [0, 15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              {/* Backrest contour */}
              <path d="M30 20 Q50 15 70 20 L68 55 Q50 58 32 55 Z" strokeWidth="2" />
              {/* Seat cushion */}
              <path d="M25 55 Q50 58 75 55 L78 68 Q50 72 22 68 Z" fill="rgba(230,195,92,0.08)" />
              {/* Legs */}
              <line x1="28" y1="68" x2="22" y2="88" strokeWidth="2" />
              <line x1="72" y1="68" x2="78" y2="88" strokeWidth="2" />
              <line x1="35" y1="58" x2="38" y2="88" opacity="0.6" />
              <line x1="65" y1="58" x2="62" y2="88" opacity="0.6" />
            </motion.g>
          </svg>
        )}

        {type === "table" && (
          <svg className="w-full h-full text-slate-300" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
            {/* Magnetic waves base */}
            <path d="M20 85 Q50 78 80 85" stroke="#7000ff" strokeWidth="1" strokeDasharray="3 3" />
            <path d="M25 90 Q50 85 75 90" stroke="#00f0ff" strokeWidth="0.8" opacity="0.7" />
            
            {/* Floating Table Top (Obsidian Slab) */}
            <motion.g
              animate={{ y: [0, -7, 0], rotate: [0, 2, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            >
              {/* Thick 3D top slab */}
              <polygon points="12,42 88,42 78,58 22,58" fill="rgba(12, 13, 33, 0.85)" stroke="currentColor" strokeWidth="2" />
              <polygon points="22,58 78,58 78,63 22,63" fill="rgba(255,255,255,0.05)" stroke="currentColor" strokeWidth="1" />
              {/* Glow indicator line */}
              <line x1="20" y1="50" x2="80" y2="50" stroke="#00f0ff" strokeWidth="0.5" opacity="0.7" />
            </motion.g>
          </svg>
        )}

        {type === "bed" && (
          <svg className="w-full h-full text-luxury-blue" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
            {/* Bed Headboard */}
            <rect x="20" y="25" width="60" height="20" rx="2" strokeWidth="1" opacity="0.6" />
            {/* Bed Frame & Mattress */}
            <rect x="20" y="40" width="60" height="42" rx="4" strokeWidth="2" />
            {/* Pillows */}
            <rect x="28" y="44" width="18" height="10" rx="1" strokeWidth="1" />
            <rect x="54" y="44" width="18" height="10" rx="1" strokeWidth="1" />
            {/* Circadian under-bed glow pulse */}
            <motion.path 
              d="M15 82 H85" 
              stroke="#00f0ff" strokeWidth="3"
              animate={{ opacity: [0.2, 0.9, 0.2] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            {/* Thermal zone lines */}
            <path d="M30 65 Q40 60 50 65 Q60 70 70 65" stroke="#ff007f" opacity="0.3" />
          </svg>
        )}

        {type === "curtains" && (
          <svg className="w-full h-full text-luxury-gold" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
            <motion.g
              animate={{ scaleX: [0.95, 1.05, 0.95] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              {/* Left Curtain curtain folds */}
              <path d="M15 15 C 25 15, 20 40, 25 85 L 15 85 Z" fill="rgba(230,195,92,0.1)" />
              {/* Right Curtain curtain folds */}
              <path d="M85 15 C 75 15, 80 40, 75 85 L 85 85 Z" fill="rgba(230,195,92,0.1)" />
              {/* Curtain Rod */}
              <line x1="10" y1="15" x2="90" y2="15" strokeWidth="3" />
              {/* Tieback bands */}
              <path d="M15 50 C 22 52, 22 55, 15 57" />
              <path d="M85 50 C 78 52, 78 55, 85 57" />
            </motion.g>
          </svg>
        )}

        {type === "wardrobe" && (
          <svg className="w-full h-full text-luxury-gold" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
            <motion.g
              animate={{ rotateY: [0, 15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "center center" }}
            >
              {/* Outer box */}
              <rect x="25" y="15" width="50" height="70" rx="3" strokeWidth="2" />
              {/* Vertical doors divider */}
              <line x1="50" y1="15" x2="50" y2="85" />
              <line x1="66" y1="15" x2="66" y2="85" strokeDasharray="3 3" opacity="0.6" />
              {/* Handles */}
              <circle cx="47" cy="50" r="1.5" fill="currentColor" />
              <circle cx="53" cy="50" r="1.5" fill="currentColor" />
            </motion.g>
          </svg>
        )}

        {type === "ring" && (
          <svg className="w-full h-full text-luxury-gold" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
            <motion.g
              animate={{ y: [0, -6, 0], rotate: [0, 8, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            >
              {/* Ring Band */}
              <ellipse cx="50" cy="65" rx="22" ry="12" strokeWidth="2.5" />
              {/* Gemstone setting connector */}
              <path d="M42 57 L45 42 H55 L58 57" strokeWidth="1" />
              {/* Massive Emerald-cut crystal diamond */}
              <polygon points="34,30 66,30 74,42 66,54 34,54 26,42" fill="rgba(230,195,92,0.15)" strokeWidth="2" stroke="#fff0c2" />
              {/* Diamond facet cuts inside */}
              <line x1="34" y1="30" x2="42" y2="42" />
              <line x1="66" y1="30" x2="58" y2="42" />
              <line x1="34" y1="54" x2="42" y2="42" />
              <line x1="66" y1="54" x2="58" y2="42" />
              <line x1="26" y1="42" x2="74" y2="42" opacity="0.7" />
              <line x1="42" y1="42" x2="58" y2="42" strokeWidth="1.5" />
            </motion.g>
            {/* Sparkle stars */}
            <motion.path 
              d="M20 20 L22 25 L27 27 L22 29 L20 34 L18 29 L13 27 L18 25 Z" fill="#fff0c2"
              animate={{ scale: [0.5, 1, 0.5], opacity: [0.3, 0.9, 0.3] }}
              transition={{ duration: 2.2, repeat: Infinity }}
            />
            <motion.path 
              d="M80 25 L81.5 28.5 L85 30 L81.5 31.5 L80 35 L78.5 31.5 L75 30 L78.5 28.5 Z" fill="#fff0c2"
              animate={{ scale: [0.5, 1, 0.5], opacity: [0.3, 0.9, 0.3] }}
              transition={{ duration: 2.2, repeat: Infinity, delay: 0.6 }}
            />
          </svg>
        )}

        {type === "necklace" && (
          <svg className="w-full h-full text-luxury-blue" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
            <motion.g
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              {/* Elegant curved neck chain */}
              <path d="M20 15 C30 50, 70 50, 80 15" strokeWidth="2.5" strokeDasharray="3 3" />
              <path d="M24 15 C32 45, 68 45, 76 15" strokeWidth="1" opacity="0.6" />
              
              {/* Custom Tanzanite teardrop clusters */}
              <polygon points="50,42 43,58 50,72 57,58" fill="rgba(112,0,255,0.2)" stroke="#7000ff" strokeWidth="2" />
              <circle cx="50" cy="42" r="3" fill="#00f0ff" />
              <circle cx="43" cy="58" r="2.5" fill="#fff0c2" />
              <circle cx="57" cy="58" r="2.5" fill="#fff0c2" />
            </motion.g>
          </svg>
        )}

        {type === "watch" && (
          <svg className="w-full h-full text-slate-300" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
            <motion.g
              animate={{ rotate: [0, 5, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "center center" }}
            >
              {/* Watch Case */}
              <circle cx="50" cy="50" r="34" strokeWidth="2.5" />
              <circle cx="50" cy="50" r="38" strokeWidth="0.8" opacity="0.5" />
              {/* Strap connection lugs */}
              <path d="M35 12 L65 12 L60 17 L40 17 Z" fill="rgba(255,255,255,0.05)" />
              <path d="M35 88 L65 88 L60 83 L40 83 Z" fill="rgba(255,255,255,0.05)" />
              
              {/* Tourbillon skeletal mechanical gear (spinning) */}
              <motion.circle 
                cx="50" cy="62" r="12" stroke="#e6c35c" strokeWidth="1" strokeDasharray="4 2"
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              />
              <circle cx="50" cy="62" r="3" fill="#7000ff" />
              
              {/* Watch hands */}
              <line x1="50" y1="50" x2="50" y2="28" strokeWidth="2" stroke="#ffffff" />
              <line x1="50" y1="50" x2="68" y2="50" strokeWidth="1.5" stroke="#00f0ff" />
            </motion.g>
          </svg>
        )}

        {type === "coat" && (
          <svg className="w-full h-full text-luxury-purple" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
            {/* Elegant Coat Outline */}
            <motion.g
              animate={{ scale: [0.98, 1.02, 0.98], y: [0, -3, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "center center" }}
            >
              {/* Collar & shoulders */}
              <path d="M22 25 L35 15 L50 22 L65 15 L78 25" strokeWidth="2" />
              {/* Body down to hem */}
              <path d="M28 25 L34 85 H66 L72 25" fill="rgba(255, 0, 127, 0.1)" strokeWidth="2" />
              {/* Lapels */}
              <path d="M35 15 L50 48 L65 15" strokeWidth="1.5" stroke="#ff007f" />
              {/* Belt lines */}
              <line x1="31" y1="52" x2="69" y2="52" strokeWidth="2" stroke="#e6c35c" />
              {/* Pocket flap cuts */}
              <line x1="32" y1="65" x2="42" y2="65" />
              <line x1="68" y1="65" x2="58" y2="65" />
            </motion.g>
          </svg>
        )}

        {type === "suit" && (
          <svg className="w-full h-full text-slate-400" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
            {/* Suit Jacket Silhouette */}
            <motion.g
              animate={{ y: [0, -2, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <path d="M22 22 L35 14 H65 L78 22 L72 80 H28 Z" fill="rgba(12, 13, 33, 0.8)" strokeWidth="2" />
              {/* Deep V Collar line */}
              <path d="M35 14 L50 50 L65 14" strokeWidth="1.5" stroke="#7000ff" />
              {/* Tie inside */}
              <polygon points="48,22 52,22 54,42 50,48 46,42" fill="#e6c35c" stroke="none" />
              {/* Biometric Sensor Pulse on Lapel */}
              <motion.circle 
                cx="33" cy="28" r="2" fill="#00f0ff"
                animate={{ scale: [1, 2.5, 1], opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.g>
          </svg>
        )}

        {type === "sneakers" && (
          <svg className="w-full h-full text-luxury-blue" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
            {/* High-Tech Sneakers Outline */}
            <motion.g
              animate={{ y: [0, -6, 0], rotate: [0, -3, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "center center" }}
            >
              {/* Body profile */}
              <path d="M12 60 L24 35 L42 32 L64 45 L85 58 L88 72 H16 L12 60 Z" strokeWidth="2" />
              {/* Premium Sole cushion lattice structure */}
              <path d="M14 72 H88 V78 C80 81, 70 81, 60 78 C50 75, 25 75, 14 78 Z" fill="rgba(112,0,255,0.15)" strokeWidth="1.5" stroke="#7000ff" />
              {/* OLED glowing strips */}
              <motion.path 
                d="M32 44 Q50 52 76 63" 
                stroke="#00f0ff" strokeWidth="2"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 2.2, repeat: Infinity }}
              />
              {/* Dynamic Lacing loops */}
              <line x1="38" y1="36" x2="48" y2="44" />
              <line x1="43" y1="34" x2="53" y2="42" />
            </motion.g>
          </svg>
        )}
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------
// MAIN EXPORTED DETAIL MODAL
// ----------------------------------------------------------------------
export default function ProductDetailModal({ categoryId, isOpen, onClose, initialProductIndex = 0 }) {
  const [activeTab, setActiveTab] = useState(0);

  // Reset active tab to initialProductIndex when modal opens or when category changes
  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialProductIndex);
    }
  }, [categoryId, isOpen, initialProductIndex]);

  // Handle body scroll locking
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

  if (!categoryId || !productsData[categoryId]) return null;

  const categoryProducts = productsData[categoryId];
  const activeProduct = categoryProducts[activeTab];

  // WhatsApp click handler
  const handleWhatsAppInquiry = () => {
    const number = '919505028143'; // WhatsApp number provided: 7036356681
    const text = `Hello Anil Mobiles! I am browsing your premium website showroom and would like to inquire about customized pricing, availability, and delivery options for the:
*${activeProduct.name}* (${activeProduct.price}) in the ${categoryId.toUpperCase()} collection.

Thank you!`;
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/${number}?text=${encoded}`, '_blank');
  };

  // Dialer click handler
  const handleCallInquiry = () => {
    window.open('tel:+919505028143', '_self'); // Call number provided: 9618229777
  };

  if (typeof window === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 md:p-6 overflow-y-auto">
          {/* Transparent blur backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            onClick={onClose}
            className="absolute inset-0 bg-luxury-black/90 backdrop-blur-xl"
          />

          {/* Modal Panel Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.93, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.93, y: 35 }}
            transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
            className="glass-panel w-full max-w-5xl rounded-3xl overflow-hidden border border-white/10 flex flex-col lg:flex-row relative my-auto h-auto max-h-[90vh] lg:max-h-[580px] lg:h-[580px] shadow-2xl z-10"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 p-2.5 rounded-full border border-white/10 bg-white/3 text-slate-400 hover:text-white hover:border-white/30 hover:bg-white/10 transition-all duration-300 hover:scale-110 z-50 cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Left Column: Product Image / Visual (Lg: 50% width) */}
            <div className="w-full lg:w-1/2 relative overflow-hidden border-b lg:border-b-0 lg:border-r border-white/5 min-h-[300px] lg:min-h-full flex flex-col">
              {activeProduct.image ? (
                <>
                  {/* Full-bleed product image */}
                  <img
                    src={activeProduct.image}
                    alt={activeProduct.name}
                    className="absolute inset-0 w-full h-full object-cover"
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  />
                  {/* Top fade for label readability */}
                  <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/70 to-transparent pointer-events-none z-10" />
                  {/* Bottom fade for tagline readability */}
                  <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/85 to-transparent pointer-events-none z-10" />
                </>
              ) : (
                /* Fallback dark background for SVG visuals */
                <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-luxury-navy to-slate-950">
                  <div className="absolute inset-0 bg-noise opacity-5 pointer-events-none" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(112,0,255,0.06)_0%,transparent_70%)] pointer-events-none" />
                </div>
              )}

              {/* TOP LABELS — always shown above image */}
              <div className="relative z-20 flex justify-between items-start p-6">
                <span className="text-[9px] font-mono tracking-[0.25em] text-slate-300 uppercase drop-shadow">
                  ANIL MOBILES SHOWROOM
                </span>
                <span className="flex items-center space-x-1 text-[9px] font-mono tracking-[0.2em] text-luxury-gold uppercase drop-shadow">
                  <Sparkles className="w-3 h-3 text-luxury-gold animate-pulse" />
                  <span>VIP ASSET</span>
                </span>
              </div>

              {/* SVG visual centered (only when no image) */}
              {!activeProduct.image && (
                <div className="flex-1 flex items-center justify-center">
                  <ProductVisual
                    type={activeProduct.visualType}
                    colorClass={activeProduct.visualColor}
                  />
                </div>
              )}

              {/* BOTTOM TAGLINES — always shown above image */}
              <div className="relative z-20 mt-auto p-6 text-center">
                <p className="text-[10px] font-mono tracking-[0.3em] text-luxury-blue uppercase mb-1 drop-shadow">
                  SPECIFICATION MODEL
                </p>
                <h4 className="font-display font-medium text-xs text-slate-200 uppercase tracking-widest drop-shadow">
                  {activeProduct.tagline}
                </h4>
              </div>
            </div>

            {/* Right Column: Descriptions & Details Form (Lg: 50% width) */}
            <div className="w-full lg:w-1/2 p-8 md:p-12 flex flex-col justify-between overflow-y-auto bg-luxury-dark/95 min-h-[400px] lg:min-h-full no-scrollbar">
              
              {/* Core content block */}
              <div>
                {/* Horizontal Product Tabs */}
                <div className="flex border-b border-white/5 pb-4 mb-6 gap-2 overflow-x-auto no-scrollbar">
                  {categoryProducts.map((prod, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveTab(idx)}
                      className={`px-4 py-2 text-[10px] md:text-xs font-display tracking-widest font-bold uppercase rounded-full cursor-pointer transition-all duration-300 shrink-0 ${
                        activeTab === idx
                          ? 'bg-gradient-to-r from-luxury-blue to-luxury-purple text-white shadow-md'
                          : 'border border-white/5 text-slate-400 hover:text-white hover:bg-white/3'
                      }`}
                    >
                      {prod.name}
                    </button>
                  ))}
                </div>

                {/* Category Header */}
                <span className="text-[10px] font-mono tracking-[0.3em] text-luxury-gold uppercase block mb-1">
                  VIP DIRECT SELECTION
                </span>
                
                {/* Product Title & Pricing */}
                <h3 className="text-2xl md:text-3xl font-display font-bold text-white tracking-wide uppercase mb-2">
                  {activeProduct.name}
                </h3>
                <div className="flex items-center space-x-3 mb-4">
                  {activeProduct.originalPrice && (
                    <span className="text-sm font-mono text-slate-500 line-through">
                      {activeProduct.originalPrice}
                    </span>
                  )}
                  <div className="text-lg md:text-xl font-mono text-luxury-blue font-semibold tracking-wider">
                    {activeProduct.price}
                  </div>
                </div>

                {/* Text Description */}
                <p className="text-slate-300 text-sm font-light leading-relaxed mb-6 tracking-wide">
                  {activeProduct.description}
                </p>

                {/* Specifications Grid */}
                <h4 className="text-[10px] font-mono tracking-[0.25em] text-slate-400 uppercase mb-3 border-b border-white/5 pb-2">
                  TECHNICAL SPECIFICATIONS
                </h4>
                <div className="grid grid-cols-1 gap-3.5 mb-8">
                  {activeProduct.specs.map((spec, sidx) => (
                    <div key={sidx} className="flex justify-between items-center text-xs border-b border-white/3 pb-2 last:border-b-0">
                      <span className="text-slate-400 font-light tracking-wide">{spec.label}</span>
                      <span className="text-white font-medium tracking-wide text-right">{spec.val}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Call to Actions (Inquire Buttons) */}
              <div className="flex flex-col sm:flex-row gap-4 mt-auto pt-6 border-t border-white/5">
                {/* WhatsApp Inquiry */}
                <button
                  onClick={handleWhatsAppInquiry}
                  className="btn-sweep w-full py-3.5 rounded-full bg-gradient-to-r from-emerald-500 via-teal-600 to-emerald-500 bg-[length:200%_auto] hover:bg-right text-white font-bold text-xs uppercase tracking-[0.2em] flex items-center justify-center space-x-2 shadow-[0_0_15px_rgba(16,185,129,0.25)] hover:shadow-[0_0_25px_rgba(16,185,129,0.4)] transition-all duration-300 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>WhatsApp Inquiry</span>
                </button>

                {/* Phone Dialer */}
                <button
                  onClick={handleCallInquiry}
                  className="btn-sweep w-full py-3.5 rounded-full border border-white/10 hover:border-luxury-gold text-slate-300 hover:text-luxury-gold font-bold text-xs uppercase tracking-[0.2em] flex items-center justify-center space-x-2 bg-white/3 hover:bg-luxury-gold/5 transition-colors duration-300 cursor-pointer"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Showroom</span>
                </button>
              </div>

            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
