'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Globe, ChevronDown, Scroll, Compass } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { language, setLanguage, t, languages } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Track active section with IntersectionObserver
  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-20% 0px -80% 0px',
        threshold: 0
      }
    );

    sections.forEach((section) => observer.observe(section));
    
    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  const navItems = [
    { key: 'home', href: '#home', icon: '🏰' },
    { key: 'about', href: '#about', icon: '🛡️' },
    { key: 'education', href: '#education', icon: '📖' },
    { key: 'experience', href: '#experience', icon: '📜' },
    { key: 'skills', href: '#skills', icon: '⚔️' },
    { key: 'projects', href: '#projects', icon: '🏆' },
    { key: 'contact', href: '#contact', icon: '🔮' }
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#0a0e17]/95 backdrop-blur-xl shadow-lg shadow-purple-900/20 border-b border-purple-500/20'
          : 'bg-transparent'
      }`}
    >
      {/* Decorative top border when scrolled */}
      {scrolled && (
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />
      )}
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo - Medieval Seal Style */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex-shrink-0"
          >
            <div className="flex items-center space-x-2">
              {/* Seal emblem */}
              <div className="relative w-10 h-10 rounded-full bg-gradient-to-br from-amber-500/20 to-purple-500/20 border-2 border-amber-500/40 flex items-center justify-center group hover:scale-110 transition-transform duration-300">
                <span className="text-lg group-hover:animate-pulse">⚔️</span>
                <div className="absolute -top-0.5 -right-0.5 text-amber-400 text-[8px]">✦</div>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-bold bg-gradient-to-r from-amber-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent" style={{ fontFamily: 'Georgia, serif' }}>
                  MZ
                </h1>
                <p className="text-[10px] text-gray-500 -mt-1">Developer Guild</p>
              </div>
            </div>
          </motion.div>

          {/* Desktop Navigation - Quest Menu Style */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-1">
              {navItems.map((item, index) => (
                <motion.button
                  key={item.key}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  onClick={() => scrollToSection(item.href)}
                  aria-current={activeSection === item.key ? 'page' : undefined}
                  className={`px-3 py-2 text-sm font-medium transition-all duration-300 relative group focus:outline-none focus:ring-2 focus:ring-purple-500 rounded-lg ${
                    activeSection === item.key
                      ? 'text-amber-400 bg-amber-500/10'
                      : 'text-gray-300 hover:text-amber-400 hover:bg-purple-500/10'
                  }`}
                >
                  <span className="flex items-center space-x-1.5">
                    <span className="text-xs opacity-70 group-hover:opacity-100 transition-opacity">{item.icon}</span>
                    <span>{t.nav[item.key as keyof typeof t.nav]}</span>
                  </span>
                  {/* Active indicator - Glowing rune */}
                  <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 transition-all duration-300 ${
                    activeSection === item.key ? 'opacity-100' : 'opacity-0 group-hover:opacity-50'
                  }`}>
                    <span className="text-amber-400 text-[8px]">◆</span>
                  </span>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Language Switcher - Magical Tome Style */}
          <div className="hidden md:flex items-center space-x-3">
            <div className="relative">
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                onClick={() => setIsLanguageOpen(!isLanguageOpen)}
                className="flex items-center space-x-2 px-3 py-2 rounded-xl bg-gradient-to-br from-purple-500/10 to-cyan-500/10 border border-purple-500/30 text-gray-300 hover:text-amber-400 hover:border-amber-500/40 transition-all duration-300 group"
              >
                <Scroll size={16} className="text-purple-400 group-hover:text-amber-400" />
                <span className="text-sm font-medium">
                  {languages.find(lang => lang.code === language)?.flag}
                </span>
                <ChevronDown size={14} className={`transform transition-transform duration-200 ${isLanguageOpen ? 'rotate-180' : ''}`} />
              </motion.button>

              <AnimatePresence>
                {isLanguageOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    className="absolute right-0 mt-2 w-52 bg-[#1a1530]/98 backdrop-blur-xl rounded-xl shadow-xl border border-purple-500/30 py-2 overflow-hidden"
                  >
                    {/* Header */}
                    <div className="px-4 py-2 border-b border-purple-500/20">
                      <p className="text-xs text-gray-500 flex items-center space-x-1">
                        <Globe size={12} />
                        <span>Select Language</span>
                      </p>
                    </div>
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          setLanguage(lang.code);
                          setIsLanguageOpen(false);
                        }}
                        className={`w-full text-left px-4 py-2.5 text-sm hover:bg-purple-500/10 transition-colors duration-200 flex items-center space-x-3 ${
                          language === lang.code ? 'text-amber-400 bg-amber-500/10' : 'text-gray-300'
                        }`}
                      >
                        <span className="text-lg">{lang.flag}</span>
                        <span>{lang.name}</span>
                        {language === lang.code && <span className="ml-auto text-amber-400 text-xs">✦</span>}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Mobile menu button - Ancient Gate Style */}
          <div className="md:hidden flex items-center space-x-2">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="relative p-2 rounded-xl bg-gradient-to-br from-purple-500/10 to-amber-500/10 border border-purple-500/30 text-gray-300 hover:text-amber-400 transition-all duration-300"
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              <span className="absolute -top-1 -right-1 text-amber-400 text-[8px]">✦</span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation - Ancient Scroll Style */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-[#0f0a1a]/98 backdrop-blur-xl border-t border-purple-500/20 rounded-b-2xl overflow-hidden"
            >
              {/* Decorative header */}
              <div className="px-4 py-3 border-b border-purple-500/10 flex items-center justify-center space-x-2">
                <span className="text-purple-400/40">✧</span>
                <Compass size={14} className="text-amber-400/60" />
                <span className="text-xs text-gray-500 uppercase tracking-widest">Navigation Map</span>
                <Compass size={14} className="text-amber-400/60" />
                <span className="text-purple-400/40">✧</span>
              </div>
              
              <div className="px-3 py-2 space-y-1">
                {navItems.map((item, index) => (
                  <motion.button
                    key={item.key}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * index }}
                    onClick={() => scrollToSection(item.href)}
                    aria-current={activeSection === item.key ? 'page' : undefined}
                    className={`flex items-center space-x-3 w-full text-left px-4 py-3 rounded-xl transition-all duration-200 ${
                      activeSection === item.key
                        ? 'text-amber-400 bg-amber-500/10 border border-amber-500/20'
                        : 'text-gray-300 hover:text-amber-400 hover:bg-purple-500/10'
                    }`}
                  >
                    <span className="text-base">{item.icon}</span>
                    <span className="font-medium">{t.nav[item.key as keyof typeof t.nav]}</span>
                    {activeSection === item.key && <span className="ml-auto text-amber-400 text-xs">◆</span>}
                  </motion.button>
                ))}
              </div>

              {/* Mobile Language Switcher */}
              <div className="border-t border-purple-500/10 px-3 py-3">
                <p className="text-xs text-gray-500 px-4 mb-2 flex items-center space-x-1">
                  <Globe size={12} />
                  <span>Language / Bahasa</span>
                </p>
                <div className="space-y-1">
                  {languages.map((lang, index) => (
                    <motion.button
                      key={lang.code}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + 0.05 * index }}
                      onClick={() => {
                        setLanguage(lang.code);
                        setIsMenuOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2.5 text-sm rounded-xl transition-colors duration-200 flex items-center space-x-3 ${
                        language === lang.code 
                          ? 'text-amber-400 bg-amber-500/10 border border-amber-500/20' 
                          : 'text-gray-300 hover:bg-purple-500/10 hover:text-amber-400'
                      }`}
                    >
                      <span className="text-lg">{lang.flag}</span>
                      <span>{lang.name}</span>
                      {language === lang.code && <span className="ml-auto text-xs">✦</span>}
                    </motion.button>
                  ))}
                </div>
              </div>
              
              {/* Bottom decoration */}
              <div className="flex justify-center py-2 space-x-4 text-purple-500/30 text-xs">
                <span>◇</span>
                <span>◆</span>
                <span>◇</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}