import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sparkles, Sun, Moon } from 'lucide-react';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Mobiles', href: '/mobiles' },
  { name: 'Electronics', href: '/electronics' },
  { name: 'Furniture', href: '/furniture' },
  { name: 'Jewellery', href: '/jewellery' },
  { name: 'Fashion', href: '/fashion' },
  { name: 'Contact', href: '/contact' },
];

export default function Navbar({ isLightTheme, toggleTheme }) {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);

  // Nav click handler that handles smooth scrolling if we are on the homepage
  // or triggers react-router-dom navigation if we are on another route
  const handleNavClick = (e, href) => {
    const isHomepage = location.pathname === '/';
    
    if (href.startsWith('/#') && isHomepage) {
      e.preventDefault();
      setIsOpen(false);
      const hashId = href.split('#')[1];
      const targetElement = document.getElementById(hashId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
    } else if (href === '/' && isHomepage) {
      e.preventDefault();
      setIsOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setIsOpen(false);
    }
  };

  const ThemeToggle = () => (
    <button
      onClick={toggleTheme}
      className={`p-2.5 rounded-full transition-all duration-300 focus:outline-none cursor-pointer border hover:scale-105 active:scale-95 ${
        isLightTheme 
          ? 'border-amber-900/10 text-amber-950 bg-white/40 hover:bg-amber-900/10 shadow-sm' 
          : 'border-white/5 text-slate-300 bg-black/10 hover:bg-white/10 hover:text-white shadow-[0_0_15px_rgba(0,0,0,0.2)]'
      }`}
      aria-label="Toggle Theme"
      id="theme-toggle-btn"
    >
      <div className="relative w-4 h-4 flex items-center justify-center">
        <AnimatePresence mode="wait" initial={false}>
          {isLightTheme ? (
            <motion.div
              key="sun"
              initial={{ rotate: -90, scale: 0, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={{ rotate: 90, scale: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="absolute"
            >
              <Sun className="w-4 h-4 text-luxury-gold stroke-[2.5]" />
            </motion.div>
          ) : (
            <motion.div
              key="moon"
              initial={{ rotate: 90, scale: 0, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={{ rotate: -90, scale: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="absolute"
            >
              <Moon className="w-4 h-4 text-luxury-blue stroke-[2.5]" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </button>
  );

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: [0.25, 1, 0.5, 1], delay: 1.5 }}
        className={`fixed top-0 left-0 w-full z-[1000] glass-panel backdrop-blur-md px-6 md:px-12 py-4 flex items-center justify-between transition-all duration-300 ${
          isLightTheme 
            ? 'bg-white/40 border-b border-amber-900/10 text-amber-950 shadow-sm' 
            : 'bg-black/10 border-b border-white/5 text-white'
        }`}
      >
        {/* Glowing Logo */}
        <Link 
          to="/" 
          onClick={(e) => handleNavClick(e, '/')}
          className="relative flex items-center space-x-2 group"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-luxury-blue to-luxury-purple flex items-center justify-center font-display font-bold text-sm text-white shadow-[0_0_15px_rgba(0,240,255,0.4)] group-hover:scale-115 transition-transform duration-300">
            T
          </div>
          <span className={`font-display font-extrabold text-lg md:text-xl tracking-[0.15em] transition-colors duration-300 ${
            isLightTheme ? 'text-amber-950' : 'text-white group-hover:text-luxury-blue'
          }`}>
            TEJA<span className="text-luxury-gold ml-1.5 font-normal tracking-[0.1em]">DIGITALS</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center lg:space-x-5 xl:space-x-8">
          {navLinks.map((link, index) => (
            <Link
              key={link.name}
              to={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`relative py-2 text-xs font-semibold tracking-[0.2em] uppercase transition-colors duration-300 ${
                isLightTheme 
                  ? 'text-amber-900/80 hover:text-amber-950' 
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {link.name}
              
              {/* Shared Layout Hover Glow Underbar */}
              {hoveredIndex === index && (
                <motion.div
                  layoutId="navHoverOutline"
                  className={`absolute bottom-0 left-0 w-full h-[2px] shadow-[0_0_8px_rgba(0,240,255,0.8)] ${
                    isLightTheme
                      ? 'bg-gradient-to-r from-luxury-gold to-amber-600'
                      : 'bg-gradient-to-r from-luxury-blue via-luxury-purple to-luxury-gold'
                  }`}
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              )}
            </Link>
          ))}
        </div>

        {/* Desktop CTA Button & Theme Toggle */}
        <div className="hidden lg:flex items-center space-x-6">
          <ThemeToggle />
          <div className="relative group">
            {/* Highly attractive pulsating glow backdrop overlay */}
            <span className="absolute -inset-0.5 rounded-full bg-gradient-to-r from-luxury-gold via-amber-500 to-yellow-400 opacity-80 blur-[8px] group-hover:blur-[12px] animate-pulse transition-all duration-300" />
            
            <Link
              to="/offers"
              className={`relative px-6 py-2 rounded-full font-bold text-xs tracking-[0.25em] uppercase flex items-center space-x-2 transition-all duration-300 border cursor-pointer hover:scale-105 active:scale-98 ${
                isLightTheme
                  ? 'border-amber-900/30 text-amber-950 bg-white'
                  : 'border-luxury-gold/50 text-white bg-black'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-luxury-gold animate-pulse" />
              <span>Offers</span>
            </Link>
          </div>
        </div>

        {/* Mobile Hamburger Menu & Theme Toggle */}
        <div className="flex items-center space-x-3 lg:hidden relative z-50">
          <ThemeToggle />
          <button
            onClick={toggleMenu}
            className={`p-2 focus:outline-none ${
              isLightTheme ? 'text-amber-950' : 'text-slate-300 hover:text-white'
            }`}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className={`fixed inset-0 z-[1001] lg:hidden flex flex-col justify-center items-center backdrop-blur-2xl px-6 ${
              isLightTheme ? 'bg-[#FAF6EE]/95 text-amber-950' : 'bg-luxury-black/95 text-white'
            }`}
          >
            {/* Background glowing gradients inside drawer */}
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-64 h-64 bg-luxury-purple/5 rounded-full blur-[80px] pointer-events-none" />
            <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-64 h-64 bg-luxury-blue/5 rounded-full blur-[80px] pointer-events-none" />

            <div className="flex flex-col space-y-6 text-center z-10">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.5 }}
                >
                  <Link
                    to={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`text-xl md:text-2xl font-display font-bold tracking-[0.2em] uppercase block transition-colors duration-300 ${
                      isLightTheme ? 'text-amber-900 hover:text-amber-950' : 'text-slate-300 hover:text-luxury-blue'
                    }`}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.05, duration: 0.5 }}
                className="mt-4 w-full"
              >
                <Link
                  to="/offers"
                  onClick={() => setIsOpen(false)}
                  className={`w-full px-8 py-3 rounded-full text-sm font-bold tracking-[0.2em] uppercase block text-center transition-all duration-300 cursor-pointer ${
                    isLightTheme
                      ? 'bg-gradient-to-r from-luxury-gold to-amber-600 text-white shadow-md shadow-luxury-gold/30'
                      : 'bg-gradient-to-r from-luxury-blue to-luxury-purple text-white shadow-[0_0_20px_rgba(112,0,255,0.4)]'
                  }`}
                >
                  ACTIVE OFFERS ✦
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
