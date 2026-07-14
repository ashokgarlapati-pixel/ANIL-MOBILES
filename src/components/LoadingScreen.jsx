import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    // Smooth progress simulation (guarantees a premium experience even if assets load instantly)
    const duration = 2500; // 2.5 seconds
    const intervalTime = 20;
    const step = 100 / (duration / intervalTime);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + step;
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(() => setIsFinished(true), 500); // Wait a bit at 100% for impact
          return 100;
        }
        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  // When exit animation finishes, call parent callback to enable scrolling/homepage interactivity
  const handleExitComplete = () => {
    if (onComplete) onComplete();
  };

  return (
    <AnimatePresence onExitComplete={handleExitComplete}>
      {!isFinished && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0,
            y: '-100vh',
            transition: { 
              duration: 1.2, 
              ease: [0.76, 0, 0.24, 1], // Custom luxury cubic-bezier (Expo)
              delay: 0.2
            } 
          }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-luxury-black overflow-hidden"
        >
          {/* Subtle moving radial glowing background behind the logo */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(112,0,ff,0.08)_0%,rgba(3,3,5,1)_60%)] pointer-events-none" />
          
          {/* Floating animated subtle grid lines */}
          <div className="absolute inset-0 bg-noise opacity-5 pointer-events-none" />

          {/* Core Content Container */}
          <div className="relative flex flex-col items-center max-w-md px-6 text-center">
            
            {/* Animated Futuristic Logo */}
            <div className="relative w-40 h-40 mb-8 flex items-center justify-center">
              
              {/* Outer Glowing Holographic Circle */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 border border-dashed border-luxury-blue/30 rounded-full"
              />
              
              {/* Secondary Glowing Gold Ring */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-4 border border-luxury-gold/20 rounded-full"
              />

              {/* Interlocking T & D SVG Path Animation */}
              <svg
                width="70"
                height="70"
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="relative z-10 drop-shadow-[0_0_15px_rgba(0,240,255,0.4)]"
              >
                {/* The "A" Path */}
                <motion.path
                  d="M20 75 L50 25 L80 75 M30 58 H70"
                  stroke="#00f0ff"
                  strokeWidth="6"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 1.8, ease: "easeInOut" }}
                />
                {/* The "M" Path */}
                <motion.path
                  d="M30 70 L30 35 L50 60 L70 35 L70 70"
                  stroke="#e6c35c"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.9 }}
                  transition={{ duration: 2.2, ease: "easeInOut", delay: 0.3 }}
                />
              </svg>
            </div>

            {/* Title Text */}
            <motion.h1
              initial={{ letterSpacing: '0.1em', opacity: 0, y: 20 }}
              animate={{ letterSpacing: '0.25em', opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="font-display font-bold text-2xl md:text-3xl text-white mb-2"
            >
              ANIL MOBILES
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="text-xs text-slate-400 tracking-[0.4em] uppercase mb-12"
            >
              Premium Mobiles & Electronics
            </motion.p>

            {/* Elegant Progress Track */}
            <div className="relative w-64 h-[2px] bg-white/10 rounded-full overflow-hidden mb-4">
              <motion.div
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-luxury-blue via-luxury-purple to-luxury-gold"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Percentage & Status Details */}
            <div className="w-64 flex justify-between items-center text-[10px] font-mono tracking-widest text-slate-400">
              <motion.span
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                {progress < 40 
                  ? 'BOOTING ENGINE...' 
                  : progress < 80 
                    ? 'INITIALIZING 3D WORLD...' 
                    : 'CALIBRATING LIGHTING...'}
              </motion.span>
              <span className="text-luxury-blue font-bold">
                {Math.round(progress)}%
              </span>
            </div>
          </div>
          
          {/* Subtle particle bursts in the background (Framer Motion) */}
          <div className="absolute bottom-10 flex space-x-1 justify-center items-center opacity-30 text-[9px] font-mono tracking-widest text-slate-500">
            <span>SECURE ENCRYPTED CHANNEL</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
