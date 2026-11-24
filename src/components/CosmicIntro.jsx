import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Rocket, Sparkles, FastForward } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function CosmicIntro({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('MEMPERSIAPKAN SISTEM KOSMIK...');
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // Progress counter simulation
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsDone(true);
            setTimeout(() => {
              if (onComplete) onComplete();
            }, 600);
          }, 300);
          return 100;
        }

        // Realistic variable speed loading
        const increment = Math.floor(Math.random() * 8) + 3;
        const next = Math.min(100, prev + increment);

        if (next < 35) {
          setStatusText('MENGHUBUNGKAN KE KOORDINAT KOSMIK...');
        } else if (next < 70) {
          setStatusText(`MEMUAT DATA ${personalInfo.shortName.toUpperCase()}.SPACE...`);
        } else if (next < 95) {
          setStatusText('MENYIAPKAN PENGALAMAN DIGITAL...');
        } else {
          setStatusText('WARP DRIVE SIAP! 🚀');
        }

        return next;
      });
    }, 60);

    return () => clearInterval(interval);
  }, [onComplete]);

  const handleSkip = () => {
    setIsDone(true);
    setTimeout(() => {
      if (onComplete) onComplete();
    }, 200);
  };

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0, 
            scale: 1.15,
            filter: 'blur(10px)',
            transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } 
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#030712] text-white overflow-hidden select-none"
        >
          {/* Hyperspace Radial Warp Light */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {/* Pulsing Core */}
            <motion.div
              animate={{ 
                scale: [1, 1.4, 1],
                opacity: [0.3, 0.6, 0.3]
              }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="w-[450px] h-[450px] rounded-full bg-gradient-to-tr from-[#2c67ed] via-[#38bdf8] to-purple-600 blur-[120px] opacity-40"
            />
          </div>

          {/* Skip Button Top Right */}
          <button
            onClick={handleSkip}
            className="absolute top-6 right-6 z-20 flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono text-slate-400 hover:text-cyan-300 bg-slate-900/60 border border-slate-800 hover:border-[#2c67ed]/60 transition-all backdrop-blur-md"
          >
            <span>Lewati</span>
            <FastForward className="w-3.5 h-3.5" />
          </button>

          {/* Central Reactor / Cosmic Ring */}
          <div className="relative z-10 flex flex-col items-center">
            
            {/* Outer Orbit Ring */}
            <div className="relative w-36 h-36 sm:w-44 sm:h-44 flex items-center justify-center mb-8">
              
              {/* Rotating Dashed Circle */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-full border-2 border-dashed border-[#2c67ed]/50 shadow-[0_0_20px_rgba(44,103,237,0.3)]"
              />

              {/* Counter-rotating Ring */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-3 rounded-full border border-cyan-400/30"
              />

              {/* Inner Glowing Core */}
              <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-tr from-[#0a1226] via-[#101e44] to-[#040817] border border-[#2c67ed] flex items-center justify-center shadow-[0_0_35px_rgba(44,103,237,0.6)]">
                <motion.div
                  animate={{ y: [-3, 3, -3] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                  className="flex flex-col items-center"
                >
                  <Rocket className="w-9 h-9 sm:w-11 sm:h-11 text-cyan-300 drop-shadow-[0_0_12px_#38bdf8]" />
                </motion.div>
              </div>

              {/* Orbiting Sparkle */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 pointer-events-none"
              >
                <div className="w-3 h-3 rounded-full bg-cyan-300 shadow-[0_0_10px_#38bdf8] -translate-y-1.5 mx-auto" />
              </motion.div>
            </div>

            {/* Brand Title */}
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-lg sm:text-2xl font-black tracking-widest text-white mb-2 flex items-center gap-2"
            >
              <span>{personalInfo.shortName.toUpperCase()}</span>
              <span className="text-[#2c67ed]">.SPACE</span>
            </motion.h2>

            {/* Percentage Counter */}
            <div className="font-mono text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-white text-glow-cyan mb-4">
              {progress}%
            </div>

            {/* Progress Bar */}
            <div className="w-56 sm:w-72 h-1.5 rounded-full bg-slate-900 border border-slate-800 overflow-hidden mb-4 shadow-inner">
              <motion.div
                className="h-full bg-gradient-to-r from-[#2c67ed] via-blue-500 to-cyan-400 shadow-[0_0_12px_#2c67ed]"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'easeOut' }}
              />
            </div>

            {/* Status Message */}
            <p className="text-xs font-mono text-slate-400 tracking-wider h-5 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-spin-slow" />
              <span>{statusText}</span>
            </p>
          </div>

          {/* Coordinate Watermark Bottom */}
          <div className="absolute bottom-6 font-mono text-[11px] text-slate-600 tracking-widest uppercase">
            SISTEM KOSMIK • {personalInfo.location} • 2026
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
