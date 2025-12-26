'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Github, Linkedin, User, MessageCircle, Download, Sparkles, Star, Wand2 } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export default function ContactSection() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('');
    
    setTimeout(() => {
      setSubmitStatus('success');
      setIsSubmitting(false);
      setFormData({ name: '', email: '', message: '' });
    }, 1000);
  };

  const contactMethods = [
    {
      icon: <Mail size={24} />,
      label: 'Enchanted Mail',
      value: 'Zulfanangga2908@gmail.com',
      href: 'mailto:Zulfanangga2908@gmail.com',
      color: 'from-rose-500 to-pink-600',
      glow: 'shadow-rose-500/30'
    },
    {
      icon: <Phone size={24} />,
      label: 'Crystal Line',
      value: '+62 813-2297-6071',
      href: 'https://wa.me/6281322976071',
      color: 'from-emerald-500 to-teal-600',
      glow: 'shadow-emerald-500/30'
    },
    {
      icon: <MapPin size={24} />,
      label: 'Realm Location',
      value: 'Bandung, West Java',
      href: 'https://maps.google.com/?q=Bandung,West+Java,Indonesia',
      color: 'from-cyan-500 to-blue-600',
      glow: 'shadow-cyan-500/30'
    }
  ];

  const socialLinks = [
    { icon: <Github size={20} />, label: 'GitHub', href: 'https://github.com/Zulfan15', emoji: '🔮' },
    { icon: <Linkedin size={20} />, label: 'LinkedIn', href: 'https://www.linkedin.com/in/mzulfana/', emoji: '💎' }
  ];

  return (
    <section id="contact" className="py-20 bg-[#0a0e17] relative overflow-hidden cathedral-glass stained-glass-frame">
      {/* Magical background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.08)_0%,transparent_50%)]" />
      
      {/* Floating magical particles */}
      <div className="absolute top-20 left-16 text-purple-400/40 animate-pulse text-xl">✧</div>
      <div className="absolute top-40 right-24 text-cyan-400/40 animate-pulse delay-300 text-xl">✦</div>
      <div className="absolute bottom-32 left-1/4 text-pink-400/40 animate-pulse delay-700 text-xl">✧</div>
      <div className="absolute top-1/2 right-1/3 text-amber-400/40 animate-pulse delay-500 text-xl">⋆</div>
      <div className="absolute bottom-48 right-16 text-emerald-400/40 animate-pulse delay-1000 text-xl">✦</div>
      
      {/* Mystical orb glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title - Magical Portal style */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-3 mb-4">
            <Wand2 className="w-8 h-8 text-purple-400" />
            <h2 className="text-4xl font-bold text-white" style={{ fontFamily: 'Georgia, serif' }}>
              {t.contact.title}
            </h2>
            <Wand2 className="w-8 h-8 text-purple-400 scale-x-[-1]" />
          </div>
          <div className="section-divider-gothic" />
          <p className="text-lg text-gray-400 italic mt-4">
            &ldquo;Open the portal and send your message through the mystical realm&rdquo;
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* LEFT SIDE - Crystal Ball & Contact Methods */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Crystal Ball Display */}
            <div className="relative flex justify-center mb-8">
              {/* Crystal ball glow */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-48 h-48 bg-gradient-to-r from-purple-500/30 via-cyan-500/30 to-pink-500/30 rounded-full blur-2xl animate-pulse" />
              </div>
              
              {/* Crystal ball */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.8, delay: 0.3, type: "spring" }}
                viewport={{ once: true }}
                className="relative"
              >
                {/* Outer ring */}
                <div className="w-40 h-40 rounded-full bg-gradient-to-br from-purple-500/20 via-transparent to-cyan-500/20 p-1">
                  {/* Inner crystal */}
                  <div className="w-full h-full rounded-full bg-gradient-to-br from-[#1a1530] via-[#0f0a1a] to-[#1a1530] border-2 border-purple-500/30 flex items-center justify-center relative overflow-hidden">
                    {/* Crystal internal glow */}
                    <div className="absolute inset-0 bg-gradient-to-t from-purple-500/10 via-transparent to-cyan-500/10" />
                    
                    {/* Sparkle effects inside */}
                    <div className="absolute top-4 left-8 text-white/40 text-xs animate-pulse">✦</div>
                    <div className="absolute top-8 right-6 text-cyan-300/40 text-xs animate-pulse delay-500">✧</div>
                    <div className="absolute bottom-6 left-6 text-purple-300/40 text-xs animate-pulse delay-300">⋆</div>
                    
                    {/* Crystal ball content */}
                    <div className="relative text-center">
                      <Sparkles className="w-8 h-8 text-purple-400 mx-auto mb-1" />
                      <span className="text-sm text-gray-400">Summon Me</span>
                    </div>
                    
                    {/* Shine effect */}
                    <div className="absolute top-4 right-4 w-8 h-8 bg-white/10 rounded-full blur-sm" />
                  </div>
                </div>
                
                {/* Crystal stand */}
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-24 h-6 bg-gradient-to-b from-amber-800 to-amber-900 rounded-b-full" />
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-16 h-3 bg-gradient-to-b from-amber-700 to-amber-800 rounded-t-lg" />
              </motion.div>
            </div>

            {/* Contact Methods - Magical cards */}
            <div className="space-y-4">
              {contactMethods.map((method, index) => (
                <motion.a
                  key={method.label}
                  href={method.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 * index }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.02, x: 5 }}
                  className="block relative group"
                >
                  {/* Card glow on hover */}
                  <div className={`absolute -inset-0.5 bg-gradient-to-r ${method.color} rounded-xl blur opacity-0 group-hover:opacity-40 transition-opacity duration-300`} />
                  
                  <div className="relative flex items-center space-x-4 p-4 bg-gradient-to-br from-[#1a1530]/80 via-[#151025]/80 to-[#1a1530]/80 rounded-xl border border-purple-500/20 group-hover:border-purple-400/40 transition-colors backdrop-blur-sm">
                    {/* Icon with magical glow */}
                    <div className={`w-12 h-12 bg-gradient-to-br ${method.color} rounded-xl flex items-center justify-center text-white shadow-lg ${method.glow} group-hover:scale-110 transition-transform duration-300`}>
                      {method.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-white group-hover:text-purple-300 transition-colors" style={{ fontFamily: 'Georgia, serif' }}>
                        {method.label}
                      </h4>
                      <p className="text-gray-400 text-sm">
                        {method.value}
                      </p>
                    </div>
                    <Star className="w-4 h-4 text-purple-400/50 group-hover:text-purple-400 transition-colors" />
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Social Links - Magical orbs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="pt-6 border-t border-purple-500/20"
            >
              <h4 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2" style={{ fontFamily: 'Georgia, serif' }}>
                <span>🔗</span>
                <span>Mystical Portals</span>
              </h4>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.1 * index }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.15, rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                    className="relative w-14 h-14 bg-gradient-to-br from-purple-500/20 to-cyan-500/20 border border-purple-500/30 rounded-xl flex items-center justify-center text-gray-300 hover:text-purple-300 hover:border-purple-400/50 transition-all duration-300 group"
                  >
                    {social.icon}
                    <span className="absolute -top-1 -right-1 text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                      {social.emoji}
                    </span>
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* CV Download - Magic scroll */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: true }}
            >
              <motion.a
                href="/assets/CV.pdf"
                download="Muhammad_Zulfan_Anggadhiputra_CV.pdf"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-purple-400 hover:to-purple-500 transition-all duration-300 shadow-lg shadow-purple-500/25"
              >
                <span className="text-lg">📜</span>
                <Download size={18} />
                <span>Download Scroll (CV)</span>
              </motion.a>
            </motion.div>
          </motion.div>

          {/* RIGHT SIDE - Magical Message Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Form container with magical frame */}
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-500/20 via-cyan-500/20 to-pink-500/20 rounded-2xl blur-sm" />
            
            <div className="relative bg-gradient-to-br from-[#1a1530]/90 via-[#0f0a1a]/90 to-[#1a1530]/90 rounded-2xl border-2 border-purple-500/30 overflow-hidden backdrop-blur-sm">
              {/* Magical header */}
              <div className="p-6 bg-gradient-to-r from-purple-500/10 via-transparent to-cyan-500/10 border-b border-purple-500/20">
                <h3 className="text-2xl font-bold text-white flex items-center space-x-2" style={{ fontFamily: 'Georgia, serif' }}>
                  <span>✉️</span>
                  <span>Send a Magical Message</span>
                </h3>
                <p className="text-gray-400 text-sm mt-1">Your message will be delivered through the mystical void</p>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-6">
                {/* Name Input */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  viewport={{ once: true }}
                >
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-300 mb-2">
                    🧙 {t.contact.form.name}
                  </label>
                  <div className="relative group">
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full pl-12 pr-4 py-3 bg-purple-500/5 border border-purple-500/30 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-white placeholder-gray-500 group-hover:border-purple-400/50"
                      placeholder="Your mystical name"
                    />
                    <User className="absolute left-4 top-3.5 h-5 w-5 text-purple-400" />
                  </div>
                </motion.div>

                {/* Email Input */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-300 mb-2">
                    📧 {t.contact.form.email}
                  </label>
                  <div className="relative group">
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full pl-12 pr-4 py-3 bg-purple-500/5 border border-purple-500/30 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-white placeholder-gray-500 group-hover:border-purple-400/50"
                      placeholder="your.enchanted@mail.com"
                    />
                    <Mail className="absolute left-4 top-3.5 h-5 w-5 text-purple-400" />
                  </div>
                </motion.div>

                {/* Message Input */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  viewport={{ once: true }}
                >
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-300 mb-2">
                    💬 {t.contact.form.message}
                  </label>
                  <div className="relative group">
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={5}
                      className="w-full pl-12 pr-4 py-3 bg-purple-500/5 border border-purple-500/30 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-white placeholder-gray-500 resize-none group-hover:border-purple-400/50"
                      placeholder="Write your magical message here..."
                    />
                    <MessageCircle className="absolute left-4 top-3.5 h-5 w-5 text-purple-400" />
                  </div>
                </motion.div>

                {/* Submit Button */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  viewport={{ once: true }}
                >
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 text-white py-3 px-6 rounded-xl font-semibold hover:from-purple-400 hover:via-pink-400 hover:to-purple-400 focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-[#0a0e17] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg shadow-purple-500/25"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Casting Spell...</span>
                      </>
                    ) : (
                      <>
                        <Wand2 size={18} />
                        <span>Cast Message Spell</span>
                        <Send size={16} />
                      </>
                    )}
                  </motion.button>
                </motion.div>

                {/* Submit Status */}
                {submitStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className="text-center p-4 bg-gradient-to-r from-emerald-500/20 via-cyan-500/20 to-emerald-500/20 border border-emerald-500/30 text-emerald-300 rounded-xl"
                  >
                    <span className="text-2xl block mb-2">✨</span>
                    <span>Message sent successfully through the mystical realm!</span>
                  </motion.div>
                )}
              </form>

              {/* Decorative corner runes */}
              <div className="absolute top-4 left-4 text-purple-500/30 text-xs">◇</div>
              <div className="absolute top-4 right-4 text-purple-500/30 text-xs">◇</div>
              <div className="absolute bottom-4 left-4 text-purple-500/30 text-xs">◇</div>
              <div className="absolute bottom-4 right-4 text-purple-500/30 text-xs">◇</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
