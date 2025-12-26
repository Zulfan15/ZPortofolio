'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Github, Calendar, Users, Code, Eye, Trophy, Gem, Crown, Sparkles } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export default function ProjectsSection() {
  const { t } = useLanguage();

  const projectData = [
    { 
      rarity: 'LEGENDARY',
      rarityColor: 'from-amber-400 via-yellow-400 to-amber-500',
      borderColor: 'border-amber-500/50',
      glowColor: 'shadow-amber-500/30',
      icon: '🛡️',
      gemIcon: <Crown className="w-5 h-5" />,
      stats: { power: 95, complexity: 90, innovation: 85 }
    },
    { 
      rarity: 'EPIC',
      rarityColor: 'from-purple-400 via-pink-400 to-purple-500',
      borderColor: 'border-purple-500/50',
      glowColor: 'shadow-purple-500/30',
      icon: '🧠',
      gemIcon: <Gem className="w-5 h-5" />,
      stats: { power: 90, complexity: 95, innovation: 92 }
    }
  ];

  const projectTechColors: { [key: string]: { bg: string; border: string; text: string } } = {
    'Delphi': { bg: 'bg-cyan-500/10', border: 'border-cyan-500/40', text: 'text-cyan-300' },
    'PHP': { bg: 'bg-purple-500/10', border: 'border-purple-500/40', text: 'text-purple-300' },
    'MySQL': { bg: 'bg-emerald-500/10', border: 'border-emerald-500/40', text: 'text-emerald-300' },
    'Arduino': { bg: 'bg-amber-500/10', border: 'border-amber-500/40', text: 'text-amber-300' },
    'ESP32': { bg: 'bg-rose-500/10', border: 'border-rose-500/40', text: 'text-rose-300' },
    'IoT': { bg: 'bg-blue-500/10', border: 'border-blue-500/40', text: 'text-blue-300' },
    'Python': { bg: 'bg-yellow-500/10', border: 'border-yellow-500/40', text: 'text-yellow-300' },
    'TensorFlow': { bg: 'bg-orange-500/10', border: 'border-orange-500/40', text: 'text-orange-300' },
    'Machine Learning': { bg: 'bg-pink-500/10', border: 'border-pink-500/40', text: 'text-pink-300' }
  };

  return (
    <section id="projects" className="py-20 bg-[#0f1521] relative overflow-hidden cathedral-glass stained-glass-frame">
      {/* Treasure room ambient lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(251,191,36,0.03)_0%,transparent_50%)]" />
      
      {/* Floating sparkles */}
      <div className="absolute top-24 left-16 text-amber-400/30 animate-pulse">✦</div>
      <div className="absolute top-48 right-24 text-purple-400/30 animate-pulse delay-300">✦</div>
      <div className="absolute bottom-32 left-1/3 text-cyan-400/30 animate-pulse delay-700">✦</div>
      <div className="absolute top-1/2 right-1/4 text-pink-400/30 animate-pulse delay-500">✦</div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title - Trophy Room style */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-3 mb-4">
            <Trophy className="w-8 h-8 text-amber-400" />
            <h2 className="text-4xl font-bold text-white" style={{ fontFamily: 'Georgia, serif' }}>
              {t.projects.title}
            </h2>
            <Trophy className="w-8 h-8 text-amber-400" />
          </div>
          <div className="section-divider-gothic" />
          <p className="text-lg text-gray-400 italic mt-4">
            &ldquo;Treasures forged through code and creativity&rdquo;
          </p>
        </motion.div>

        {/* Trophy Display Cases */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {t.projects.items.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 * index }}
              viewport={{ once: true }}
              className="relative group"
            >
              {/* Display case glow */}
              <div className={`absolute -inset-1 bg-gradient-to-r ${projectData[index].rarityColor} rounded-2xl blur-md opacity-20 group-hover:opacity-40 transition-opacity duration-500`} />
              
              {/* Glass display case */}
              <div className={`relative bg-gradient-to-br from-[#1a1f2e]/95 via-[#151a27]/95 to-[#1a1f2e]/95 rounded-2xl border-2 ${projectData[index].borderColor} overflow-hidden backdrop-blur-sm`}>
                {/* Glass reflection effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent pointer-events-none" />
                
                {/* Rarity banner */}
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${projectData[index].rarityColor}`} />
                
                {/* Display case top lighting */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-24 bg-gradient-to-b from-amber-400/10 to-transparent pointer-events-none" />

                <div className="relative p-8">
                  {/* Rarity badge */}
                  <motion.div
                    initial={{ scale: 0, rotate: -10 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    viewport={{ once: true }}
                    className={`absolute top-4 right-4 px-3 py-1 bg-gradient-to-r ${projectData[index].rarityColor} rounded-full flex items-center space-x-1 shadow-lg ${projectData[index].glowColor}`}
                  >
                    {projectData[index].gemIcon}
                    <span className="text-xs font-bold text-gray-900">{projectData[index].rarity}</span>
                  </motion.div>

                  {/* Project artifact display */}
                  <div className="flex items-start space-x-6 mb-6">
                    {/* Artifact pedestal */}
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ duration: 0.6, delay: 0.4, type: "spring" }}
                      viewport={{ once: true }}
                      className="relative"
                    >
                      {/* Glow ring */}
                      <div className={`absolute inset-0 bg-gradient-to-r ${projectData[index].rarityColor} rounded-2xl blur-lg opacity-30 animate-pulse`} />
                      <div className={`relative w-20 h-20 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl border-2 ${projectData[index].borderColor} flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300`}>
                        <span className="text-4xl">{projectData[index].icon}</span>
                      </div>
                      {/* Pedestal base */}
                      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-16 h-2 bg-gradient-to-r from-transparent via-gray-600 to-transparent rounded-full" />
                    </motion.div>

                    {/* Project info */}
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-purple-400 transition-all duration-300" style={{ fontFamily: 'Georgia, serif' }}>
                        {project.title}
                      </h3>
                      <p className="text-gray-400 mt-2 leading-relaxed text-sm">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  {/* Project stats - like item stats in RPG */}
                  <div className="mb-6 p-4 bg-black/30 rounded-xl border border-white/5">
                    <h4 className="text-xs font-bold text-gray-500 uppercase mb-3 flex items-center space-x-1">
                      <Sparkles size={12} />
                      <span>Artifact Properties</span>
                    </h4>
                    <div className="grid grid-cols-3 gap-4">
                      {Object.entries(projectData[index].stats).map(([stat, value]) => (
                        <div key={stat} className="text-center">
                          <div className="text-lg font-bold text-white">{value}</div>
                          <div className="text-xs text-gray-500 capitalize">{stat}</div>
                          <div className="mt-1 h-1 bg-gray-800 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${value}%` }}
                              transition={{ duration: 1, delay: 0.5 }}
                              viewport={{ once: true }}
                              className={`h-full bg-gradient-to-r ${projectData[index].rarityColor}`}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technologies - enchantments */}
                  <div className="mb-6">
                    <h4 className="text-xs font-bold text-gray-500 uppercase mb-3 flex items-center space-x-1">
                      <Code size={12} />
                      <span>Enchantments</span>
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => {
                        const colors = projectTechColors[tech] || { bg: 'bg-gray-500/10', border: 'border-gray-500/40', text: 'text-gray-300' };
                        return (
                          <span
                            key={tech}
                            className={`px-3 py-1 ${colors.bg} border ${colors.border} ${colors.text} rounded-lg text-xs font-medium flex items-center space-x-1`}
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-current opacity-60" />
                            <span>{tech}</span>
                          </span>
                        );
                      })}
                    </div>
                  </div>

                  {/* Project metadata */}
                  <div className="flex items-center justify-between mb-6 text-xs text-gray-500">
                    <div className="flex items-center space-x-4">
                      <span className="flex items-center space-x-1">
                        <Calendar size={12} />
                        <span>{project.period}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Users size={12} />
                        <span>{index === 0 ? 'Team Project' : 'Solo Research'}</span>
                      </span>
                    </div>
                    <span className="flex items-center space-x-1">
                      <Eye size={12} />
                      <span>{index === 0 ? 'IoT Security' : 'Deep Learning'}</span>
                    </span>
                  </div>

                  {/* Action buttons */}
                  <div className="flex space-x-3">
                    <motion.a
                      href={index === 0 ? "https://github.com/Zulfan15/iot-security-project" : "https://github.com/Zulfan15/ai-research-project"}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      aria-label={`View ${project.title} on GitHub`}
                      className="flex-1 flex items-center justify-center space-x-2 bg-white/5 border border-white/20 text-white px-4 py-2.5 rounded-xl hover:bg-white/10 hover:border-cyan-400/50 transition-all duration-300 text-sm font-medium"
                    >
                      <Github size={16} />
                      <span>View Source</span>
                    </motion.a>
                    
                    {index === 0 && (
                      <motion.a
                        href="https://github.com/Zulfan15/iot-security-project#demo"
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        aria-label="View project demo"
                        className={`flex items-center justify-center space-x-2 bg-gradient-to-r ${projectData[index].rarityColor} text-gray-900 px-4 py-2.5 rounded-xl font-semibold shadow-lg ${projectData[index].glowColor} transition-all duration-300 text-sm`}
                      >
                        <ExternalLink size={16} />
                        <span>Live Demo</span>
                      </motion.a>
                    )}
                  </div>
                </div>

                {/* Bottom display lighting */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-16 bg-gradient-to-t from-amber-400/5 to-transparent pointer-events-none" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Collection Summary */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="relative"
        >
          {/* Decorative frame */}
          <div className="absolute -inset-1 bg-gradient-to-r from-amber-500/20 via-purple-500/20 to-cyan-500/20 rounded-2xl blur-sm" />
          
          <div className="relative bg-gradient-to-br from-[#1a1510]/90 to-[#151210]/90 rounded-2xl border border-amber-800/30 p-8 text-center overflow-hidden">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-5" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M54.627 0l.83.828-1.415 1.415L51.8 0h2.827zM5.373 0l-.83.828L5.96 2.243 8.2 0H5.374zM48.97 0l3.657 3.657-1.414 1.414L46.143 0h2.828zM11.03 0L7.372 3.657 8.787 5.07 13.857 0H11.03zm32.284 0L49.8 6.485 48.384 7.9l-7.9-7.9h2.83zM16.686 0L10.2 6.485 11.616 7.9l7.9-7.9h-2.83zM22.344 0L13.858 8.485 15.272 9.9l9.9-9.9h-2.828zM32 0l-3.486 3.485-1.414-1.414L30.172 0H32zM0 5.373l.828-.83 1.415 1.415L0 8.2V5.374zm0 5.656l.828-.829 5.072 5.072-1.414 1.414L0 11.03v.001zm0 5.656l.828-.828 8.728 8.728-1.414 1.414L0 16.686v.001zm0 5.657l.828-.828L13.556 28.3l-1.414 1.414L0 22.343v.001zM0 28l.828-.828L18.97 36.314l-1.414 1.414L0 28.001V28z' fill='%23ffffff' fill-opacity='0.4' fill-rule='evenodd'/%3E%3C/svg%3E")`,
            }} />

            <div className="relative">
              <h3 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: 'Georgia, serif' }}>
                🏛️ Ready for New Expeditions
              </h3>
              <p className="text-gray-400 max-w-2xl mx-auto mb-6">
                My treasure vault awaits more legendary artifacts. Interested in crafting something extraordinary together?
              </p>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-500 text-gray-900 px-8 py-3 rounded-xl font-bold shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 transition-all duration-300"
              >
                <Gem size={18} />
                <span>Join My Quest</span>
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
