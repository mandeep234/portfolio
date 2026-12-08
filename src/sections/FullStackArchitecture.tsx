import { useState } from 'react';
import { motion } from 'framer-motion';
import { Monitor, Box, Route, Shield, Server, Database, Cloud, Brain, ArrowRight } from 'lucide-react';
import { SectionHeader } from '../components/ui/SectionHeader';
import { SpotlightBentoCard, ParallaxLayer } from '../components/motion/ParallaxPrimitives';

const layers = [
  { icon: Monitor, label: 'User Interface', description: 'React / Angular / TypeScript', detail: 'Modular micro-frontends, 3D WebGL experiences, accessible design systems, and Core Web Vitals optimization.' },
  { icon: Box, label: 'State Management', description: 'Redux / Zustand / NgRx / Context', detail: 'Predictable client caches, optimistic updates, reactive RxJS streams, and normalized store slices.' },
  { icon: Route, label: 'API Service Layer', description: 'Axios / Interceptors / Error Handling', detail: 'Centralized endpoint registries, retry/refresh queues, request cancellation, and typed DTO schemas.' },
  { icon: Shield, label: 'Authentication', description: 'JWT / OAuth2 / SSO / RSA', detail: 'Azure SSO, RBAC route guards, encrypted payloads, and short-lived rotating tokens.' },
  { icon: Server, label: 'Backend APIs', description: 'Node.js / Express / Python', detail: 'RESTful services, streaming SSE endpoints for LLMs, validation middleware, and structured logging.' },
  { icon: Database, label: 'Database', description: 'PostgreSQL / MySQL / MongoDB', detail: 'Indexed relational schemas, vector-ready knowledge stores, and transactional integrity.' },
  { icon: Cloud, label: 'Cloud Infrastructure', description: 'AWS / Azure / CI/CD', detail: 'Automated build pipelines, containerized services, CDN edge delivery, and environment parity.' },
  { icon: Brain, label: 'AI Services', description: 'LLM / RAG / Chainlit / AI Agents', detail: 'Retrieval-augmented enterprise search, conversational assistants, and structured prompt pipelines.' },
];

export function FullStackArchitecture() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activeLayer = layers[selectedIndex];

  return (
    <section id="architecture" className="section-padding relative bg-canvas overflow-hidden">
      <div className="absolute inset-0 bg-dot-matrix opacity-35 pointer-events-none" />
      <div className="relative max-w-content">
        <SectionHeader
          label="Architecture"
          title="Full-Stack Architecture"
          description="End-to-end enterprise architecture from UI to AI services."
        />

        <div className="relative max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {layers.map((layer, i) => {
              const isSelected = i === selectedIndex;
              return (
                <motion.div
                  key={layer.label}
                  id={`arch-${i}`}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.45, delay: i * 0.06 }}
                >
                  <SpotlightBentoCard
                    maxTilt={9}
                    onClick={() => setSelectedIndex(i)}
                    className={`p-3 sm:p-4 text-center cursor-pointer group ${
                      isSelected ? 'glass-elevated ring-1 ring-tuscan/60' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono text-ink-muted mb-2">
                      <span>0{i + 1}</span>
                      {isSelected && <span className="w-2 h-2 rounded-full bg-tuscan animate-pulse" />}
                    </div>
                    <div className={`w-10 h-10 sm:w-11 sm:h-11 mx-auto rounded-xl flex items-center justify-center mb-2.5 sm:mb-3 transition-transform duration-300 group-hover:scale-110 ${
                      isSelected ? 'bg-tuscan text-carbon' : 'bg-chip border border-tuscan/30 text-accent-ink'
                    }`}>
                      <layer.icon className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <h4 className="text-xs sm:text-sm font-semibold text-ink mb-1 break-words">{layer.label}</h4>
                    <p className="text-[10px] sm:text-[11px] text-ink-muted break-words">{layer.description}</p>
                  </SpotlightBentoCard>
                </motion.div>
              );
            })}
          </div>

          <ParallaxLayer offset={-12} className="mt-6">
            <motion.div
              key={activeLayer.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="glass-elevated rounded-2xl p-5 md:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-tuscan text-carbon flex items-center justify-center shrink-0">
                <activeLayer.icon className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-accent-ink mb-0.5">
                  <span>LAYER 0{selectedIndex + 1}</span>
                  <ArrowRight className="w-3 h-3" />
                  <span>{activeLayer.description}</span>
                </div>
                <h4 className="text-lg font-bold text-ink">{activeLayer.label}</h4>
                <p className="text-sm text-ink-muted mt-1">{activeLayer.detail}</p>
              </div>
            </motion.div>
          </ParallaxLayer>
        </div>
      </div>
    </section>
  );
}
