'use client';

import { motion } from 'framer-motion';
import { Download, Mail, Github, Linkedin, MapPin, Phone, ChevronDown, Sparkles, Shield, Sword } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import Image from 'next/image';
import { useState, useEffect } from 'react';

export default function HeroSection() {
  const { t } = useLanguage();
  const [particles, setParticles] = useState<Array<{left: number; top: number; delay: number; duration: number; size: 'small' | 'medium' | 'large'}>>([]);

  useEffect(() => {
    // Generate particles only on client side to avoid hydration mismatch
    const newParticles = [...Array(25)].map(() => ({
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * 3,
      duration: 4 + Math.random() * 3,
      size: (Math.random() < 0.33 ? 'large' : Math.random() < 0.5 ? 'medium' : 'small') as 'small' | 'medium' | 'large',
    }));
    setParticles(newParticles);
  }, []);

  return (
    <section id="home" aria-label="Hero section" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Image - Full visibility */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/Background Home.png"
          alt=""
          fill
          className="object-cover"
          priority
          aria-hidden="true"
        />
        {/* Subtle gradient only at bottom for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e17] via-transparent to-transparent opacity-90" />
        {/* Very subtle vignette effect */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(10,14,23,0.4)_100%)]" />
      </div>

      {/* Magical floating particles */}
      <div className="absolute inset-0 z-[1] overflow-hidden pointer-events-none">
        {particles.map((particle, i) => (
          <motion.div
            key={i}
            className={`absolute rounded-full ${
              particle.size === 'large' ? 'w-1.5 h-1.5 bg-amber-400/40' : 
              particle.size === 'medium' ? 'w-1 h-1 bg-purple-400/40' : 
              'w-1 h-1 bg-cyan-400/30'
            }`}
            style={{
              left: `${particle.left}%`,
              top: `${particle.top}%`,
            }}
            animate={{
              y: [0, -40, 0],
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay,
            }}
          />
        ))}
        {/* Mystical rune symbols floating */}
        <motion.div
          className="absolute text-amber-400/20 text-2xl"
          style={{ left: '10%', top: '20%' }}
          animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
        >
          ✧
        </motion.div>
        <motion.div
          className="absolute text-purple-400/20 text-xl"
          style={{ right: '15%', top: '30%' }}
          animate={{ y: [0, -15, 0], rotate: [0, -10, 0] }}
          transition={{ duration: 5, repeat: Infinity, delay: 1 }}
        >
          ⬡
        </motion.div>
        <motion.div
          className="absolute text-cyan-400/20 text-2xl"
          style={{ left: '20%', bottom: '25%' }}
          animate={{ y: [0, -25, 0] }}
          transition={{ duration: 7, repeat: Infinity, delay: 2 }}
        >
          ◇
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Text Content with RPG Style */}
          <div className="space-y-8">
            {/* Title Banner */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              {/* Class/Title Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="inline-flex items-center space-x-2 mb-4 px-4 py-2 bg-gradient-to-r from-amber-500/20 via-purple-500/20 to-amber-500/20 rounded-full border border-amber-500/30"
              >
                <Sparkles size={14} className="text-amber-400" />
                <span className="text-amber-400 text-sm font-medium tracking-wider uppercase">{t.hero.greeting}</span>
                <Sparkles size={14} className="text-amber-400" />
              </motion.div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight" style={{ fontFamily: 'Georgia, serif' }}>
                <span className="block text-white drop-shadow-lg">{t.hero.name.split(' ').slice(0, 2).join(' ')}</span>
                <span className="block bg-gradient-to-r from-amber-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                  {t.hero.name.split(' ').slice(2).join(' ')}
                </span>
              </h1>
              
              {/* Level/Class indicator */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-4 flex items-center space-x-3"
              >
                <div className="flex items-center space-x-1 px-3 py-1 bg-purple-500/20 rounded-lg border border-purple-500/30">
                  <Shield size={14} className="text-purple-400" />
                  <span className="text-purple-300 text-sm font-medium">LVL 22</span>
                </div>
                <div className="flex items-center space-x-1 px-3 py-1 bg-cyan-500/20 rounded-lg border border-cyan-500/30">
                  <Sword size={14} className="text-cyan-400" />
                  <span className="text-cyan-300 text-sm font-medium">Developer</span>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h2 className="text-xl md:text-2xl text-amber-200/90 font-medium mb-4" style={{ fontFamily: 'Georgia, serif' }}>
                {t.hero.title}
              </h2>
              <p className="text-lg text-gray-300/90 leading-relaxed max-w-2xl italic">
                &ldquo;{t.hero.tagline}&rdquo;
              </p>
            </motion.div>

            {/* Contact Info - Quest Details Style */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="p-4 bg-gradient-to-br from-[#1a1530]/80 to-[#0f0a1a]/80 rounded-xl border border-purple-500/20 backdrop-blur-sm"
            >
              <h3 className="text-sm text-gray-500 uppercase tracking-wider mb-3 flex items-center space-x-2">
                <span>📍</span>
                <span>Location & Contact</span>
              </h3>
              <div className="space-y-2">
                <div className="flex items-center space-x-3 text-gray-300">
                  <MapPin size={16} className="text-amber-400" />
                  <span>{t.about.location}</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-300">
                  <Mail size={16} className="text-purple-400" />
                  <a href={`mailto:${t.about.email}`} className="hover:text-purple-400 transition-colors">
                    {t.about.email}
                  </a>
                </div>
                <div className="flex items-center space-x-3 text-gray-300">
                  <Phone size={16} className="text-cyan-400" />
                  <a href={`tel:${t.about.phone}`} className="hover:text-cyan-400 transition-colors">
                    {t.about.phone}
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Action Buttons - Quest Actions Style */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4"
            >
              <a 
                href="/assets/CV.pdf"
                download="Muhammad_Zulfan_CV.pdf"
                className="group flex items-center justify-center space-x-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-gray-900 px-8 py-3 rounded-xl transition-all duration-300 font-semibold shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 hover:scale-105"
              >
                <span className="text-lg">📜</span>
                <Download size={18} />
                <span>{t.hero.downloadCV}</span>
              </a>
              <button 
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="group flex items-center justify-center space-x-2 border-2 border-purple-400/50 text-purple-300 hover:bg-purple-400/10 hover:border-purple-400 px-8 py-3 rounded-xl transition-all duration-300 font-semibold backdrop-blur-sm"
              >
                <span className="text-lg">🔮</span>
                <Mail size={18} />
                <span>{t.hero.contactMe}</span>
              </button>
            </motion.div>

            {/* Social Links - Portal Buttons */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex space-x-4"
            >
              <a
                href="https://github.com/Zulfan15"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit my GitHub profile"
                className="group relative p-3 bg-gradient-to-br from-purple-500/10 to-cyan-500/10 backdrop-blur-sm border border-purple-500/30 text-gray-300 rounded-xl hover:border-purple-400/60 hover:text-purple-400 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <Github size={24} />
                <span className="absolute -top-1 -right-1 text-xs text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity">🔮</span>
              </a>
              <a
                href="https://www.linkedin.com/in/mzulfana/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit my LinkedIn profile"
                className="group relative p-3 bg-gradient-to-br from-purple-500/10 to-cyan-500/10 backdrop-blur-sm border border-purple-500/30 text-gray-300 rounded-xl hover:border-cyan-400/60 hover:text-cyan-400 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-500"
              >
                <Linkedin size={24} />
                <span className="absolute -top-1 -right-1 text-xs text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity">💎</span>
              </a>
            </motion.div>
          </div>

          {/* Right Side - Profile Image with Magical Frame */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative w-72 h-72 lg:w-80 lg:h-80">
              {/* Outer magical ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-[-16px] rounded-full border-2 border-dashed border-purple-500/20"
              />
              
              {/* Glowing ring effect */}
              <div className="absolute inset-[-8px] rounded-full bg-gradient-to-r from-amber-500 via-purple-500 to-cyan-500 opacity-50 blur-lg animate-pulse" />
              <div className="absolute inset-[-4px] rounded-full bg-gradient-to-r from-amber-500 via-purple-500 to-cyan-500 opacity-75" />
              
              {/* Profile image */}
              <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-[#0a0e17] shadow-2xl">
                <Image
                  src="/images/profile.jpg"
                  alt="Muhammad Zulfan Anggadhiputra"
                  fill
                  className="object-cover"
                  priority
                />
                {/* Inner magical overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/20 via-transparent to-amber-500/10" />
              </div>

              {/* Floating Elements - RPG Stats */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-4 -right-4 px-3 py-2 bg-gradient-to-br from-amber-500/90 to-amber-600/90 rounded-xl shadow-lg shadow-amber-500/30 backdrop-blur-sm"
              >
                <div className="flex items-center space-x-1">
                  <span className="text-lg">⚔️</span>
                  <span className="text-white text-sm font-bold">DEV</span>
                </div>
              </motion.div>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, delay: 1 }}
                className="absolute -bottom-4 -left-4 px-3 py-2 bg-gradient-to-br from-purple-500/90 to-purple-600/90 rounded-xl shadow-lg shadow-purple-500/30"
              >
                <div className="flex items-center space-x-1">
                  <span className="text-lg">🎓</span>
                  <span className="text-white text-sm font-bold">+2 YRS</span>
                </div>
              </motion.div>
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 2.8, repeat: Infinity, delay: 0.5 }}
                className="absolute top-1/2 -right-10 px-2 py-1 bg-gradient-to-br from-cyan-500/90 to-cyan-600/90 rounded-lg shadow-lg shadow-cyan-500/30"
              >
                <span className="text-white text-xs font-bold">✨ PRO</span>
              </motion.div>
              
              {/* Corner rune decorations */}
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-amber-400/40 text-sm">✧</div>
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-purple-400/40 text-sm">✧</div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator - Magical Style */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center"
          >
            <span className="text-amber-400/60 text-xs mb-1">✧</span>
            <span className="text-xs mb-2 uppercase tracking-widest text-purple-400/70">Scroll Down</span>
            <ChevronDown size={20} className="text-purple-400/70 animate-bounce" />
            <span className="text-amber-400/60 text-xs mt-1">✧</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
