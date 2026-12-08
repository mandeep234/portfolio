import { motion } from 'framer-motion';
import { Code2, Server, Shield, Brain, BarChart3, Cloud, MapPin, Award } from 'lucide-react';
import { SectionHeader } from '../components/ui/SectionHeader';
import { SpotlightBentoCard, ParallaxLayer } from '../components/motion/ParallaxPrimitives';
import { portfolioData } from '../data/portfolio';

const expertiseAreas = [
  { icon: Code2, label: 'Angular & React' },
  { icon: Server, label: 'Node.js & APIs' },
  { icon: Shield, label: 'Auth & Security' },
  { icon: Brain, label: 'AI Integration' },
  { icon: BarChart3, label: 'Data Visualization' },
  { icon: Cloud, label: 'Cloud & DevOps' },
];

export function About() {
  return (
    <section id="about" className="section-padding relative overflow-hidden bg-canvas">
      <div className="absolute inset-0 bg-dot-matrix opacity-40 pointer-events-none" />
      <div className="relative max-w-content">
        <SectionHeader
          label="About Me"
          title="Engineering Excellence for Enterprise & AI"
          description="A senior frontend-focused full-stack developer with a passion for building exceptional digital products."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-16">
          <ParallaxLayer offset={35} className="lg:col-span-5 min-w-0">
            <SpotlightBentoCard maxTilt={7} className="p-5 sm:p-7 md:p-8 glass-elevated">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                <span className="px-3 py-1 rounded-full text-[11px] font-mono bg-tuscan/20 text-accent-ink border border-tuscan/40">
                  EXECUTIVE PROFILE
                </span>
                <span className="text-xs font-mono text-ink-muted flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-accent-ink" />
                  {portfolioData.location}
                </span>
              </div>

              <div className="relative py-5 sm:py-8 flex flex-col items-center text-center">
                <div className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-2xl sm:rounded-3xl bg-chip border border-tuscan/45 flex items-center justify-center mb-4 sm:mb-5 shadow-xl glow-tuscan">
                  <span className="text-3xl sm:text-4xl font-bold font-display text-gradient-gold">{'<MS/>'}</span>
                  <div className="absolute -inset-2 rounded-[1.75rem] border border-hairline pointer-events-none" />
                </div>
                <h3 className="text-2xl font-bold text-ink mb-1">{portfolioData.name}</h3>
                <p className="text-sm text-accent-ink font-mono mb-6">{portfolioData.shortTitle}</p>

                <div className="w-full grid grid-cols-2 gap-3 pt-5 border-t border-hairline">
                  <div className="rounded-xl bg-chip p-3 border border-hairline">
                    <div className="text-2xl font-bold text-gradient-gold">{portfolioData.expYears}</div>
                    <div className="text-[11px] text-ink-muted uppercase tracking-wider">Years Exp</div>
                  </div>
                  <div className="rounded-xl bg-chip p-3 border border-hairline">
                    <div className="text-2xl font-bold text-ink flex items-center justify-center gap-1">
                      <Award className="w-5 h-5 text-accent-ink" />
                      Lead
                    </div>
                    <div className="text-[11px] text-ink-muted uppercase tracking-wider">UI Architect</div>
                  </div>
                </div>
              </div>
            </SpotlightBentoCard>
          </ParallaxLayer>

          <ParallaxLayer offset={-22} className="lg:col-span-7 min-w-0">
            <div className="space-y-4 text-ink-muted leading-relaxed text-base md:text-lg mb-8">
              {portfolioData.about.split('\n\n').map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {expertiseAreas.map((area, i) => (
                <motion.div
                  key={area.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.07 }}
                >
                  <SpotlightBentoCard maxTilt={9} className="p-4 text-center group">
                    <div className="w-10 h-10 mx-auto rounded-xl bg-chip border border-tuscan/30 flex items-center justify-center mb-2.5 group-hover:scale-110 group-hover:border-tuscan transition-all duration-300">
                      <area.icon className="w-5 h-5 text-accent-ink" />
                    </div>
                    <span className="text-xs font-medium text-ink/85 group-hover:text-ink transition-colors">
                      {area.label}
                    </span>
                  </SpotlightBentoCard>
                </motion.div>
              ))}
            </div>
          </ParallaxLayer>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {portfolioData.metrics.map((metric, i) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
            >
              <SpotlightBentoCard maxTilt={9} className="p-4 text-center group">
                <div className="text-2xl md:text-3xl font-bold text-gradient-gold mb-1">{metric.value}</div>
                <div className="text-xs text-ink-muted group-hover:text-ink transition-colors">{metric.label}</div>
              </SpotlightBentoCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
