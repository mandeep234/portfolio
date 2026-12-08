import { motion } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Badge } from '../components/ui/Badge';
import { TracingBeam, SpotlightBentoCard } from '../components/motion/ParallaxPrimitives';
import { portfolioData } from '../data/portfolio';

export function Experience() {
  return (
    <section id="experience" className="section-padding relative bg-band border-y border-hairline">
      <div className="relative max-w-content">
        <SectionHeader
          label="Career Journey"
          title="Professional Experience"
          description="Over a decade of building enterprise solutions and leading technical initiatives."
        />

        <TracingBeam>
          {portfolioData.experienceList.map((exp, i) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.55, delay: i * 0.12 }}
              className="relative pl-12 sm:pl-14 md:pl-20 pb-8 sm:pb-12 last:pb-0"
            >
              <div className="absolute left-0 sm:left-1 md:left-3.5 top-2 w-8 h-8 sm:w-9 sm:h-9 rounded-full glass-elevated flex items-center justify-center">
                <Briefcase className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-accent-ink" />
              </div>

              <SpotlightBentoCard maxTilt={5} className="p-4 sm:p-6 md:p-8 group">
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <h3 className="text-xl md:text-2xl font-bold text-ink">{exp.company}</h3>
                  <Badge variant="accent">{exp.role}</Badge>
                </div>

                <div className="flex items-center gap-2 text-xs sm:text-sm font-mono text-ink-muted mb-4">
                  <Calendar className="w-4 h-4 text-accent-ink" />
                  {exp.duration}
                </div>

                {exp.responsibilities.length > 0 && (
                  <ul className="space-y-2.5">
                    {exp.responsibilities.map((resp, j) => (
                      <motion.li
                        key={j}
                        initial={{ opacity: 0, x: -16 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: i * 0.1 + j * 0.04 }}
                        className="flex items-start gap-3 text-ink-muted group-hover:text-ink transition-colors"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-tuscan mt-2 shrink-0" />
                        <span className="text-sm md:text-base">{resp}</span>
                      </motion.li>
                    ))}
                  </ul>
                )}
              </SpotlightBentoCard>
            </motion.div>
          ))}
        </TracingBeam>
      </div>
    </section>
  );
}
