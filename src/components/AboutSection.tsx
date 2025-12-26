'use client';

import { motion } from 'framer-motion';
import { MapPin, Mail, Phone, Globe, Zap, Shield, Flame, Star, Sparkles } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export default function AboutSection() {
  const { t } = useLanguage();

  const characterStats = [
    { name: 'Programming', value: 85, maxValue: 100, icon: '⚔️', color: 'from-cyan-500 to-cyan-400' },
    { name: 'Database', value: 80, maxValue: 100, icon: '🛡️', color: 'from-purple-500 to-purple-400' },
    { name: 'Problem Solving', value: 90, maxValue: 100, icon: '🧠', color: 'from-amber-500 to-amber-400' },
    { name: 'Teamwork', value: 85, maxValue: 100, icon: '🤝', color: 'from-emerald-500 to-emerald-400' },
  ];

  const achievements = [
    { icon: '🎓', title: 'Teaching Assistant', desc: 'Database & OOP Courses' },
    { icon: '💼', title: 'Internship', desc: 'PT Dwi Purwa Teknologi' },
    { icon: '🔬', title: 'Researcher', desc: 'IoT & Deep Learning' },
    { icon: '🏆', title: 'HCIA Certified', desc: 'Huawei Security' },
  ];

  return (
    <section id="about" className="py-20 bg-[#0a0e17] relative overflow-hidden cathedral-glass stained-glass-frame">
      {/* RPG-style background pattern */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M40 0l40 40-40 40L0 40z' fill-opacity='.1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />
      
      {/* Magical particles */}
      <div className="absolute top-20 left-10 w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
      <div className="absolute top-40 right-20 w-3 h-3 bg-purple-400 rounded-full animate-pulse delay-300" />
      <div className="absolute bottom-32 left-1/4 w-2 h-2 bg-amber-400 rounded-full animate-pulse delay-700" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title with ornamental design */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-3 mb-4">
            <Shield className="w-8 h-8 text-cyan-400" />
            <h2 className="text-4xl font-bold text-white">
              {t.about.title}
            </h2>
            <Shield className="w-8 h-8 text-cyan-400" />
          </div>
          <div className="section-divider-gothic" />
          <p className="text-lg text-gray-400 italic mt-4">
            &ldquo;The profile of an aspiring developer on their quest&rdquo;
          </p>
        </motion.div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          {/* CHARACTER CARD - Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -50, rotateY: -10 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="xl:col-span-5"
          >
            <div className="relative">
              {/* Card glow effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-amber-500 rounded-2xl blur-sm opacity-30" />
              
              {/* Main Character Card */}
              <div className="relative bg-gradient-to-br from-[#1a1f2e] via-[#151a27] to-[#1a1f2e] rounded-2xl border-2 border-cyan-500/30 overflow-hidden">
                {/* Card Header - Character Name Banner */}
                <div className="relative bg-gradient-to-r from-cyan-600/20 via-purple-600/20 to-cyan-600/20 p-6 border-b border-cyan-500/30">
                  {/* Decorative corners */}
                  <div className="absolute top-2 left-2 w-6 h-6 border-l-2 border-t-2 border-amber-400/50" />
                  <div className="absolute top-2 right-2 w-6 h-6 border-r-2 border-t-2 border-amber-400/50" />
                  
                  <div className="text-center">
                    {/* Level Badge */}
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.3 }}
                      viewport={{ once: true }}
                      className="inline-flex items-center space-x-1 bg-gradient-to-r from-amber-500 to-amber-600 text-gray-900 px-3 py-1 rounded-full text-xs font-bold mb-3 shadow-lg shadow-amber-500/30"
                    >
                      <Star className="w-3 h-3 fill-current" />
                      <span>LVL 22 • DEVELOPER</span>
                      <Star className="w-3 h-3 fill-current" />
                    </motion.div>
                    
                    <h3 className="text-2xl font-bold text-white mb-1" style={{ fontFamily: 'Georgia, serif' }}>
                      Muhammad Zulfan A.
                    </h3>
                    <p className="text-cyan-400 text-sm font-medium">
                      Full Stack Developer • Student
                    </p>
                  </div>
                </div>

                {/* Character Stats */}
                <div className="p-6 space-y-4">
                  <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider flex items-center space-x-2">
                    <Flame className="w-4 h-4 text-orange-400" />
                    <span>Character Stats</span>
                  </h4>
                  
                  {characterStats.map((stat, index) => (
                    <motion.div
                      key={stat.name}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.1 * index }}
                      viewport={{ once: true }}
                      className="group"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center space-x-2">
                          <span className="text-lg">{stat.icon}</span>
                          <span className="text-sm font-medium text-gray-300">{stat.name}</span>
                        </div>
                        <span className="text-xs font-bold text-cyan-400">{stat.value}/{stat.maxValue}</span>
                      </div>
                      {/* HP/MP style bar */}
                      <div className="relative h-3 bg-gray-800 rounded-full overflow-hidden border border-gray-700">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${stat.value}%` }}
                          transition={{ duration: 1, delay: 0.2 * index }}
                          viewport={{ once: true }}
                          className={`absolute inset-y-0 left-0 bg-gradient-to-r ${stat.color} rounded-full`}
                        >
                          {/* Shine effect */}
                          <div className="absolute inset-0 bg-gradient-to-b from-white/30 to-transparent h-1/2 rounded-full" />
                        </motion.div>
                        {/* Grid lines for RPG feel */}
                        <div className="absolute inset-0 flex">
                          {[...Array(10)].map((_, i) => (
                            <div key={i} className="flex-1 border-r border-gray-700/50 last:border-r-0" />
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Special Abilities */}
                <div className="p-6 pt-0">
                  <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider flex items-center space-x-2 mb-4">
                    <Zap className="w-4 h-4 text-yellow-400" />
                    <span>Special Abilities</span>
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {['Delphi Master', 'PHP Wizard', 'MySQL Sage', 'Java Knight'].map((ability, index) => (
                      <motion.span
                        key={ability}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4, delay: 0.1 * index }}
                        viewport={{ once: true }}
                        className="px-3 py-1 bg-gradient-to-r from-purple-500/20 to-purple-600/20 border border-purple-500/40 text-purple-300 rounded-full text-xs font-medium"
                      >
                        ✦ {ability}
                      </motion.span>
                    ))}
                  </div>
                </div>

                {/* Card Footer - Contact Quick Access */}
                <div className="p-6 bg-gradient-to-r from-cyan-600/10 via-transparent to-purple-600/10 border-t border-cyan-500/30">
                  <div className="grid grid-cols-2 gap-3">
                    <a href={`mailto:${t.about.email}`} className="flex items-center space-x-2 text-gray-400 hover:text-cyan-400 transition-colors text-sm">
                      <Mail size={16} />
                      <span className="truncate">Email</span>
                    </a>
                    <a href={`tel:${t.about.phone}`} className="flex items-center space-x-2 text-gray-400 hover:text-emerald-400 transition-colors text-sm">
                      <Phone size={16} />
                      <span className="truncate">Phone</span>
                    </a>
                    <div className="flex items-center space-x-2 text-gray-400 text-sm">
                      <MapPin size={16} />
                      <span className="truncate">{t.about.location}</span>
                    </div>
                    <a href="https://z-portofolio-rho.vercel.app/" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 text-gray-400 hover:text-purple-400 transition-colors text-sm">
                      <Globe size={16} />
                      <span className="truncate">Website</span>
                    </a>
                  </div>
                </div>

                {/* Decorative bottom corners */}
                <div className="absolute bottom-2 left-2 w-6 h-6 border-l-2 border-b-2 border-amber-400/50" />
                <div className="absolute bottom-2 right-2 w-6 h-6 border-r-2 border-b-2 border-amber-400/50" />
              </div>
            </div>
          </motion.div>

          {/* RIGHT SIDE - Bio & Achievements */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="xl:col-span-7 space-y-6"
          >
            {/* Bio Scroll */}
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-amber-500/20 to-amber-600/20 rounded-xl blur-sm" />
              <div className="relative bg-gradient-to-br from-[#2a2418] via-[#1f1a12] to-[#2a2418] rounded-xl border border-amber-800/40 p-6 overflow-hidden">
                {/* Parchment texture overlay */}
                <div className="absolute inset-0 opacity-10" style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                }} />
                
                <div className="relative">
                  <div className="flex items-center space-x-2 mb-4">
                    <Sparkles className="w-5 h-5 text-amber-400" />
                    <h4 className="text-lg font-bold text-amber-200" style={{ fontFamily: 'Georgia, serif' }}>
                      Character Biography
                    </h4>
                  </div>
                  <p className="text-gray-300 leading-relaxed" style={{ fontFamily: 'Georgia, serif' }}>
                    {t.about.description}
                  </p>
                </div>
              </div>
            </div>

            {/* Achievement Cards */}
            <div>
              <h4 className="text-lg font-bold text-white mb-4 flex items-center space-x-2">
                <span className="text-2xl">🏆</span>
                <span>Achievements Unlocked</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {achievements.map((achievement, index) => (
                  <motion.div
                    key={achievement.title}
                    initial={{ opacity: 0, y: 20, scale: 0.9 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.1 * index }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="relative group cursor-default"
                  >
                    {/* Glowing border on hover */}
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-xl opacity-0 group-hover:opacity-50 blur transition-opacity duration-300" />
                    
                    <div className="relative bg-gradient-to-br from-[#1a1f2e] to-[#151a27] rounded-xl border border-white/10 p-4 flex items-center space-x-4 group-hover:border-cyan-500/50 transition-colors">
                      {/* Achievement Icon */}
                      <div className="w-14 h-14 bg-gradient-to-br from-amber-500/20 to-amber-600/20 rounded-xl flex items-center justify-center border border-amber-500/30 shadow-lg shadow-amber-500/10 group-hover:scale-110 transition-transform duration-300">
                        <span className="text-2xl">{achievement.icon}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h5 className="font-bold text-white text-sm group-hover:text-cyan-400 transition-colors truncate">
                          {achievement.title}
                        </h5>
                        <p className="text-gray-400 text-xs truncate">
                          {achievement.desc}
                        </p>
                        {/* XP Gained badge */}
                        <span className="inline-block mt-1 px-2 py-0.5 bg-emerald-500/20 text-emerald-400 text-xs rounded-full border border-emerald-500/30">
                          +500 XP
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Party Status / Quick Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="grid grid-cols-4 gap-3"
            >
              {[
                { icon: '⚔️', label: 'Languages', value: '7+' },
                { icon: '📊', label: 'Projects', value: '10+' },
                { icon: '🤖', label: 'AI/ML', value: '2+' },
                { icon: '📅', label: 'Years', value: '2+' },
              ].map((stat, index) => (
                <div key={stat.label} className="text-center bg-white/5 rounded-xl p-3 border border-white/10 hover:border-cyan-500/30 transition-colors">
                  <div className="text-2xl mb-1">{stat.icon}</div>
                  <div className="text-xl font-bold text-white">{stat.value}</div>
                  <div className="text-xs text-gray-400">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
