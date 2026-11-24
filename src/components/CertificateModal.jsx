import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Award, CheckCircle2, Calendar, ShieldCheck } from 'lucide-react';

export default function CertificateModal({ certificate, isOpen, onClose }) {
  if (!isOpen || !certificate) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto bg-black/85 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-xl bg-[#090f24] border border-[#2c67ed]/50 rounded-3xl p-6 sm:p-8 shadow-[0_0_50px_rgba(44,103,237,0.4)] z-10 max-h-[90vh] overflow-y-auto"
        >
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-slate-900/80 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors border border-slate-800"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Certificate Image Preview */}
          <div className="relative rounded-2xl overflow-hidden mb-6 aspect-[16/10] border border-slate-800 shadow-md">
            <img
              src={certificate.image}
              alt={certificate.title}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = '/images/cert-react.svg';
              }}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-3 left-3 flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/90 text-white backdrop-blur-md shadow-md">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{certificate.badge}</span>
            </div>
          </div>

          <div className="mb-4">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">
              {certificate.title}
            </h3>
            <p className="text-sm font-semibold text-[#2c67ed]">
              Penerbit: {certificate.issuer}
            </p>
          </div>

          <div className="flex flex-wrap gap-4 text-xs text-slate-400 mb-6 pb-4 border-b border-slate-800">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-cyan-400" />
              <span>Diterbitkan: {certificate.issueDate}</span>
            </div>
            <div className="flex items-center gap-1.5 font-mono">
              <Award className="w-4 h-4 text-yellow-400" />
              <span>ID: {certificate.credentialId}</span>
            </div>
          </div>

          {/* Skills Covered */}
          <div className="mb-6">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
              Keahlian Terverifikasi:
            </h4>
            <div className="space-y-1.5">
              {certificate.skills.map((skill) => (
                <div key={skill} className="flex items-center gap-2 text-xs sm:text-sm text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2">
            <a
              href={certificate.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-[#2c67ed] to-cyan-500 hover:from-blue-600 hover:to-cyan-600 shadow-[0_0_20px_rgba(44,103,237,0.45)] transition-all"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Verifikasi Kredensial Resmi</span>
            </a>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
