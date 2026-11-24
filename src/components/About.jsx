import React from 'react';
import { motion } from 'framer-motion';
import { 
  GraduationCap, 
  Briefcase, 
  Award, 
  Sparkles, 
  CheckCircle2, 
  MapPin, 
  Calendar, 
  Code2, 
  Layers, 
  Zap, 
  User 
} from 'lucide-react';
import { personalInfo, stats, educationHistory, experienceHistory } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="container max-w-6xl mx-auto relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full mb-3
              bg-[#2c67ed]/10 border border-[#2c67ed]/40 text-cyan-300 text-xs font-mono uppercase tracking-widest"
          >
            <User className="w-3.5 h-3.5 text-[#2c67ed]" />
            <span>Mengenal Lebih Dekat</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight"
          >
            Tentang <span className="bg-gradient-to-r from-blue-400 to-[#2c67ed] bg-clip-text text-transparent">Saya</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-sm sm:text-base mt-3"
          >
            Kisah perjalanan, dedikasi, serta fondasi keahlian saya dalam dunia web engineering.
          </motion.p>
        </div>

        {/* Profile Card & Bio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-20">
          
          {/* Profile Photo with Cosmic Orbit Effect */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80">
              
              {/* Outer Orbit Glow Ring */}
              <div className="absolute inset-0 rounded-full border border-dashed border-[#2c67ed]/40 animate-spin-slow pointer-events-none" />
              
              {/* Pulsing Backlight Glow */}
              <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-[#2c67ed] via-cyan-500 to-indigo-600 opacity-30 blur-2xl animate-pulse-glow" />

              {/* Orbiting Cosmic Particle */}
              <div className="absolute inset-0 animate-orbit pointer-events-none flex items-center justify-center">
                <div className="w-4 h-4 rounded-full bg-cyan-400 shadow-[0_0_12px_#38bdf8]" />
              </div>

              {/* Photo Frame Container */}
              <div className="relative w-full h-full rounded-3xl p-2 bg-[#090f22]/90 border border-[#2c67ed]/50 shadow-[0_0_35px_rgba(44,103,237,0.35)] overflow-hidden">
                <img
                  src={personalInfo.avatar}
                  alt={personalInfo.name}
                  onError={(e) => {
                    if (!e.currentTarget.dataset.retried) {
                      e.currentTarget.dataset.retried = 'true';
                      e.currentTarget.src = '/foto-profil.jpg.jpeg';
                    } else {
                      e.currentTarget.src = '/images/avatar-default.svg';
                    }
                  }}
                  className="w-full h-full object-cover rounded-2xl filter brightness-95 contrast-105 hover:scale-105 transition-transform duration-500"
                />

                {/* Status Badge in Photo */}
                <div className="absolute bottom-4 left-4 right-4 p-2.5 rounded-xl bg-[#090f20]/90 border border-slate-700/80 backdrop-blur-md flex items-center gap-2.5">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                  </span>
                  <span className="text-xs font-semibold text-white">Tersedia untuk Pekerjaan Baru</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Bio Description & Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 flex flex-col justify-center space-y-6"
          >
            <div className="space-y-4">
              <h3 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-2">
                <span>Halo, Saya {personalInfo.name}</span>
                <Sparkles className="w-5 h-5 text-cyan-400" />
              </h3>
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                {personalInfo.bioFull}
              </p>
              <p className="text-slate-400 leading-relaxed text-sm sm:text-base">
                Bagi saya, setiap baris kode adalah proses pembelajaran. Saya senang mempraktikkan materi perkuliahan dan tutorial dengan membangun proyek-proyek mini yang sederhana namun fungsional.
              </p>
            </div>

            {/* Quick Details Chips */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#0a1126]/70 border border-slate-800">
                <MapPin className="w-4 h-4 text-[#2c67ed]" />
                <span className="text-xs sm:text-sm text-slate-300">
                  <strong className="text-white">Lokasi:</strong> {personalInfo.location}
                </span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#0a1126]/70 border border-slate-800">
                <Zap className="w-4 h-4 text-cyan-400" />
                <span className="text-xs sm:text-sm text-slate-300">
                  <strong className="text-white">Status:</strong> Mahasiswa Informatika
                </span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#0a1126]/70 border border-slate-800">
                <Code2 className="w-4 h-4 text-purple-400" />
                <span className="text-xs sm:text-sm text-slate-300">
                  <strong className="text-white">Fokus:</strong> HTML, CSS, JS Dasar
                </span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#0a1126]/70 border border-slate-800">
                <Award className="w-4 h-4 text-yellow-400" />
                <span className="text-xs sm:text-sm text-slate-300">
                  <strong className="text-white">Bahasa:</strong> Indonesia & Madura
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Project Statistics (Statistik Project) */}
        <div className="mb-24">
          <div className="flex items-center gap-3 mb-6">
            <Layers className="w-5 h-5 text-[#2c67ed]" />
            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">Statistik Project & Capaian</h3>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {stats.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -5, borderColor: '#2c67ed' }}
                className="relative p-6 rounded-2xl bg-[#090f22]/80 border border-slate-800/90 backdrop-blur-md shadow-lg group transition-all"
              >
                {/* Subtle Glow Background on Hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#2c67ed]/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                
                <p className="text-3xl sm:text-4xl md:text-5xl font-black text-white group-hover:text-cyan-300 text-glow-blue transition-colors">
                  {item.value}
                </p>
                <h4 className="text-sm sm:text-base font-semibold text-slate-200 mt-2">
                  {item.label}
                </h4>
                <p className="text-xs text-slate-400 mt-1">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Education & Experience Dual Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Riwayat Pendidikan (Education History) */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2.5 rounded-xl bg-[#2c67ed]/15 border border-[#2c67ed]/30 text-[#2c67ed]">
                <GraduationCap className="w-6 h-6 text-cyan-300" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">Riwayat Pendidikan</h3>
                <p className="text-xs text-slate-400 font-mono">Latar Belakang Akademis</p>
              </div>
            </div>

            <div className="relative border-l-2 border-slate-800 ml-4 pl-6 space-y-8">
              {educationHistory.map((edu, idx) => (
                <motion.div
                  key={edu.degree + idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.15 }}
                  className="relative group"
                >
                  {/* Glowing Node on Timeline */}
                  <div className="absolute -left-[31px] top-1.5 w-3.5 h-3.5 rounded-full bg-[#030712] border-2 border-[#2c67ed] group-hover:scale-125 group-hover:bg-[#2c67ed] shadow-[0_0_10px_#2c67ed] transition-all" />

                  <div className="p-5 rounded-2xl bg-[#090f22]/70 border border-slate-800/80 group-hover:border-[#2c67ed]/50 transition-all shadow-md">
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-mono font-medium text-cyan-300 bg-[#2c67ed]/20 border border-[#2c67ed]/30 mb-2">
                      {edu.period}
                    </span>
                    <h4 className="text-base sm:text-lg font-bold text-white group-hover:text-cyan-200 transition-colors">
                      {edu.degree}
                    </h4>
                    <p className="text-sm font-medium text-[#2c67ed] mb-2">
                      {edu.institution}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-300 mb-3 leading-relaxed">
                      {edu.description}
                    </p>

                    {edu.achievements && (
                      <div className="space-y-1.5 pt-2 border-t border-slate-800/60">
                        {edu.achievements.map((ach) => (
                          <div key={ach} className="flex items-center gap-2 text-xs text-slate-400">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                            <span>{ach}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Pengalaman (Experience History) */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2.5 rounded-xl bg-purple-500/15 border border-purple-500/30 text-purple-400">
                <Briefcase className="w-6 h-6 text-purple-300" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">Pengalaman</h3>
                <p className="text-xs text-slate-400 font-mono">Karir & Kontribusi Proyek</p>
              </div>
            </div>

            <div className="relative border-l-2 border-slate-800 ml-4 pl-6 space-y-8">
              {experienceHistory.map((exp, idx) => (
                <motion.div
                  key={exp.role + idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.15 }}
                  className="relative group"
                >
                  {/* Glowing Node on Timeline */}
                  <div className="absolute -left-[31px] top-1.5 w-3.5 h-3.5 rounded-full bg-[#030712] border-2 border-purple-500 group-hover:scale-125 group-hover:bg-purple-500 shadow-[0_0_10px_#a855f7] transition-all" />

                  <div className="p-5 rounded-2xl bg-[#090f22]/70 border border-slate-800/80 group-hover:border-purple-500/50 transition-all shadow-md">
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-mono font-medium text-purple-300 bg-purple-500/20 border border-purple-500/30 mb-2">
                      {exp.period}
                    </span>
                    <h4 className="text-base sm:text-lg font-bold text-white group-hover:text-purple-200 transition-colors">
                      {exp.role}
                    </h4>
                    <p className="text-sm font-medium text-cyan-400 mb-2">
                      {exp.company}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-300 mb-4 leading-relaxed">
                      {exp.description}
                    </p>

                    {/* Tech Badges */}
                    {exp.tech && (
                      <div className="flex flex-wrap gap-1.5">
                        {exp.tech.map((t) => (
                          <span
                            key={t}
                            className="px-2.5 py-1 text-[11px] rounded-md font-mono bg-slate-900 border border-slate-800 text-slate-300"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
