import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Rocket, 
  Award, 
  Cpu, 
  ExternalLink, 
  Github, 
  Eye, 
  Sparkles, 
  CheckCircle2, 
  Code, 
  Layers, 
  Terminal,
  ShieldCheck,
  Calendar
} from 'lucide-react';
import { projects, certificates, techStackCategories } from '../data/portfolioData';
import ProjectModal from './ProjectModal';
import CertificateModal from './CertificateModal';

const tabs = [
  { id: 'projects', label: 'Projects', icon: Rocket },
  { id: 'certificates', label: 'Certificates', icon: Award },
  { id: 'techstack', label: 'Tech Stack', icon: Cpu },
];

const categories = ['Semua', 'Web App', 'Frontend', 'UI/UX'];

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState('projects');
  const [selectedCategory, setSelectedCategory] = useState('Semua');

  // Modal states
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  // Filtered projects
  const filteredProjects = selectedCategory === 'Semua'
    ? projects
    : projects.filter((p) => p.category === selectedCategory);

  return (
    <section id="portfolio" className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="container max-w-6xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full mb-3
              bg-[#2c67ed]/10 border border-[#2c67ed]/40 text-cyan-300 text-xs font-mono uppercase tracking-widest"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#2c67ed]" />
            <span>Koleksi Eksplorasi</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight"
          >
            Portfolio & <span className="bg-gradient-to-r from-blue-400 via-[#2c67ed] to-cyan-300 bg-clip-text text-transparent">Keahlian</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-sm sm:text-base mt-3"
          >
            Pilihlah tab di bawah untuk melihat karya proyek, sertifikasi resmi, atau deretan tech stack yang saya kuasai.
          </motion.p>
        </div>

        {/* Tab Selection Navigation */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1.5 rounded-full bg-[#090f22]/90 border border-[#2c67ed]/40 backdrop-blur-xl shadow-[0_0_25px_rgba(44,103,237,0.3)]">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex items-center gap-2 px-5 sm:px-7 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 ${
                    isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="portfolioTabBg"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#2c67ed] to-blue-600 shadow-[0_0_20px_rgba(44,103,237,0.7)]"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <Icon className={`relative z-10 w-4 h-4 ${isActive ? 'text-cyan-200' : 'text-slate-400'}`} />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content Display */}
        <AnimatePresence mode="wait">
          
          {/* TAB 1: PROJECTS */}
          {activeTab === 'projects' && (
            <motion.div
              key="projects-tab"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {/* Category Filter Pills */}
              <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-1.5 rounded-xl text-xs font-medium transition-all ${
                      selectedCategory === cat
                        ? 'bg-[#2c67ed] text-white shadow-[0_0_15px_rgba(44,103,237,0.5)]'
                        : 'bg-[#090f22]/60 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Projects Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProjects.map((project, idx) => (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.35, delay: idx * 0.05 }}
                    whileHover={{ y: -6 }}
                    className="group relative rounded-2xl bg-[#090f22]/80 border border-slate-800/90 hover:border-[#2c67ed]/60 backdrop-blur-md overflow-hidden shadow-lg transition-all duration-300 flex flex-col"
                  >
                    {/* Thumbnail Container */}
                    <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
                      <img
                        src={project.image}
                        alt={project.title}
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = '/images/cosmomart.svg';
                        }}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#090f22] via-[#090f22]/40 to-transparent" />
                      
                      <div className="absolute top-3 left-3">
                        <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#2c67ed]/90 text-white backdrop-blur-md shadow-md">
                          {project.category}
                        </span>
                      </div>

                      {/* Quick Detail Hover Overlay */}
                      <button
                        onClick={() => setSelectedProject(project)}
                        className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity gap-2 text-white font-medium text-xs backdrop-blur-[2px]"
                      >
                        <Eye className="w-4 h-4 text-cyan-300" />
                        <span>Lihat Detail</span>
                      </button>
                    </div>

                    {/* Content */}
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors mb-1">
                          {project.title}
                        </h3>
                        <p className="text-xs text-slate-400 line-clamp-2 mb-4 leading-relaxed">
                          {project.tagline}
                        </p>

                        {/* Tech Badges */}
                        <div className="flex flex-wrap gap-1.5 mb-5">
                          {project.tech.slice(0, 3).map((t) => (
                            <span
                              key={t}
                              className="px-2 py-0.5 text-[10px] rounded font-mono bg-slate-900/90 text-slate-300 border border-slate-800"
                            >
                              {t}
                            </span>
                          ))}
                          {project.tech.length > 3 && (
                            <span className="px-1.5 py-0.5 text-[10px] rounded font-mono bg-slate-900 text-slate-500">
                              +{project.tech.length - 3}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-2 pt-3 border-t border-slate-800/80">
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-semibold bg-[#2c67ed]/20 hover:bg-[#2c67ed] text-cyan-300 hover:text-white border border-[#2c67ed]/40 transition-all"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Demo</span>
                        </a>
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-xl text-slate-400 hover:text-white bg-slate-900 hover:bg-slate-800 border border-slate-800 transition-all"
                          title="Lihat Kode di GitHub"
                        >
                          <Github className="w-4 h-4" />
                        </a>
                        <button
                          onClick={() => setSelectedProject(project)}
                          className="p-2 rounded-xl text-slate-400 hover:text-cyan-300 bg-slate-900 hover:bg-slate-800 border border-slate-800 transition-all"
                          title="Info Selengkapnya"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* TAB 2: CERTIFICATES */}
          {activeTab === 'certificates' && (
            <motion.div
              key="certificates-tab"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {certificates.map((cert, idx) => (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ y: -5, borderColor: '#2c67ed' }}
                  className="rounded-2xl bg-[#090f22]/80 border border-slate-800/90 hover:border-[#2c67ed]/60 backdrop-blur-md p-6 shadow-lg transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div>
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 mb-2">
                          <ShieldCheck className="w-3.5 h-3.5" />
                          <span>{cert.badge}</span>
                        </span>
                        <h3 className="text-lg sm:text-xl font-bold text-white hover:text-cyan-300 transition-colors">
                          {cert.title}
                        </h3>
                        <p className="text-xs sm:text-sm font-semibold text-[#2c67ed] mt-1">
                          {cert.issuer}
                        </p>
                      </div>
                      <div className="p-3 rounded-xl bg-[#2c67ed]/10 border border-[#2c67ed]/30 text-[#2c67ed] shrink-0">
                        <Award className="w-6 h-6 text-cyan-300" />
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-xs text-slate-400 mb-4 pb-3 border-b border-slate-800/80">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                        <span>{cert.issueDate}</span>
                      </div>
                      <div className="font-mono text-slate-500">
                        ID: {cert.credentialId}
                      </div>
                    </div>

                    <div className="space-y-1.5 mb-6">
                      <p className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">Keahlian Teruji:</p>
                      <div className="flex flex-wrap gap-1.5">
                        {cert.skills.map((s) => (
                          <span
                            key={s}
                            className="px-2 py-0.5 text-xs rounded bg-slate-900 border border-slate-800 text-slate-300"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pt-3 border-t border-slate-800/80">
                    <button
                      onClick={() => setSelectedCertificate(cert)}
                      className="flex-1 py-2.5 px-4 rounded-xl text-xs font-semibold bg-[#2c67ed]/20 hover:bg-[#2c67ed] text-cyan-300 hover:text-white border border-[#2c67ed]/40 transition-all flex items-center justify-center gap-1.5"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Lihat Kredensial</span>
                    </button>
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2.5 px-4 rounded-xl text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 transition-all flex items-center justify-center gap-1.5"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Verifikasi</span>
                    </a>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* TAB 3: TECH STACK */}
          {activeTab === 'techstack' && (
            <motion.div
              key="techstack-tab"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-12"
            >
              {techStackCategories.map((catGroup, gIdx) => (
                <div key={catGroup.category} className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-6 rounded-full bg-[#2c67ed] shadow-[0_0_10px_#2c67ed]" />
                    <div>
                      <h3 className="text-xl font-bold text-white">{catGroup.category}</h3>
                      <p className="text-xs text-slate-400">{catGroup.description}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                    {catGroup.skills.map((skill, sIdx) => (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: sIdx * 0.04 }}
                        whileHover={{ y: -4, borderColor: '#2c67ed' }}
                        className="p-4 rounded-2xl bg-[#090f22]/80 border border-slate-800/80 hover:border-[#2c67ed]/50 backdrop-blur-md shadow-md transition-all group"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div 
                            className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm bg-slate-900/90 border border-slate-800 group-hover:scale-110 transition-transform shadow-inner"
                            style={{ color: skill.color }}
                          >
                            <Code className="w-5 h-5" />
                          </div>
                          <span className="px-2 py-0.5 rounded text-[10px] font-mono font-medium bg-[#2c67ed]/20 text-cyan-300 border border-[#2c67ed]/30">
                            {skill.level}
                          </span>
                        </div>

                        <h4 className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">
                          {skill.name}
                        </h4>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          Pengalaman: {skill.experience}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
          )}

        </AnimatePresence>

        {/* Project Modal */}
        <ProjectModal
          project={selectedProject}
          isOpen={!!selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        {/* Certificate Modal */}
        <CertificateModal
          certificate={selectedCertificate}
          isOpen={!!selectedCertificate}
          onClose={() => setSelectedCertificate(null)}
        />

      </div>
    </section>
  );
}
