'use client';

import { motion } from 'framer-motion';
import { Scroll, Sword, Shield, Sparkles, Star, BookOpen, Zap } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useState, useEffect } from 'react';

export default function SkillsSection() {
  const { t } = useLanguage();
  const [softSkillRotations, setSoftSkillRotations] = useState<number[]>([]);

  useEffect(() => {
    // Generate rotations only on client side to avoid hydration mismatch
    setSoftSkillRotations([...Array(6)].map(() => Math.random() * 8 - 4));
  }, []);

  const skillMissions = [
    {
      category: 'Frontend Mastery',
      icon: <Sword className="w-6 h-6" />,
      rank: 'S',
      rankColor: 'from-amber-400 to-amber-600',
      description: 'Master of the visual realm',
      skills: [
        { name: 'Delphi', level: 90, status: 'Mastered' },
        { name: 'PHP', level: 85, status: 'Advanced' },
        { name: 'HTML/CSS', level: 90, status: 'Mastered' },
        { name: 'JavaScript', level: 75, status: 'Proficient' },
      ]
    },
    {
      category: 'Backend Arts',
      icon: <Shield className="w-6 h-6" />,
      rank: 'A',
      rankColor: 'from-purple-400 to-purple-600',
      description: 'Guardian of server realms',
      skills: [
        { name: 'Java', level: 80, status: 'Advanced' },
        { name: 'Python', level: 70, status: 'Proficient' },
        { name: 'C++', level: 65, status: 'Learning' },
        { name: 'REST APIs', level: 80, status: 'Advanced' },
      ]
    },
    {
      category: 'Database Sorcery',
      icon: <BookOpen className="w-6 h-6" />,
      rank: 'A',
      rankColor: 'from-cyan-400 to-cyan-600',
      description: 'Keeper of sacred data',
      skills: [
        { name: 'MySQL', level: 85, status: 'Advanced' },
        { name: 'PostgreSQL', level: 80, status: 'Advanced' },
        { name: 'Oracle', level: 75, status: 'Proficient' },
        { name: 'Firebase', level: 70, status: 'Proficient' },
      ]
    },
    {
      category: 'Tool Enchantments',
      icon: <Zap className="w-6 h-6" />,
      rank: 'A',
      rankColor: 'from-emerald-400 to-emerald-600',
      description: 'Wielder of dev artifacts',
      skills: [
        { name: 'Git & GitHub', level: 85, status: 'Advanced' },
        { name: 'Visual Studio', level: 90, status: 'Mastered' },
        { name: 'VMware', level: 70, status: 'Proficient' },
        { name: 'Linux', level: 75, status: 'Proficient' },
      ]
    }
  ];

  const softSkills = [
    { name: 'Problem Solving', icon: '🧩' },
    { name: 'Team Collaboration', icon: '🤝' },
    { name: 'Communication', icon: '💬' },
    { name: 'Critical Thinking', icon: '🎯' },
    { name: 'Time Management', icon: '⏰' },
    { name: 'Adaptability', icon: '🔄' },
  ];

  const certifications = [
    { name: 'CCNA Certified', icon: '🏆' },
    { name: 'Network Security', icon: '🛡️' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Mastered': return 'text-amber-400';
      case 'Advanced': return 'text-purple-400';
      case 'Proficient': return 'text-cyan-400';
      case 'Learning': return 'text-emerald-400';
      default: return 'text-gray-400';
    }
  };

  const getProgressColor = (level: number) => {
    if (level >= 90) return 'from-amber-500 to-amber-400';
    if (level >= 80) return 'from-purple-500 to-purple-400';
    if (level >= 70) return 'from-cyan-500 to-cyan-400';
    return 'from-emerald-500 to-emerald-400';
  };

  return (
    <section id="skills" className="py-20 bg-[#0a0e17] relative overflow-hidden stained-glass-mosaic stained-glass-frame">
      {/* Background texture - cork board effect */}
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />
      
      {/* Ambient glow */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header - Mission Board Title */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-3 mb-4">
            <Scroll className="w-8 h-8 text-amber-400" />
            <h2 className="text-4xl font-bold text-white">
              {t.skills.title}
            </h2>
            <Scroll className="w-8 h-8 text-amber-400" />
          </div>
          <div className="section-divider-gothic" />
          <p className="text-lg text-gray-400 max-w-2xl mx-auto mt-4 italic">
            &ldquo;A collection of quests completed and skills acquired on my journey&rdquo;
          </p>
        </motion.div>

        {/* Mission Board */}
        <div className="relative">
          {/* Board Frame - Wooden look */}
          <div className="absolute -inset-4 bg-gradient-to-br from-amber-900/40 via-amber-800/30 to-amber-900/40 rounded-3xl" />
          <div className="absolute -inset-3 bg-[#1a1510] rounded-2xl border-4 border-amber-900/60 shadow-2xl" />
          
          {/* Board Surface - Cork texture */}
          <div className="relative bg-gradient-to-br from-[#2a2015] via-[#1f1810] to-[#2a2015] rounded-xl p-6 md:p-8 border border-amber-800/30">
            {/* Decorative corners */}
            <div className="absolute top-3 left-3 w-8 h-8 border-l-2 border-t-2 border-amber-600/50 rounded-tl-lg" />
            <div className="absolute top-3 right-3 w-8 h-8 border-r-2 border-t-2 border-amber-600/50 rounded-tr-lg" />
            <div className="absolute bottom-3 left-3 w-8 h-8 border-l-2 border-b-2 border-amber-600/50 rounded-bl-lg" />
            <div className="absolute bottom-3 right-3 w-8 h-8 border-r-2 border-b-2 border-amber-600/50 rounded-br-lg" />

            {/* Mission Notes Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {skillMissions.map((mission, index) => (
                <motion.div
                  key={mission.category}
                  initial={{ opacity: 0, y: 30, rotate: index % 2 === 0 ? -2 : 2 }}
                  whileInView={{ opacity: 1, y: 0, rotate: index % 2 === 0 ? -1 : 1 }}
                  transition={{ duration: 0.6, delay: 0.1 * index }}
                  viewport={{ once: true }}
                  whileHover={{ rotate: 0, scale: 1.02, y: -5 }}
                  className="relative group cursor-default"
                >
                  {/* Pin/Tack */}
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-red-500 to-red-700 shadow-lg shadow-red-500/50 border-2 border-red-400" />
                    <div className="w-1 h-3 bg-gray-600 mx-auto -mt-1 rounded-b" />
                  </div>

                  {/* Note Paper */}
                  <div className="relative bg-gradient-to-br from-[#f5e6d3] via-[#f0dcc5] to-[#e8d4bc] rounded-lg p-5 shadow-2xl transform transition-all duration-300 group-hover:shadow-amber-500/30">
                    {/* Paper texture overlay */}
                    <div className="absolute inset-0 opacity-20 rounded-lg pointer-events-none" style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                    }} />

                    {/* Torn paper edge effect on top */}
                    <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-b from-amber-100/50 to-transparent" />

                    {/* Content */}
                    <div className="relative">
                      {/* Header */}
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${mission.rankColor} flex items-center justify-center text-white shadow-lg`}>
                            {mission.icon}
                          </div>
                          <div>
                            <h3 className="text-lg font-bold text-gray-800" style={{ fontFamily: 'Georgia, serif' }}>
                              {mission.category}
                            </h3>
                            <p className="text-xs text-gray-600 italic">
                              {mission.description}
                            </p>
                          </div>
                        </div>
                        {/* Rank Badge - like a wax seal */}
                        <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${mission.rankColor} flex items-center justify-center shadow-lg ring-2 ring-white/50`}>
                          <span className="text-white font-bold text-xl drop-shadow-lg">{mission.rank}</span>
                        </div>
                      </div>

                      {/* Divider line - like handwritten underline */}
                      <div className="h-0.5 bg-gradient-to-r from-transparent via-amber-800/40 to-transparent mb-4" />

                      {/* Skills List */}
                      <div className="space-y-3">
                        {mission.skills.map((skill, skillIndex) => (
                          <div
                            key={skill.name}
                            className="group/skill"
                          >
                            <div className="flex items-center justify-between mb-1">
                              <div className="flex items-center space-x-2">
                                <Star className="w-3 h-3 text-amber-600 fill-amber-600" />
                                <span className="text-sm font-medium text-gray-800" style={{ fontFamily: 'Georgia, serif' }}>
                                  {skill.name}
                                </span>
                              </div>
                              <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${getStatusColor(skill.status)} bg-gray-800/80`}>
                                {skill.status}
                              </span>
                            </div>
                            {/* Progress bar - parchment style */}
                            <div className="h-2 bg-amber-900/30 rounded-full overflow-hidden border border-amber-800/40">
                              <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: `${skill.level}%` }}
                                transition={{ duration: 1, delay: 0.2 * skillIndex }}
                                viewport={{ once: true }}
                                className={`h-full bg-gradient-to-r ${getProgressColor(skill.level)} rounded-full relative`}
                              >
                                <div className="absolute inset-0 bg-white/30 animate-pulse" />
                              </motion.div>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Stamp/Seal watermark */}
                      <div className="absolute -bottom-1 -right-1 w-14 h-14 opacity-15 group-hover:opacity-25 transition-opacity duration-300 pointer-events-none">
                        <div className="w-full h-full rounded-full border-4 border-red-800 flex items-center justify-center transform rotate-12">
                          <Sparkles className="w-5 h-5 text-red-800" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Shadow under note */}
                  <div className="absolute -bottom-2 left-2 right-2 h-4 bg-black/30 blur-md rounded-full" />
                </motion.div>
              ))}
            </div>

            {/* Certifications - Pinned Badges */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
              className="mt-10 pt-8 border-t-2 border-dashed border-amber-800/40"
            >
              <div className="flex items-center justify-center space-x-2 mb-6">
                <span className="text-2xl">🏅</span>
                <h3 className="text-xl font-bold text-amber-200" style={{ fontFamily: 'Georgia, serif' }}>
                  Certifications & Achievements
                </h3>
                <span className="text-2xl">🏅</span>
              </div>

              <div className="flex flex-wrap justify-center gap-4 mb-8">
                {certifications.map((cert, index) => (
                  <motion.div
                    key={cert.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.1 * index }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.1, y: -3 }}
                    className="relative group"
                  >
                    {/* Pin */}
                    <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 shadow-lg z-10 border border-amber-300" />
                    
                    {/* Certificate card */}
                    <div className="bg-gradient-to-br from-amber-100 to-amber-200 px-5 py-3 rounded-lg shadow-xl border-2 border-amber-400/50 group-hover:shadow-amber-400/30 transition-all duration-300">
                      <div className="flex items-center space-x-2">
                        <span className="text-2xl">{cert.icon}</span>
                        <span className="text-sm font-bold text-gray-800" style={{ fontFamily: 'Georgia, serif' }}>
                          {cert.name}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Soft Skills - Sticky Notes */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="pt-6"
            >
              <div className="flex items-center justify-center space-x-2 mb-6">
                <Sparkles className="w-5 h-5 text-cyan-400" />
                <h3 className="text-xl font-bold text-cyan-200" style={{ fontFamily: 'Georgia, serif' }}>
                  Special Abilities
                </h3>
                <Sparkles className="w-5 h-5 text-cyan-400" />
              </div>

              <div className="flex flex-wrap justify-center gap-4">
                {softSkills.map((skill, index) => {
                  const colors = [
                    'from-yellow-200 to-yellow-300',
                    'from-pink-200 to-pink-300', 
                    'from-blue-200 to-blue-300',
                    'from-green-200 to-green-300',
                    'from-purple-200 to-purple-300',
                    'from-orange-200 to-orange-300',
                  ];
                  const rotation = softSkillRotations[index] || 0;
                  return (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1, rotate: rotation }}
                      transition={{ duration: 0.5, delay: 0.05 * index }}
                      viewport={{ once: true }}
                      whileHover={{ scale: 1.15, rotate: 0, y: -5 }}
                      className="relative group cursor-default"
                    >
                      {/* Small pin */}
                      <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-gradient-to-br from-cyan-400 to-cyan-600 shadow-lg z-10 border border-cyan-300" />
                      
                      {/* Sticky note */}
                      <div className={`bg-gradient-to-br ${colors[index]} px-4 py-3 rounded shadow-lg group-hover:shadow-xl transition-all duration-300 min-w-[120px]`}>
                        {/* Fold effect */}
                        <div className="absolute bottom-0 right-0 w-4 h-4 bg-gradient-to-br from-transparent to-black/10 rounded-tl" />
                        
                        <div className="flex flex-col items-center space-y-1">
                          <span className="text-2xl">{skill.icon}</span>
                          <span className="text-xs font-bold text-gray-700 text-center" style={{ fontFamily: 'Georgia, serif' }}>
                            {skill.name}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Legend/Key */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-10 flex flex-wrap justify-center gap-6 text-sm"
        >
          <div className="flex items-center space-x-2 bg-white/5 px-3 py-1.5 rounded-full">
            <div className="w-3 h-3 rounded-full bg-gradient-to-r from-amber-500 to-amber-400" />
            <span className="text-amber-400">Mastered (90%+)</span>
          </div>
          <div className="flex items-center space-x-2 bg-white/5 px-3 py-1.5 rounded-full">
            <div className="w-3 h-3 rounded-full bg-gradient-to-r from-purple-500 to-purple-400" />
            <span className="text-purple-400">Advanced (80%+)</span>
          </div>
          <div className="flex items-center space-x-2 bg-white/5 px-3 py-1.5 rounded-full">
            <div className="w-3 h-3 rounded-full bg-gradient-to-r from-cyan-500 to-cyan-400" />
            <span className="text-cyan-400">Proficient (70%+)</span>
          </div>
          <div className="flex items-center space-x-2 bg-white/5 px-3 py-1.5 rounded-full">
            <div className="w-3 h-3 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400" />
            <span className="text-emerald-400">Learning</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
