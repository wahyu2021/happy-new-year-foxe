'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Fireworks from '@/components/Fireworks';
import Countdown from '@/components/Countdown';
import WishForm from '@/components/WishForm';
import Starfield from '@/components/Starfield';
import FloatingParticles from '@/components/FloatingParticles';
import IntroSequence from '@/components/IntroSequence';
import CursorTrail from '@/components/CursorTrail';
import AuroraBackground from '@/components/AuroraBackground';
import AIChat from '@/components/AIChat';
import { Play } from 'lucide-react';
import { useShake } from '@/hooks/useShake';

export default function Home() {
  const [stage, setStage] = useState<'start' | 'intro' | 'wish' | 'countdown' | 'celebration'>('start');
  const [userWish, setUserWish] = useState('');

  // SHAKE DETECTION
  const { requestPermission } = useShake(() => {
    // Logic saat digoyangkan:
    if (stage === 'countdown' || stage === 'intro') {
        setStage('celebration');
    }
  });

  // Cheat code: klik judul 3x untuk trigger tahun baru
  const [clickCount, setClickCount] = useState(0);
  const handleCheat = () => {
    setClickCount(c => c + 1);
    if (clickCount + 1 === 3) setStage('celebration');
  };

  const handleStart = () => {
    requestPermission(); // Minta izin sensor
    setStage('intro');
    
    // Intro berjalan 18 detik (estimasi 5 slide x 3.5s + buffer), lalu masuk ke FORM WISH
    setTimeout(() => {
        setStage(prev => prev === 'celebration' ? 'celebration' : 'wish');
    }, 19000); 
  };

  const handleWishSubmit = (wish: string) => {
      setUserWish(wish);
      setStage('countdown');
  };

  return (
    <main className="relative min-h-[100dvh] flex flex-col items-center justify-center overflow-x-hidden overflow-y-auto bg-black text-white selection:bg-orange-500/30 font-sans scroll-smooth">
      
      {/* Magic Cursor Effect */}
      <CursorTrail />

      {/* AI Chat Companion (Muncul setelah intro) */}
      {(stage !== 'start' && stage !== 'intro') && <AIChat userWish={userWish} />}

      {/* BACKGROUND LAYERS */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <AuroraBackground />
        
        {stage === 'intro' ? (
             <Starfield />
        ) : (
             <>
                {/* Gradient Background base */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900/50 via-black to-black" />
                
                <Starfield />
                
                {/* Floating Particles (Dust/Magic Effect) */}
                <div className="absolute inset-0 opacity-60">
                    <FloatingParticles />
                </div>

                {/* Fireworks Layer - Dim during countdown, Bright during celebration */}
                <div className={`transition-opacity duration-2000 ${stage === 'celebration' ? 'opacity-100' : 'opacity-30'}`}>
                    <Fireworks />
                </div>
             </>
        )}
      </div>
      
      {/* Overlay Gradient for readability */}
      <div className="fixed inset-0 bg-black/30 z-0 pointer-events-none" />

      {/* CONTENT LAYERS */}
      <AnimatePresence mode="wait">
        
        {/* STAGE 1: START SCREEN */}
        {stage === 'start' && (
          <motion.div
            key="start"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
            className="z-10 flex flex-col items-center text-center space-y-10 px-6 w-full max-w-md"
          >
            <motion.h1 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
                className="font-serif text-3xl md:text-5xl text-white/90 tracking-widest leading-relaxed drop-shadow-lg"
            >
                Are you ready?
            </motion.h1>
            
            <motion.button
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.5, delay: 1 }}
                onClick={handleStart}
                className="group relative px-10 py-4 bg-white/5 backdrop-blur-sm border border-white/20 rounded-full flex items-center gap-4 hover:bg-white/10 transition-all shadow-[0_0_30px_rgba(255,255,255,0.05)]"
            >
                <span className="text-xs md:text-sm tracking-[0.2em] uppercase font-light text-gray-200">Start Journey</span>
                <Play size={14} className="fill-gray-200 text-gray-200" />
                <div className="absolute inset-0 rounded-full ring-1 ring-white/20 group-hover:ring-white/40 transition-all duration-500 animate-pulse" />
            </motion.button>
          </motion.div>
        )}

        {/* STAGE 2: INTRO SEQUENCE */}
        {stage === 'intro' && (
           <IntroSequence />
        )}

        {/* STAGE 3: WISH FORM (MANDATORY) */}
        {stage === 'wish' && (
            <motion.div
                key="wish"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
                transition={{ duration: 0.8 }}
                className="z-20 w-full max-w-md px-6"
            >
                <WishForm onSuccess={handleWishSubmit} />
            </motion.div>
        )}

        {/* STAGE 4: COUNTDOWN (WITH WISH DISPLAY) */}
        {stage === 'countdown' && (
          <motion.div
            key="countdown"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
            transition={{ duration: 1 }}
            className="z-10 w-full max-w-4xl px-4 flex flex-col items-center text-center space-y-10 md:space-y-12 cursor-pointer"
            onClick={() => setStage('celebration')} // Fallback Tap
          >
            <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1 }}
            >
                <h2 
                    onClick={handleCheat}
                    className="font-serif text-xl md:text-4xl text-gray-300 tracking-widest hover:text-white transition-colors duration-500 cursor-default"
                >
                    JOURNEY TO 2026
                </h2>
                <div className="w-16 md:w-24 h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent mx-auto mt-4" />
            </motion.div>

            <Countdown onComplete={() => setStage('celebration')} />

            {/* Display User Wish - Cinematic Style */}
            {userWish && (
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="mt-12 text-center px-6 relative z-10"
                >
                    <p className="text-[10px] md:text-xs uppercase tracking-[0.4em] text-orange-200/60 mb-6 font-light">
                        YOUR WISH FOR 2026
                    </p>
                    
                    <div className="relative inline-block max-w-2xl">
                        <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-px h-12 bg-gradient-to-b from-transparent via-white/20 to-transparent" />
                        
                        <p className="font-serif text-xl md:text-3xl text-white italic leading-relaxed tracking-wide drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]">
                            &quot;{userWish}&quot;
                        </p>
                    </div>
                </motion.div>
            )}
            
            <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 1 }}
                className="text-gray-500 font-light italic text-[10px] md:text-xs animate-pulse px-4 mt-8 md:mt-12 tracking-widest"
            >
                ( TAP SCREEN IF YOU CAN&apos;T WAIT )
            </motion.p>
          </motion.div>
        )}

        {/* STAGE 5: CELEBRATION */}
        {stage === 'celebration' && (
          <motion.div
            key="celebration"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2 }}
            className="z-10 w-full max-w-3xl px-6 flex flex-col items-center text-center space-y-8 md:space-y-12 py-12 md:py-20 pb-32 overflow-y-visible"
          >
            <motion.h1 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 30, duration: 2 }}
                className="font-serif text-4xl md:text-7xl font-bold bg-gradient-to-b from-orange-100 via-orange-300 to-orange-500 bg-clip-text text-transparent drop-shadow-[0_0_60px_rgba(234,88,12,0.5)] leading-tight py-4"
            >
                HAPPY <br className="md:hidden"/> NEW YEAR
            </motion.h1>

            <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="space-y-8 max-w-xl mx-auto backdrop-blur-sm bg-black/20 p-8 rounded-3xl border border-white/5 shadow-2xl"
            >
                <div className="space-y-2">
                    <p className="text-xl md:text-3xl text-white font-serif italic">
                        &quot;Akhirnya sampai di sini.&quot;
                    </p>
                </div>
                
                {/* Show wish again in celebration */}
                {userWish && (
                    <div className="py-6 border-t border-b border-white/10">
                         <p className="text-[10px] uppercase tracking-[0.3em] text-gray-500 mb-4">MENGINGAT KEMBALI HARAPANMU</p>
                        <p className="text-orange-100/90 font-serif text-lg md:text-xl italic">
                            &quot;{userWish}&quot;
                        </p>
                    </div>
                )}

                <p className="text-sm md:text-base text-gray-300 font-light leading-relaxed tracking-wide">
                    Apapun yang terjadi tahun depan, hadapi pelan-pelan ya.<br/> 
                    Dirimu hebat, dan dirimu gak sendirian.
                </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}