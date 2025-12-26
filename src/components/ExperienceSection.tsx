'use client';

import { motion } from 'framer-motion';
import { Calendar, Building, CheckCircle, Scroll, Swords, Trophy, MapPin } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export default function ExperienceSection() {
  const { t } = useLanguage();

  const questData = [
    { 
      questType: 'MAIN QUEST',
      difficulty: '★★★★☆',
      reward: '+1000 XP',
      status: 'COMPLETED',
      statusColor: 'from-emerald-500 to-emerald-600',
      icon: '🗄️',
      mapLocation: 'Academic Realm'
    },
    { 
      questType: 'MAIN QUEST',
      difficulty: '★★★★☆',
      reward: '+1000 XP',
      status: 'COMPLETED',
      statusColor: 'from-emerald-500 to-emerald-600',
      icon: '☕',
      mapLocation: 'Academic Realm'
    },
    { 
      questType: 'SIDE QUEST',
      difficulty: '★★★★★',
      reward: '+2000 XP',
      status: 'COMPLETED',
      statusColor: 'from-emerald-500 to-emerald-600',
      icon: '💼',
      mapLocation: 'Corporate Kingdom'
    },
    { 
      questType: 'EPIC QUEST',
      difficulty: '★★★★★',
      reward: '+5000 XP',
      status: 'IN PROGRESS',
      statusColor: 'from-amber-500 to-amber-600',
      icon: '🚀',
      mapLocation: 'Digital Frontier'
    }
  ];

  const experienceSkills = [
    ['Delphi 7', 'Database Design', 'SQL', 'Teaching'],
    ['Java', 'OOP', 'Software Architecture', 'Mentoring'],
    ['PHP', 'MySQL', 'Web Development', 'Team Work'],
    ['Problem Solving', 'Communication', 'Leadership', 'Innovation']
  ];

  return (
    <section id="experience" className="py-20 bg-[#0a0e17] relative overflow-hidden cathedral-glass stained-glass-frame">
      {/* Quest map background pattern */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />
      
      {/* Glowing quest markers */}
      <div className="absolute top-32 left-16 w-3 h-3 bg-yellow-400 rounded-full animate-ping" />
      <div className="absolute top-64 right-24 w-3 h-3 bg-cyan-400 rounded-full animate-ping delay-500" />
      <div className="absolute bottom-48 left-1/4 w-3 h-3 bg-purple-400 rounded-full animate-ping delay-1000" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title - Quest Log style */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-3 mb-4">
            <Swords className="w-8 h-8 text-amber-400" />
            <h2 className="text-4xl font-bold text-white" style={{ fontFamily: 'Georgia, serif' }}>
              {t.experience.title}
            </h2>
            <Swords className="w-8 h-8 text-amber-400 scale-x-[-1]" />
          </div>
          <div className="section-divider-gothic" />
          <p className="text-lg text-gray-400 italic mt-4">
            &ldquo;Adventures completed in the realm of professional development&rdquo;
          </p>
        </motion.div>

        {/* Quest Log Book */}
        <div className="max-w-5xl mx-auto">
          {/* Journal cover decoration */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="flex items-center justify-center space-x-4 mb-8"
          >
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-amber-500/50 to-amber-500" />
            <div className="flex items-center space-x-2 px-4 py-2 bg-amber-500/10 rounded-full border border-amber-500/30">
              <Scroll className="w-5 h-5 text-amber-400" />
              <span className="text-amber-400 font-bold text-sm">QUEST LOG</span>
            </div>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent via-amber-500/50 to-amber-500" />
          </motion.div>

          {/* Quest entries */}
          <div className="space-y-6">
            {t.experience.jobs.map((job, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.1 * index }}
                viewport={{ once: true }}
                className="relative"
              >
                {/* Quest Card */}
                <div className="relative bg-gradient-to-br from-[#1a1510] via-[#151210] to-[#1a1510] rounded-xl border-2 border-amber-900/50 overflow-hidden group hover:border-amber-700/70 transition-colors duration-300">
                  {/* Parchment texture */}
                  <div className="absolute inset-0 opacity-10" style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                  }} />

                  {/* Quest type banner */}
                  <div className="absolute top-0 right-0 px-4 py-1 bg-gradient-to-l from-amber-600/30 to-transparent">
                    <span className="text-amber-400 text-xs font-bold tracking-wider">
                      {questData[index]?.questType || 'QUEST'}
                    </span>
                  </div>

                  <div className="relative p-6">
                    {/* Quest header */}
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-4">
                      <div className="flex items-start space-x-4">
                        {/* Quest icon */}
                        <motion.div
                          initial={{ scale: 0, rotate: -180 }}
                          whileInView={{ scale: 1, rotate: 0 }}
                          transition={{ duration: 0.6, delay: 0.2 }}
                          viewport={{ once: true }}
                          className="w-16 h-16 bg-gradient-to-br from-amber-600/30 to-amber-800/30 rounded-xl border-2 border-amber-600/50 flex items-center justify-center shadow-lg shadow-amber-500/10 group-hover:scale-110 transition-transform duration-300"
                        >
                          <span className="text-3xl">{questData[index]?.icon || '⚔️'}</span>
                        </motion.div>

                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-amber-100 group-hover:text-amber-400 transition-colors" style={{ fontFamily: 'Georgia, serif' }}>
                            {job.title}
                          </h3>
                          <div className="flex items-center space-x-2 text-amber-400/80 mt-1">
                            <Building size={14} />
                            <span className="text-sm font-medium">{job.company}</span>
                          </div>
                          <div className="flex items-center space-x-4 mt-2 text-gray-500 text-xs">
                            <span className="flex items-center space-x-1">
                              <Calendar size={12} />
                              <span>{job.period}</span>
                            </span>
                            <span className="flex items-center space-x-1">
                              <MapPin size={12} />
                              <span>{questData[index]?.mapLocation || 'Unknown'}</span>
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Quest status & difficulty */}
                      <div className="flex flex-col items-end space-y-2 mt-4 lg:mt-0">
                        <span className={`px-3 py-1 bg-gradient-to-r ${questData[index]?.statusColor || 'from-gray-500 to-gray-600'} text-white text-xs font-bold rounded-full shadow-lg`}>
                          {questData[index]?.status || 'UNKNOWN'}
                        </span>
                        <span className="text-amber-400 text-sm">
                          {questData[index]?.difficulty || '★★★☆☆'}
                        </span>
                        <span className="text-emerald-400 text-xs font-bold">
                          {questData[index]?.reward || '+500 XP'}
                        </span>
                      </div>
                    </div>

                    {/* Quest objectives */}
                    <div className="mt-4 p-4 bg-black/20 rounded-lg border border-amber-900/30">
                      <h4 className="text-sm font-bold text-amber-300 mb-3 flex items-center space-x-2">
                        <Trophy size={14} />
                        <span>Quest Objectives</span>
                      </h4>
                      <ul className="space-y-2">
                        {job.description.map((desc, descIndex) => (
                          <li
                            key={descIndex}
                            className="flex items-start space-x-3 text-gray-300 text-sm"
                          >
                            <CheckCircle size={16} className="text-emerald-400 mt-0.5 flex-shrink-0" />
                            <span className="leading-relaxed">{desc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Skills gained (loot) */}
                    <div className="mt-4 pt-4 border-t border-amber-900/30">
                      <h4 className="text-xs font-bold text-gray-500 uppercase mb-2 flex items-center space-x-1">
                        <span>🎁</span>
                        <span>Skills Acquired</span>
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {experienceSkills[index % experienceSkills.length].map((skill) => (
                          <span 
                            key={skill} 
                            className="px-2 py-1 bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs rounded font-medium"
                          >
                            + {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Decorative corner elements */}
                  <div className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 border-amber-600/30" />
                  <div className="absolute top-2 right-2 w-4 h-4 border-r-2 border-t-2 border-amber-600/30" />
                  <div className="absolute bottom-2 left-2 w-4 h-4 border-l-2 border-b-2 border-amber-600/30" />
                  <div className="absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 border-amber-600/30" />
                </div>

                {/* Connecting line between quests */}
                {index < t.experience.jobs.length - 1 && (
                  <div className="flex justify-center py-2">
                    <div className="w-px h-8 bg-gradient-to-b from-amber-500/50 to-amber-500/10" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Quest log summary */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
            className="mt-10 p-6 bg-gradient-to-r from-emerald-500/10 via-cyan-500/10 to-purple-500/10 rounded-xl border border-cyan-500/20 text-center"
          >
            <div className="flex flex-wrap justify-center gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-emerald-400">3+</div>
                <div className="text-xs text-gray-400">Quests Completed</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-amber-400">1</div>
                <div className="text-xs text-gray-400">Quest In Progress</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-cyan-400">8000+</div>
                <div className="text-xs text-gray-400">Total XP Earned</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-400">LVL 22</div>
                <div className="text-xs text-gray-400">Current Level</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
