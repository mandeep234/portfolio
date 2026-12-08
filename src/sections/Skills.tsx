import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeader } from '../components/ui/SectionHeader';
import { SpotlightBentoCard } from '../components/motion/ParallaxPrimitives';
import { portfolioData } from '../data/portfolio';
import { useColorMode } from '../context/color-mode';

const categories = ['All', 'Frontend', 'State Management', 'Backend', 'Database', 'AI', 'Data Viz', 'Cloud', 'DevOps', 'Security', 'Tools'];

export function Skills() {
  const { isDark } = useColorMode();
  const [active, setActive] = useState('All');
  const filtered = active === 'All' ? portfolioData.skills : portfolioData.skills.filter(s => s.category === active);

  return (
    <section id="skills" className="section-padding relative bg-canvas overflow-hidden">
      <div className="absolute inset-0 bg-grid-architectural opacity-50 pointer-events-none" />
      <div className="relative max-w-content">
        <SectionHeader
          label="Technology Stack"
          title="Skills & Expertise"
          description="A comprehensive technology arsenal built over 10.10+ years of enterprise development."
        />

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              type="button"
              onClick={() => setActive(cat)}
              className={`px-4 py-2 text-xs sm:text-sm rounded-xl transition-all duration-300 cursor-pointer ${
                active === cat
                  ? 'bg-tuscan text-carbon font-semibold shadow-lg'
                  : 'glass text-ink-muted hover:text-ink hover:border-tuscan/45'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
          <AnimatePresence mode="popLayout">
            {filtered.map((skill, i) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.25, delay: i * 0.02 }}
              >
                <SpotlightBentoCard maxTilt={9} className="p-4 text-center group cursor-default">
                  <div className="relative w-12 h-12 mx-auto mb-3 rounded-full bg-chip flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 48 48">
                      <circle
                        cx="24"
                        cy="24"
                        r="20"
                        fill="none"
                        stroke={isDark ? 'rgba(207,219,213,0.14)' : 'rgba(36,36,35,0.12)'}
                        strokeWidth="3"
                      />
                      <circle
                        cx="24" cy="24" r="20" fill="none"
                        stroke="url(#skillTuscanGrad)"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeDasharray={`${2 * Math.PI * 20}`}
                        strokeDashoffset={`${2 * Math.PI * 20 * (1 - skill.level / 100)}`}
                        className="transition-all duration-1000"
                      />
                      <defs>
                        <linearGradient id="skillTuscanGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor={isDark ? '#f5cb5c' : '#9b6c07'} />
                          <stop offset="100%" stopColor={isDark ? '#cfdbd5' : '#333533'} />
                        </linearGradient>
                      </defs>
                    </svg>
                    <span className="text-xs font-bold text-accent-ink font-mono">{skill.level}%</span>
                  </div>
                  <h4 className="text-sm font-semibold text-ink group-hover:text-accent-ink transition-colors">{skill.name}</h4>
                  <span className="text-[10px] font-mono text-ink-muted">{skill.category}</span>
                </SpotlightBentoCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
