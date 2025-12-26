'use client';

import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, Award, BookOpen, Feather, Star } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export default function EducationSection() {
  const { t } = useLanguage();

  const subjects = [
    { name: 'Database Systems', icon: '📊' },
    { name: 'Object-Oriented Programming', icon: '☕' },
    { name: 'Network Security', icon: '🔒' },
    { name: 'Machine Learning', icon: '🧠' },
    { name: 'Software Engineering', icon: '⚙️' },
    { name: 'Web Development', icon: '🌐' }
  ];

  const achievements = [
    { title: 'Teaching Assistant', desc: 'Database Programming', year: '2023-2024' },
    { title: 'Teaching Assistant', desc: 'OOP Course', year: '2024' },
    { title: 'HCIA Security', desc: 'Huawei Certified', year: '2024' },
  ];

  return (
    <section id="education" className="py-20 bg-[#0f1521] relative overflow-hidden stained-glass-mosaic stained-glass-frame">
      {/* Ancient library background pattern */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23ffffff' fill-opacity='0.4' fill-rule='evenodd'/%3E%3C/svg%3E")`,
      }} />
      
      {/* Floating candle lights */}
      <div className="absolute top-20 left-20 w-4 h-4 bg-amber-400 rounded-full blur-md animate-pulse" />
      <div className="absolute top-40 right-32 w-3 h-3 bg-amber-300 rounded-full blur-md animate-pulse delay-500" />
      <div className="absolute bottom-32 left-1/3 w-4 h-4 bg-amber-400 rounded-full blur-md animate-pulse delay-1000" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title - Ancient tome style */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-3 mb-4">
            <BookOpen className="w-8 h-8 text-amber-400" />
            <h2 className="text-4xl font-bold text-white" style={{ fontFamily: 'Georgia, serif' }}>
              {t.education.title}
            </h2>
            <BookOpen className="w-8 h-8 text-amber-400" />
          </div>
          <div className="section-divider-gothic" />
          <p className="text-lg text-gray-400 italic mt-4" style={{ fontFamily: 'Georgia, serif' }}>
            &ldquo;The chronicles of knowledge and academic pursuits&rdquo;
          </p>
        </motion.div>

        {/* ANCIENT BOOK/TOME */}
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50, rotateX: 10 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Book shadow */}
            <div className="absolute -bottom-4 left-4 right-4 h-8 bg-black/40 blur-xl rounded-full" />
            
            {/* Book cover/spine effect */}
            <div className="absolute -left-3 top-4 bottom-4 w-6 bg-gradient-to-r from-amber-900 via-amber-800 to-amber-900 rounded-l-lg shadow-xl" />
            
            {/* Main book content */}
            <div className="relative bg-gradient-to-br from-[#f5e6d3] via-[#f0dcc5] to-[#e8d4bc] rounded-r-lg rounded-l-sm shadow-2xl overflow-hidden border-4 border-amber-900/50">
              {/* Page texture */}
              <div className="absolute inset-0 opacity-30" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
              }} />

              {/* Decorative corner ornaments */}
              <div className="absolute top-4 left-4 w-16 h-16 border-l-4 border-t-4 border-amber-800/40 rounded-tl-lg" />
              <div className="absolute top-4 right-4 w-16 h-16 border-r-4 border-t-4 border-amber-800/40 rounded-tr-lg" />
              <div className="absolute bottom-4 left-4 w-16 h-16 border-l-4 border-b-4 border-amber-800/40 rounded-bl-lg" />
              <div className="absolute bottom-4 right-4 w-16 h-16 border-r-4 border-b-4 border-amber-800/40 rounded-br-lg" />

              {/* Book content */}
              <div className="relative p-8 md:p-12">
                {/* Chapter header */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  viewport={{ once: true }}
                  className="text-center mb-8"
                >
                  <div className="flex items-center justify-center space-x-2 mb-2">
                    <Feather className="w-5 h-5 text-amber-700" />
                    <span className="text-amber-800 text-sm font-medium tracking-widest uppercase">Chapter I</span>
                    <Feather className="w-5 h-5 text-amber-700 scale-x-[-1]" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-800 mb-2" style={{ fontFamily: 'Georgia, serif' }}>
                    Academic Journey
                  </h3>
                  <div className="h-0.5 w-48 mx-auto bg-gradient-to-r from-transparent via-amber-700 to-transparent" />
                </motion.div>

                {/* Two column layout like book pages */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                  {/* Left Page - University Info */}
                  <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="space-y-6"
                  >
                    {/* University Seal/Emblem */}
                    <div className="flex items-start space-x-4">
                      <div className="w-20 h-20 bg-gradient-to-br from-amber-600 to-amber-800 rounded-full flex items-center justify-center shadow-lg border-4 border-amber-700 flex-shrink-0">
                        <GraduationCap className="w-10 h-10 text-amber-100" />
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-gray-800" style={{ fontFamily: 'Georgia, serif' }}>
                          {t.education.university}
                        </h4>
                        <p className="text-amber-700 font-semibold text-lg">
                          {t.education.degree}
                        </p>
                      </div>
                    </div>

                    {/* Period & Location - handwritten style */}
                    <div className="space-y-3 pl-4 border-l-2 border-amber-700/30">
                      <div className="flex items-center space-x-3 text-gray-700">
                        <Calendar size={18} className="text-amber-700" />
                        <span className="italic" style={{ fontFamily: 'Georgia, serif' }}>{t.education.period}</span>
                      </div>
                      <div className="flex items-center space-x-3 text-gray-700">
                        <MapPin size={18} className="text-amber-700" />
                        <span className="italic" style={{ fontFamily: 'Georgia, serif' }}>{t.education.location}</span>
                      </div>
                    </div>

                    {/* Wax seal decoration */}
                    <div className="flex justify-center pt-4">
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        whileInView={{ scale: 1, rotate: 0 }}
                        transition={{ duration: 0.8, delay: 0.6, type: "spring" }}
                        viewport={{ once: true }}
                        className="relative w-24 h-24"
                      >
                        <div className="absolute inset-0 bg-gradient-to-br from-red-600 via-red-700 to-red-800 rounded-full shadow-xl" />
                        <div className="absolute inset-2 bg-gradient-to-br from-red-500 to-red-700 rounded-full flex items-center justify-center">
                          <Star className="w-8 h-8 text-red-200 fill-red-200" />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent rounded-full h-1/2" />
                      </motion.div>
                    </div>
                  </motion.div>

                  {/* Right Page - Subjects & Achievements */}
                  <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    viewport={{ once: true }}
                    className="space-y-6"
                  >
                    {/* Subjects studied */}
                    <div>
                      <h5 className="text-lg font-bold text-gray-800 mb-4 flex items-center space-x-2" style={{ fontFamily: 'Georgia, serif' }}>
                        <BookOpen size={18} className="text-amber-700" />
                        <span>Subjects Mastered</span>
                      </h5>
                      <div className="grid grid-cols-2 gap-2">
                        {subjects.map((subject, index) => (
                          <motion.div
                            key={subject.name}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.1 * index }}
                            viewport={{ once: true }}
                            className="flex items-center space-x-2 text-gray-700 text-sm py-1"
                          >
                            <span className="text-lg">{subject.icon}</span>
                            <span style={{ fontFamily: 'Georgia, serif' }}>{subject.name}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* Achievements list */}
                    <div>
                      <h5 className="text-lg font-bold text-gray-800 mb-4 flex items-center space-x-2" style={{ fontFamily: 'Georgia, serif' }}>
                        <Award size={18} className="text-amber-700" />
                        <span>Honors & Achievements</span>
                      </h5>
                      <div className="space-y-3">
                        {achievements.map((achievement, index) => (
                          <motion.div
                            key={achievement.title + index}
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 * index }}
                            viewport={{ once: true }}
                            className="flex items-start space-x-3 p-3 bg-amber-100/50 rounded-lg border border-amber-300/50"
                          >
                            <div className="w-8 h-8 bg-gradient-to-br from-amber-500 to-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                              <span className="text-white text-xs font-bold">✓</span>
                            </div>
                            <div className="flex-1">
                              <h6 className="font-bold text-gray-800 text-sm" style={{ fontFamily: 'Georgia, serif' }}>
                                {achievement.title}
                              </h6>
                              <p className="text-gray-600 text-xs">{achievement.desc}</p>
                              <span className="text-amber-700 text-xs italic">{achievement.year}</span>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Book page fold line */}
                <div className="hidden lg:block absolute top-0 bottom-0 left-1/2 w-px bg-gradient-to-b from-transparent via-amber-800/20 to-transparent" />

                {/* Page number */}
                <div className="text-center mt-8 text-amber-700/60 text-sm" style={{ fontFamily: 'Georgia, serif' }}>
                  — 1 —
                </div>
              </div>
            </div>

            {/* Book pages edge effect */}
            <div className="absolute right-0 top-2 bottom-2 w-2 flex flex-col">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="flex-1 bg-gradient-to-r from-amber-100 to-amber-200 border-b border-amber-300/30" style={{ transform: `translateX(${i * 0.5}px)` }} />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
