import React, { useState, useEffect } from 'react';
import { Clock, CheckCircle, AlertTriangle } from 'lucide-react';

const schedule = [
  { day: 'Monday', hours: '10:00 AM — 8:00 PM', index: 1 },
  { day: 'Tuesday', hours: '10:00 AM — 8:00 PM', index: 2 },
  { day: 'Wednesday', hours: '10:00 AM — 8:00 PM', index: 3 },
  { day: 'Thursday', hours: '10:00 AM — 8:00 PM', index: 4 },
  { day: 'Friday', hours: '10:00 AM — 8:00 PM', index: 5 },
  { day: 'Saturday', hours: '10:00 AM — 8:00 PM', index: 6 },
  { day: 'Sunday', hours: '11:00 AM — 6:00 PM', index: 0 },
];

export default function BusinessHoursCard() {
  const [currentDay, setCurrentDay] = useState(-1);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const checkStatus = () => {
      const now = new Date();
      const day = now.getDay(); // 0: Sunday, 1: Mon, etc.
      const hrs = now.getHours();
      const mins = now.getMinutes();
      const decTime = hrs + mins / 60;

      setCurrentDay(day);

      if (day === 0) {
        // Sunday: 11am to 6pm
        setIsOpen(decTime >= 11 && decTime < 18);
      } else {
        // Monday-Saturday: 10am to 8pm
        setIsOpen(decTime >= 10 && decTime < 20);
      }
    };

    checkStatus();
    const interval = setInterval(checkStatus, 60000); // Check every minute
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-8 px-6 md:px-12 max-w-4xl mx-auto z-10 relative">
      
      {/* Glow Boarder Animation style */}
      <style>{`
        @keyframes clock-spin-slow {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .clock-spin {
          animation: clock-spin-slow 12s linear infinite;
        }
      `}</style>

      {/* Glass Hours Card */}
      <div className="glass-panel p-8 md:p-12 rounded-3xl border border-white/5 bg-white/[0.01] shadow-2xl relative overflow-hidden">
        
        {/* Glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500/5 rounded-full blur-[100px] pointer-events-none" />

        {/* Card Header: Clock Icon and Status badge */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 border-b border-white/5 pb-8 mb-8">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-sky-400">
              <Clock className="w-6 h-6 clock-spin" />
            </div>
            <div className="text-left">
              <h3 className="font-display font-extrabold text-xl text-white uppercase tracking-wider">
                Business Hours
              </h3>
              <p className="text-slate-400 font-sans text-xs font-light">
                Plan your showroom visit or schedule consultation sessions
              </p>
            </div>
          </div>

          {/* Dynamic Status Badge */}
          <div className="shrink-0">
            {isOpen ? (
              <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.25)]">
                <CheckCircle className="w-4 h-4" />
                <span className="text-[10px] font-sans font-extrabold tracking-[0.2em] uppercase">Open Now</span>
              </div>
            ) : (
              <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-400 shadow-[0_0_15px_rgba(244,63,94,0.15)]">
                <AlertTriangle className="w-4 h-4" />
                <span className="text-[10px] font-sans font-extrabold tracking-[0.2em] uppercase">Closed Now</span>
              </div>
            )}
          </div>
        </div>

        {/* Schedule List */}
        <div className="flex flex-col space-y-4">
          {schedule.map((item) => {
            const isToday = currentDay === item.index;
            return (
              <div
                key={item.day}
                className={`flex flex-col sm:flex-row justify-between items-center p-4 rounded-2xl border transition-all duration-300 ${
                  isToday 
                    ? 'border-sky-500/35 bg-sky-500/5 shadow-[0_0_15px_rgba(14,165,233,0.1)] text-white' 
                    : 'border-white/0 bg-transparent text-slate-400 hover:bg-white/[0.01]'
                }`}
              >
                {/* Day name */}
                <div className="flex items-center space-x-3 mb-2 sm:mb-0">
                  <Clock className={`w-4 h-4 ${isToday ? 'text-sky-400' : 'text-slate-500'}`} />
                  <span className={`font-sans text-sm ${isToday ? 'font-bold' : 'font-light'}`}>
                    {item.day}
                  </span>
                  {isToday && (
                    <span className="text-[9px] font-mono font-extrabold text-sky-300 bg-sky-500/15 border border-sky-500/25 px-2 py-0.5 rounded uppercase tracking-wider ml-2">
                      Today
                    </span>
                  )}
                </div>

                {/* Hours values */}
                <div className="font-mono text-sm tracking-wide">
                  {item.hours}
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
