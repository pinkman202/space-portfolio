import React from 'react';
import { Rocket, ArrowUp, Heart, Github, Linkedin, Instagram, Twitter } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative pt-16 pb-12 px-4 sm:px-6 lg:px-8 border-t border-slate-800/80 bg-[#02050d]/90 backdrop-blur-xl z-10">
      <div className="container max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-10 border-b border-slate-800/60">
          
          {/* Brand Info */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left gap-2">
            <div className="flex items-center gap-2.5">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-tr from-[#2c67ed] to-cyan-400 p-[1.5px] shadow-[0_0_12px_rgba(44,103,237,0.7)]">
                <div className="w-full h-full rounded-full bg-[#070b19] flex items-center justify-center">
                  <Rocket className="w-4 h-4 text-cyan-300" />
                </div>
              </div>
              <span className="font-extrabold text-base tracking-wide text-white">
                {personalInfo.name}
                <span className="text-[#2c67ed]">.dev</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 max-w-sm">
              Junior Developer & Tech Enthusiast yang berdedikasi membangun pengalaman web masa depan dengan standar desain terbaik.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm font-medium text-slate-400">
            <a href="#home" className="hover:text-cyan-300 transition-colors">Beranda</a>
            <a href="#about" className="hover:text-cyan-300 transition-colors">Tentang</a>
            <a href="#portfolio" className="hover:text-cyan-300 transition-colors">Portfolio</a>
            <a href="#contact" className="hover:text-cyan-300 transition-colors">Kontak</a>
          </div>

          {/* Back to Top Button */}
          <div>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#090f22] border border-[#2c67ed]/40 text-xs font-semibold text-cyan-300 hover:text-white hover:border-[#2c67ed] shadow-[0_0_15px_rgba(44,103,237,0.25)] hover:shadow-[0_0_20px_rgba(44,103,237,0.5)] transition-all"
            >
              <span>Kembali ke Atas</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Bottom Credits & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 text-center sm:text-left">
          <p>
            &copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5 justify-center">
            <span>Ditenagai oleh energi kosmik</span>
            <span className="text-[#2c67ed] font-semibold">React + Tailwind + Framer Motion</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
