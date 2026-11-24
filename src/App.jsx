import React, { useState } from 'react';
import { motion } from 'framer-motion';
import CosmicIntro from './components/CosmicIntro';
import CosmicCursor from './components/CosmicCursor';
import CosmicBackground from './components/CosmicBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [introFinished, setIntroFinished] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#030712] text-slate-100 overflow-x-hidden selection:bg-[#2c67ed] selection:text-white">
      {/* Futuristic Cosmic Intro Loading Screen */}
      <CosmicIntro onComplete={() => setIntroFinished(true)} />

      {/* Interactive Starlight Cursor Trail (Desktop) */}
      <CosmicCursor />

      {/* Cosmic Animated Stars & Glowing Nebulae */}
      <CosmicBackground />

      {/* Floating Center Navbar with Blue Glow Effect */}
      <Navbar />

      {/* Main Content Sections with Grand Entrance Transition */}
      <motion.main
        initial={{ opacity: 0, y: 25 }}
        animate={introFinished ? { opacity: 1, y: 0 } : { opacity: 0, y: 25 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex flex-col"
      >
        <Hero />
        <About />
        <Portfolio />
        <Contact />
      </motion.main>

      {/* Cosmic Footer */}
      <Footer />
    </div>
  );
}
