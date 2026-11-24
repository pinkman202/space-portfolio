import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Send, 
  Mail, 
  MapPin, 
  Phone, 
  CheckCircle, 
  Copy, 
  Check, 
  Sparkles,
  MessageSquare,
  User,
  AtSign,
  FileText
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { personalInfo } from '../data/portfolioData';

// Custom Social Icons
import { Github, Linkedin, Instagram, Twitter } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate sending message to digital space
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);

      // Trigger Cosmic Confetti
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#2c67ed', '#38bdf8', '#8b5cf6', '#ffffff']
      });

      // Reset form after delay
      setTimeout(() => {
        setFormData({ name: '', email: '', subject: '', message: '' });
        setIsSubmitted(false);
      }, 5000);
    }, 1200);
  };

  const socialLinks = [
    { name: 'GitHub', url: personalInfo.socials.github, icon: Github, color: '#f0f6fc' },
    { name: 'LinkedIn', url: personalInfo.socials.linkedin, icon: Linkedin, color: '#0a66c2' },
    { name: 'Instagram', url: personalInfo.socials.instagram, icon: Instagram, color: '#e4405f' },
    { name: 'Twitter / X', url: personalInfo.socials.twitter, icon: Twitter, color: '#1da1f2' },
  ];

  return (
    <section id="contact" className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="container max-w-6xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full mb-3
              bg-[#2c67ed]/10 border border-[#2c67ed]/40 text-cyan-300 text-xs font-mono uppercase tracking-widest"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#2c67ed]" />
            <span>Transmisi Pesan</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight"
          >
            Hubungi <span className="bg-gradient-to-r from-blue-400 via-[#2c67ed] to-cyan-300 bg-clip-text text-transparent">Saya</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-sm sm:text-base mt-3"
          >
            Pintu komunikasi selalu terbuka untuk peluang kolaborasi, proyek baru, atau sekadar berbagi cerita teknologi.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Direct Contact & Social Links */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Contact Information Card */}
            <div className="p-6 sm:p-8 rounded-3xl bg-[#090f22]/85 border border-slate-800 backdrop-blur-xl shadow-lg space-y-6">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <span>Informasi Kontak</span>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              </h3>

              <div className="space-y-4">
                {/* Email with copy button */}
                <div className="p-4 rounded-2xl bg-[#060a17] border border-slate-800/80 hover:border-[#2c67ed]/50 transition-all">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-[#2c67ed]/15 text-[#2c67ed]">
                        <Mail className="w-5 h-5 text-cyan-300" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-400 font-mono">Email Pribadi</p>
                        <a
                          href={personalInfo.socials.email}
                          className="text-sm font-semibold text-white hover:text-cyan-300 transition-colors"
                        >
                          {personalInfo.email}
                        </a>
                      </div>
                    </div>
                    <button
                      onClick={handleCopyEmail}
                      className="p-2 rounded-lg text-slate-400 hover:text-white bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all"
                      title="Salin Email"
                    >
                      {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Location */}
                <div className="p-4 rounded-2xl bg-[#060a17] border border-slate-800/80">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-purple-500/15 text-purple-400">
                      <MapPin className="w-5 h-5 text-purple-300" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-mono">Domisili & Zona Waktu</p>
                      <p className="text-sm font-semibold text-white">
                        {personalInfo.location} (WIB / GMT+7)
                      </p>
                    </div>
                  </div>
                </div>

                {/* Status Box */}
                <div className="p-4 rounded-2xl bg-[#060a17] border border-emerald-500/20">
                  <div className="flex items-start gap-3">
                    <div className="p-2.5 rounded-xl bg-emerald-500/15 text-emerald-400 mt-0.5">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-emerald-400 font-mono font-semibold">Status Ketersediaan</p>
                      <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">
                        Terbuka untuk posisi Junior Web Developer, Full-stack Intern, atau freelance web application.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Media Links with Blue Glow */}
              <div className="pt-4 border-t border-slate-800/80">
                <p className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                  Terhubung di Media Sosial:
                </p>
                <div className="flex flex-wrap gap-3">
                  {socialLinks.map((social) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#060a17] border border-slate-800 hover:border-[#2c67ed] shadow-md hover:shadow-[0_0_15px_rgba(44,103,237,0.4)] transition-all duration-300"
                      >
                        <Icon className="w-4 h-4 text-slate-300 group-hover:text-cyan-300 transition-colors" />
                        <span className="text-xs font-medium text-slate-300 group-hover:text-white transition-colors">
                          {social.name}
                        </span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="p-6 sm:p-8 rounded-3xl bg-[#090f22]/85 border border-[#2c67ed]/40 backdrop-blur-xl shadow-[0_0_35px_rgba(44,103,237,0.2)]">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                Kirim Pesan Langsung
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mb-6">
                Isi form di bawah ini dan pesan Anda akan langsung masuk ke radar komunikasi saya.
              </p>

              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 px-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-3"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto shadow-[0_0_20px_#10b981]">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold text-white">Transmisi Berhasil!</h4>
                  <p className="text-sm text-slate-300 max-w-md mx-auto">
                    Terima kasih telah menghubungi saya. Pesan Anda telah diterima dan saya akan merespons secepat mungkin!
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  
                  {/* Name & Email Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-slate-300 flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-[#2c67ed]" />
                        <span>Nama Lengkap</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="e.g. Budi Santoso"
                        className="w-full px-4 py-3 rounded-xl bg-[#060a17] border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#2c67ed] focus:ring-1 focus:ring-[#2c67ed] shadow-inner transition-all"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-slate-300 flex items-center gap-1.5">
                        <AtSign className="w-3.5 h-3.5 text-[#2c67ed]" />
                        <span>Alamat Email</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="nama@email.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#060a17] border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#2c67ed] focus:ring-1 focus:ring-[#2c67ed] shadow-inner transition-all"
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-slate-300 flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5 text-[#2c67ed]" />
                      <span>Subjek Pesan</span>
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      placeholder="e.g. Peluang Kolaborasi Proyek Web"
                      className="w-full px-4 py-3 rounded-xl bg-[#060a17] border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#2c67ed] focus:ring-1 focus:ring-[#2c67ed] shadow-inner transition-all"
                    />
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-slate-300 flex items-center gap-1.5">
                      <MessageSquare className="w-3.5 h-3.5 text-[#2c67ed]" />
                      <span>Pesan Anda</span>
                    </label>
                    <textarea
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      required
                      placeholder="Tuliskan pesan atau detail kebutuhan proyek Anda di sini..."
                      className="w-full px-4 py-3 rounded-xl bg-[#060a17] border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#2c67ed] focus:ring-1 focus:ring-[#2c67ed] shadow-inner transition-all resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm text-white
                      bg-gradient-to-r from-[#2c67ed] via-blue-600 to-cyan-500
                      hover:from-[#1d4ed8] hover:to-cyan-600
                      shadow-[0_0_25px_rgba(44,103,237,0.55)] hover:shadow-[0_0_35px_rgba(44,103,237,0.85)]
                      disabled:opacity-50 disabled:cursor-not-allowed
                      hover:scale-[1.01] active:scale-[0.99] transition-all duration-300"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Mengirim Transmisi...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 text-cyan-200" />
                        <span>Kirim Pesan Sekarang</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
