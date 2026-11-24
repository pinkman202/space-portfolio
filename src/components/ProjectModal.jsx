import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github, Sparkles, CheckCircle2 } from 'lucide-react';

export default function ProjectModal({ project, isOpen, onClose }) {
  if (!isOpen || !project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto bg-black/80 backdrop-blur-md">
        {/* Backdrop Click */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-2xl bg-[#0a1126] border border-[#2c67ed]/50 rounded-3xl p-6 sm:p-8 shadow-[0_0_50px_rgba(44,103,237,0.4)] z-10 max-h-[90vh] overflow-y-auto"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-slate-900/80 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors border border-slate-800"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Project Image */}
          <div className="relative rounded-2xl overflow-hidden mb-6 aspect-video border border-slate-800 shadow-md">
            <img
              src={project.image}
              alt={project.title}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = '/images/cosmomart.svg';
              }}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-3 left-3">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#2c67ed] text-white shadow-md">
                {project.category}
              </span>
            </div>
          </div>

          {/* Title & Tagline */}
          <div className="mb-4">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-1">
              {project.title}
            </h3>
            <p className="text-sm font-medium text-cyan-400">
              {project.tagline}
            </p>
          </div>

          {/* Description */}
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
            {project.description}
          </p>

          {/* Tech Stack Tags */}
          <div className="mb-8">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#2c67ed]" />
              <span>Teknologi yang Digunakan</span>
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 text-xs rounded-lg font-medium bg-[#0f1b3d] border border-[#2c67ed]/40 text-cyan-200"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Links / Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-slate-800">
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-[#2c67ed] to-blue-600 hover:from-[#1d4ed8] hover:to-blue-700 shadow-[0_0_20px_rgba(44,103,237,0.5)] transition-all"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Live Demo</span>
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700 transition-all"
            >
              <Github className="w-4 h-4 text-white" />
              <span>Lihat Kode (GitHub)</span>
            </a>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
