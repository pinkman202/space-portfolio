import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Download, Send, Code, Compass, Terminal, ChevronDown } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Hero() {
  // Typewriter effect state
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(120);

  useEffect(() => {
    const currentFullText = personalInfo.titles[currentTitleIndex];

    const timer = setTimeout(() => {
      if (!isDeleting) {
        // Typing forward
        setDisplayedText(currentFullText.substring(0, displayedText.length + 1));
        if (displayedText.length + 1 === currentFullText.length) {
          // Pause before deleting
          setTypingSpeed(1800);
          setIsDeleting(true);
        } else {
          setTypingSpeed(80 + Math.random() * 40);
        }
      } else {
        // Deleting backward
        setDisplayedText(currentFullText.substring(0, displayedText.length - 1));
        if (displayedText.length - 1 === 0) {
          setIsDeleting(false);
          setCurrentTitleIndex((prev) => (prev + 1) % personalInfo.titles.length);
          setTypingSpeed(400);
        } else {
          setTypingSpeed(45);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, currentTitleIndex, typingSpeed]);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-4 overflow-hidden">
      <div className="container max-w-6xl mx-auto relative z-10 flex flex-col items-center text-center">
        
        {/* Cosmic Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6
            bg-[#0b1329]/80 border border-[#2c67ed]/50 text-cyan-300 text-xs sm:text-sm font-medium
            shadow-[0_0_20px_rgba(44,103,237,0.35)] backdrop-blur-md"
        >
          <Sparkles className="w-4 h-4 text-cyan-400 animate-spin-slow" />
          <span>Selamat Datang di Galaksi Digital Saya</span>
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]" />
        </motion.div>

        {/* Small Intro Greeting */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-base sm:text-xl text-slate-400 font-mono tracking-wider mb-2"
        >
          &lt;Halo, Dunia! /&gt; Nama saya
        </motion.p>

        {/* Big Name with Cosmic Gradient */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight mb-4"
        >
          <span className="text-white drop-shadow-md">
            {personalInfo.name.split(' ')[0]}{' '}
          </span>
          <span className="bg-gradient-to-r from-blue-400 via-[#2c67ed] to-cyan-300 bg-clip-text text-transparent text-glow-blue">
            {personalInfo.name.split(' ').slice(1).join(' ')}
          </span>
        </motion.h1>

        {/* Typewriter Dynamic Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="h-12 sm:h-16 flex items-center justify-center mb-6"
        >
          <div className="flex items-center gap-2 text-2xl sm:text-4xl md:text-5xl font-extrabold">
            <span className="text-slate-400 font-light">Seorang</span>
            <span className="text-cyan-300 border-b-2 border-[#2c67ed] pb-1 text-glow-cyan font-mono">
              {displayedText}
            </span>
            <span className="w-1 sm:w-1.5 h-7 sm:h-9 bg-[#2c67ed] animate-pulse inline-block shadow-[0_0_10px_#2c67ed]" />
          </div>
        </motion.div>

        {/* Bio Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="max-w-2xl text-slate-300 text-sm sm:text-base md:text-lg leading-relaxed mb-10 text-center font-normal"
        >
          {personalInfo.bioIntro} Sedang aktif mempelajari fondasi dasar pemrograman web menggunakan{' '}
          <span className="text-white font-semibold underline decoration-[#2c67ed] decoration-2 underline-offset-4">HTML</span>,{' '}
          <span className="text-white font-semibold underline decoration-cyan-400 decoration-2 underline-offset-4">CSS</span>, dan{' '}
          <span className="text-white font-semibold underline decoration-yellow-400 decoration-2 underline-offset-4">JavaScript</span>.
        </motion.p>

        {/* Action CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-16"
        >
          {/* Primary View Portfolio Button */}
          <a
            href="#portfolio"
            className="group relative inline-flex items-center gap-2.5 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full font-semibold text-sm sm:text-base text-white
              bg-gradient-to-r from-[#2c67ed] via-blue-600 to-[#1e40af]
              shadow-[0_0_25px_rgba(44,103,237,0.55)] hover:shadow-[0_0_40px_rgba(44,103,237,0.85)]
              hover:scale-105 active:scale-95 transition-all duration-300"
          >
            <span>Jelajahi Portfolio</span>
            <ArrowRight className="w-4 h-4 text-cyan-200 transition-transform group-hover:translate-x-1" />
            <div className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:opacity-10 transition-opacity" />
          </a>

          {/* Secondary Contact Button */}
          <a
            href="#contact"
            className="inline-flex items-center gap-2.5 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full font-semibold text-sm sm:text-base text-slate-200
              bg-[#0a1128]/70 hover:bg-[#0f1b3e] border border-[#2c67ed]/40 hover:border-[#2c67ed]
              shadow-[0_0_15px_rgba(44,103,237,0.2)] hover:shadow-[0_0_25px_rgba(44,103,237,0.45)]
              hover:scale-105 active:scale-95 transition-all duration-300 backdrop-blur-md"
          >
            <Send className="w-4 h-4 text-[#2c67ed]" />
            <span>Hubungi Saya</span>
          </a>

          {/* CV Download / Preview Button */}
          <a
            href="#about"
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full font-medium text-xs sm:text-sm text-slate-400 hover:text-white
              bg-slate-900/40 hover:bg-slate-800/60 border border-slate-800 hover:border-slate-700
              transition-all duration-200 backdrop-blur-sm"
          >
            <Download className="w-4 h-4 text-cyan-400" />
            <span>Lihat Profil Lengkap</span>
          </a>
        </motion.div>

        {/* Floating Mini Widgets / Cosmic Accents */}
        <div className="w-full max-w-4xl grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-800/60">
          <motion.div
            whileHover={{ y: -4, borderColor: '#2c67ed' }}
            className="p-4 rounded-2xl bg-[#090f22]/60 border border-slate-800/80 backdrop-blur-md flex items-center gap-3.5 shadow-lg transition-all"
          >
            <div className="p-2.5 rounded-xl bg-[#2c67ed]/15 border border-[#2c67ed]/30 text-[#2c67ed]">
              <Code className="w-5 h-5 text-cyan-300" />
            </div>
            <div className="text-left">
              <p className="text-xs text-slate-400 font-mono">Spesialisasi</p>
              <p className="text-sm font-semibold text-white">Frontend & UI/UX</p>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ y: -4, borderColor: '#2c67ed' }}
            className="p-4 rounded-2xl bg-[#090f22]/60 border border-slate-800/80 backdrop-blur-md flex items-center gap-3.5 shadow-lg transition-all"
          >
            <div className="p-2.5 rounded-xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-400">
              <Compass className="w-5 h-5 text-cyan-300" />
            </div>
            <div className="text-left">
              <p className="text-xs text-slate-400 font-mono">Domisili</p>
              <p className="text-sm font-semibold text-white">{personalInfo.location}</p>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ y: -4, borderColor: '#2c67ed' }}
            className="p-4 rounded-2xl bg-[#090f22]/60 border border-slate-800/80 backdrop-blur-md flex items-center gap-3.5 shadow-lg transition-all"
          >
            <div className="p-2.5 rounded-xl bg-purple-500/15 border border-purple-500/30 text-purple-400">
              <Terminal className="w-5 h-5 text-purple-300" />
            </div>
            <div className="text-left">
              <p className="text-xs text-slate-400 font-mono">Status Karir</p>
              <p className="text-sm font-semibold text-emerald-400 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
                Open for Hire
              </p>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="mt-14 flex flex-col items-center gap-1 text-slate-500 hover:text-cyan-400 transition-colors cursor-pointer"
          onClick={() => {
            document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          <span className="text-xs font-mono tracking-widest uppercase">Scroll Down</span>
          <ChevronDown className="w-4 h-4 text-[#2c67ed]" />
        </motion.div>

      </div>
    </section>
  );
}
