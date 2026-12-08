import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Globe, X, ChevronRight } from 'lucide-react';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { SpotlightBentoCard, ParallaxLayer } from '../components/motion/ParallaxPrimitives';
import { portfolioData } from '../data/portfolio';
import type { Project } from '../types';

const categories = ['All', 'AI', 'Full Stack', 'Frontend', 'Enterprise'];

function ProjectCard({ project, index, onSelect }: { project: Project; index: number; onSelect: (p: Project) => void }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="h-full"
    >
      <SpotlightBentoCard maxTilt={7} onClick={() => onSelect(project)} className="cursor-pointer group flex flex-col">
        <div className="relative h-48 overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-carbon/90 via-carbon/35 to-transparent" />
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 rounded-full text-xs font-mono bg-carbon/85 border border-tuscan/35 text-tuscan backdrop-blur-md">
              {project.type}
            </span>
          </div>
        </div>
        <div className="p-6 flex-1 flex flex-col justify-between">
          <div>
            <h3 className="text-xl font-bold text-ink mb-2 group-hover:text-accent-ink transition-colors">
              {project.title}
            </h3>
            <p className="text-sm text-ink-muted line-clamp-2 mb-4">{project.description}</p>
            <div className="flex flex-wrap gap-1.5 mb-4">
              {project.technologies.slice(0, 4).map(tech => (
                <Badge key={tech} variant="default">{tech}</Badge>
              ))}
              {project.technologies.length > 4 && (
                <Badge variant="default">+{project.technologies.length - 4}</Badge>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm font-medium text-accent-ink opacity-85 group-hover:opacity-100 group-hover:translate-x-1 transition-all">
            View Details <ChevronRight className="w-4 h-4" />
          </div>
        </div>
      </SpotlightBentoCard>
    </motion.div>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 20 }}
        onClick={e => e.stopPropagation()}
        className="glass-elevated rounded-2xl sm:rounded-3xl max-w-2xl w-full max-h-[90dvh] overflow-y-auto"
      >
        <div className="relative h-44 sm:h-56 overflow-hidden">
          <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-carbon/90 to-transparent" />
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-4 right-4 p-2 rounded-full bg-carbon/80 border border-alabaster/25 text-linen hover:border-tuscan transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-5 sm:p-6 md:p-8">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-ink mb-1">{project.title}</h2>
          <p className="text-sm text-accent-ink font-mono mb-4">{project.type}</p>
          <p className="text-ink-muted mb-6 leading-relaxed">{project.description}</p>

          <div className="mb-6">
            <h3 className="text-sm font-semibold text-ink mb-3">Technologies</h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map(tech => (
                <Badge key={tech} variant="accent">{tech}</Badge>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-ink mb-3">Key Highlights</h3>
            <div className="grid sm:grid-cols-2 gap-2">
              {project.highlights.map(h => (
                <div key={h} className="flex items-center gap-2 text-sm text-ink-muted">
                  <span className="w-1.5 h-1.5 rounded-full bg-tuscan shrink-0" />
                  {h}
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3 mt-6 sm:mt-8">
            <Button variant="primary" size="sm" icon={<ExternalLink className="w-4 h-4" />}>Live Demo</Button>
            <Button variant="secondary" size="sm" icon={<Globe className="w-4 h-4" />}>Source Code</Button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Projects() {
  const [active, setActive] = useState('All');
  const [selected, setSelected] = useState<Project | null>(null);

  const filtered = active === 'All'
    ? portfolioData.projects
    : portfolioData.projects.filter(p => {
        const catMap: Record<string, string> = { ai: 'AI', fullstack: 'Full Stack', frontend: 'Frontend', enterprise: 'Enterprise' };
        return catMap[p.category] === active;
      });

  return (
    <section id="projects" className="section-padding relative bg-band border-y border-hairline overflow-hidden">
      <div className="relative max-w-content">
        <ParallaxLayer offset={18}>
          <SectionHeader
            label="Featured Work"
            title="Enterprise & AI Projects"
            description="Real-world applications built for enterprise-scale requirements with modern technology stacks."
          />
        </ParallaxLayer>

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              type="button"
              onClick={() => setActive(cat)}
              className={`px-4 py-2 text-sm rounded-xl transition-all duration-300 cursor-pointer ${
                active === cat
                  ? 'bg-tuscan text-carbon font-semibold shadow-lg'
                  : 'glass text-ink-muted hover:text-ink hover:border-tuscan/45'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} onSelect={setSelected} />
            ))}
          </AnimatePresence>
        </motion.div>

        <AnimatePresence>
          {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
        </AnimatePresence>
      </div>
    </section>
  );
}
