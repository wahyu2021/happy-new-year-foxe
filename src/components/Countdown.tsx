'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface CountdownProps {
  onComplete: () => void;
}

const Countdown: React.FC<CountdownProps> = ({ onComplete }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    // Set target date: January 1, 2026 00:00:00
    const targetDate = new Date('2026-01-01T00:00:00');

    const interval = setInterval(() => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference <= 0) {
        clearInterval(interval);
        onComplete();
      } else {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / 1000 / 60) % 60);
        const seconds = Math.floor((difference / 1000) % 60);

        setTimeLeft({ days, hours, minutes, seconds });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-8 justify-center items-center text-white w-full max-w-3xl mx-auto">
      {Object.entries(timeLeft).map(([unit, value], index) => (
        <motion.div 
          key={unit}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="flex flex-col items-center group w-full"
        >
          {/* Glass Card - Fluid Width */}
          <div className="relative w-full bg-white/5 backdrop-blur-md rounded-2xl py-6 md:py-8 border border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] group-hover:border-orange-500/30 transition-colors duration-500 flex flex-col items-center justify-center overflow-hidden">
             
             {/* Glowing Dot decoration */}
             <div className="absolute top-2 right-2 w-1.5 h-1.5 bg-white/30 rounded-full group-hover:bg-orange-400 group-hover:shadow-[0_0_10px_orange] transition-all" />

             {/* Number */}
             <span className="block text-4xl md:text-6xl font-serif font-bold text-center bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent group-hover:from-orange-200 group-hover:to-orange-500 transition-all duration-500 leading-none">
               {String(value).padStart(2, '0')}
             </span>
          </div>
          
          {/* Label */}
          <span className="mt-3 text-[10px] md:text-sm uppercase tracking-[0.2em] text-gray-400 font-light group-hover:text-white transition-colors">
            {unit === 'days' ? 'Hari' : unit === 'hours' ? 'Jam' : unit === 'minutes' ? 'Menit' : 'Detik'}
          </span>
        </motion.div>
      ))}
    </div>
  );
};

export default Countdown;