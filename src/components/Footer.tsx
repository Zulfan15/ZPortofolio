'use client';

import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Heart, ArrowUp, Compass, Scroll, BookOpen } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinks = [
    {
      icon: <Github size={20} />,
      href: 'https://github.com/Zulfan15',
      label: 'GitHub',
      emoji: '🔮',
      color: 'hover:text-white hover:border-white/50'
    },
    {
      icon: <Linkedin size={20} />,
      href: 'https://www.linkedin.com/in/mzulfana/',
      label: 'LinkedIn',
      emoji: '💎',
      color: 'hover:text-cyan-400 hover:border-cyan-400/50'
    },
    {
      icon: <Mail size={20} />,
      href: 'mailto:Zulfanangga2908@gmail.com',
      label: 'Email',
      emoji: '✨',
      color: 'hover:text-purple-400 hover:border-purple-400/50'
    }
  ];

  const quickLinks = [
    { href: '#about', label: t.nav.about, icon: '🛡️' },
    { href: '#experience', label: t.nav.experience, icon: '📜' },
    { href: '#projects', label: t.nav.projects, icon: '🏆' },
    { href: '#contact', label: t.nav.contact, icon: '✉️' }
  ];

  return (
    <footer className="relative bg-gradient-to-b from-[#0a0e17] to-[#0f0a1a] overflow-hidden cathedral-glass stained-glass-frame">
      {/* Stone texture overlay */}
      <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGcgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj48cGF0aCBkPSJNMzYgMzRjMC0yIDItNCAyLTRzLTItMi00LTJsLTQgMnYybDIgNCAyIDJ6IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9Ii4wNSIvPjwvZz48L3N2Zz4=')]" />
      
      {/* Top decorative border - Ancient stone style */}
      <div className="relative h-8 bg-gradient-to-r from-[#1a1530] via-[#2a1f40] to-[#1a1530] overflow-hidden">
        {/* Rune symbols */}
        <div className="absolute inset-0 flex items-center justify-center space-x-16 text-amber-500/30 text-sm">
          <span>◆</span>
          <span>✧</span>
          <span>◇</span>
          <span>⬡</span>
          <span>◆</span>
          <span>✧</span>
          <span>◇</span>
          <span>⬡</span>
          <span>◆</span>
        </div>
        {/* Carved line effect */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/40 to-transparent" />
      </div>
      
      {/* Background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_center,rgba(139,92,246,0.05)_0%,transparent_50%)]" />
      
      {/* Floating magical particles */}
      <div className="absolute top-20 left-16 text-purple-400/20 animate-pulse text-xs">✦</div>
      <div className="absolute bottom-32 right-24 text-amber-400/20 animate-pulse delay-500 text-xs">✧</div>
      <div className="absolute top-1/2 left-1/4 text-cyan-400/20 animate-pulse delay-300 text-xs">⋆</div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand Section - Ancient Seal style */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center md:text-left"
          >
            {/* Seal/Emblem */}
            <div className="flex items-center space-x-3 justify-center md:justify-start mb-4">
              <div className="relative">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-500/20 to-purple-500/20 border-2 border-amber-500/40 flex items-center justify-center">
                  <span className="text-xl">⚔️</span>
                </div>
                <div className="absolute -top-1 -right-1 text-amber-400 text-xs">✦</div>
              </div>
              <div>
                <h3 className="text-2xl font-bold" style={{ fontFamily: 'Georgia, serif' }}>
                  <span className="bg-gradient-to-r from-amber-400 via-purple-400 to-cyan-400 text-transparent bg-clip-text">
                    Zulfan
                  </span>
                </h3>
                <p className="text-xs text-gray-500 italic">Developer &amp; Adventurer</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed pl-0 md:pl-1">
              A wandering developer crafting magical digital experiences 
              across the realms of web and software.
            </p>
          </motion.div>

          {/* Quick Links - Navigation Scroll style */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h4 className="text-lg font-semibold text-white mb-4 flex items-center justify-center space-x-2" style={{ fontFamily: 'Georgia, serif' }}>
              <Compass className="w-4 h-4 text-amber-400" />
              <span>Quick Navigation</span>
            </h4>
            <nav className="inline-block p-4 bg-gradient-to-br from-[#1a1530]/50 to-[#0f0a1a]/50 rounded-xl border border-purple-500/20">
              <div className="grid grid-cols-2 gap-3">
                {quickLinks.map((link) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    whileHover={{ scale: 1.05, x: 3 }}
                    className="flex items-center space-x-2 text-gray-400 hover:text-amber-400 transition-colors duration-300 text-sm"
                  >
                    <span>{link.icon}</span>
                    <span>{link.label}</span>
                  </motion.a>
                ))}
              </div>
            </nav>
          </motion.div>

          {/* Social Links - Portal Orbs style */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-center md:text-right"
          >
            <h4 className="text-lg font-semibold text-white mb-4 flex items-center justify-center md:justify-end space-x-2" style={{ fontFamily: 'Georgia, serif' }}>
              <span>Mystical Portals</span>
              <BookOpen className="w-4 h-4 text-purple-400" />
            </h4>
            <div className="flex justify-center md:justify-end gap-3">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  whileHover={{ scale: 1.15, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                  viewport={{ once: true }}
                  className={`relative w-12 h-12 bg-gradient-to-br from-purple-500/10 to-cyan-500/10 border border-purple-500/30 rounded-xl flex items-center justify-center text-gray-400 ${social.color} transition-all duration-300 group`}
                >
                  {social.icon}
                  <span className="absolute -top-1 -right-1 text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                    {social.emoji}
                  </span>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Divider - Ancient stone carving */}
        <div className="relative my-8">
          <div className="h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />
          <div className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#0a0e17] px-4">
            <div className="flex items-center space-x-2 text-gray-600 text-xs">
              <span>✧</span>
              <Scroll className="w-4 h-4" />
              <span>✧</span>
            </div>
          </div>
        </div>

        {/* Bottom Section - Ancient inscription style */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-center md:text-left"
          >
            <p className="text-gray-500 text-sm flex items-center gap-2 justify-center md:justify-start flex-wrap">
              <span className="text-amber-500/60">⚜️</span>
              <span>© {currentYear}</span>
              <span className="text-gray-600">•</span>
              <span>Crafted with</span>
              <Heart size={14} className="text-rose-500 inline animate-pulse" />
              <span>by</span>
              <span className="text-amber-400 font-semibold" style={{ fontFamily: 'Georgia, serif' }}>
                Muhammad Zulfan Anggadhiputra
              </span>
              <span className="text-amber-500/60">⚜️</span>
            </p>
            <p className="text-gray-600 text-xs mt-1 italic">
              &ldquo;Every line of code is a spell, every project an adventure.&rdquo;
            </p>
          </motion.div>

          {/* Scroll to top button - Magic portal style */}
          <motion.button
            onClick={scrollToTop}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.1, y: -3 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Scroll to top"
            className="relative w-12 h-12 group"
          >
            {/* Glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-xl blur-sm group-hover:blur-md transition-all duration-300" />
            
            {/* Button */}
            <div className="relative w-full h-full bg-gradient-to-br from-purple-500/20 to-cyan-500/20 border border-purple-400/30 rounded-xl flex items-center justify-center text-purple-400 group-hover:border-purple-400/60 group-hover:text-purple-300 transition-all duration-300">
              <ArrowUp size={18} />
            </div>
            
            {/* Magic sparkle on hover */}
            <span className="absolute -top-1 -right-1 text-xs text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity">✦</span>
          </motion.button>
        </div>
      </div>

      {/* Bottom decorative stone border */}
      <div className="relative h-4 bg-gradient-to-r from-[#1a1530] via-[#2a1f40] to-[#1a1530]">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />
        {/* Small runes */}
        <div className="absolute inset-0 flex items-center justify-center space-x-24 text-purple-500/20 text-xs">
          <span>◇</span>
          <span>◆</span>
          <span>◇</span>
        </div>
      </div>
      
      {/* Bottom glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-16 bg-gradient-to-t from-purple-500/10 to-transparent blur-2xl" />
    </footer>
  );
}
