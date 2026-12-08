import React, { Suspense, useState, useCallback, type MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Network, Shield, Workflow, Bot, Search } from 'lucide-react';
import { SectionHeader } from '../components/ui/SectionHeader';
import { SpotlightBentoCard, ParallaxLayer } from '../components/motion/ParallaxPrimitives';
const NeuralNetwork = React.lazy(() => import('../components/three/NeuralNetwork').then(m => ({ default: m.NeuralNetwork })));

const aiCapabilities = [
  { icon: MessageSquare, title: 'Conversational AI', description: 'Building intelligent chat interfaces with LLM-powered natural-language interactions and real-time response rendering.' },
  { icon: Search, title: 'RAG Integration', description: 'Implementing Retrieval-Augmented Generation workflows for enterprise knowledge retrieval and context-aware AI responses.' },
  { icon: Bot, title: 'Chainlit Applications', description: 'Developing Chainlit-based AI assistants with chat history, streaming, and secure enterprise authentication.' },
  { icon: Shield, title: 'Secure AI Workflows', description: 'Integrating SSO, JWT, and role-based access control into AI applications for enterprise security compliance.' },
  { icon: Network, title: 'API Orchestration', description: 'Orchestrating Node.js and Python APIs to serve AI models with proper error handling, loading states, and streaming.' },
  { icon: Workflow, title: 'Prompt Engineering', description: 'Designing prompt-driven user experiences with dynamic UI generation and structured AI response handling.' },
];

export function AIEngineering() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setMouse({ x, y });
  }, []);

  return (
    <section
      id="ai-expertise"
      onMouseMove={handleMouseMove}
      className="section-padding relative overflow-hidden bg-canvas"
    >
      <Suspense fallback={null}>
        <NeuralNetwork mouse={mouse} />
      </Suspense>

      <div className="relative z-10 max-w-content">
        <SectionHeader
          label="AI Engineering"
          title="Artificial Intelligence Expertise"
          description="Integrating cutting-edge AI capabilities into enterprise applications with security and scalability."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {aiCapabilities.map((cap, i) => (
            <motion.div
              key={cap.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <SpotlightBentoCard maxTilt={8} className="p-6 group">
                <div className="w-12 h-12 rounded-xl bg-chip border border-tuscan/35 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <cap.icon className="w-6 h-6 text-accent-ink" />
                </div>
                <h3 className="text-lg font-semibold text-ink mb-2">{cap.title}</h3>
                <p className="text-sm text-ink-muted leading-relaxed">{cap.description}</p>
              </SpotlightBentoCard>
            </motion.div>
          ))}
        </div>

        <ParallaxLayer offset={-18} className="mt-12">
          <SpotlightBentoCard maxTilt={4} className="p-6 md:p-8 glass-elevated">
            <h3 className="text-xl font-bold text-ink mb-4">AI Project Highlights</h3>
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="text-center p-4 rounded-xl bg-chip border border-hairline">
                <div className="text-3xl font-bold text-gradient-gold mb-1">3+</div>
                <div className="text-sm text-ink-muted">AI-Powered Platforms</div>
              </div>
              <div className="text-center p-4 rounded-xl bg-chip border border-hairline">
                <div className="text-3xl font-bold text-gradient-gold mb-1">100%</div>
                <div className="text-sm text-ink-muted">Secure AI Integration</div>
              </div>
              <div className="text-center p-4 rounded-xl bg-chip border border-hairline">
                <div className="text-3xl font-bold text-gradient-gold mb-1">RAG</div>
                <div className="text-sm text-ink-muted">Enterprise RAG Workflows</div>
              </div>
            </div>
          </SpotlightBentoCard>
        </ParallaxLayer>
      </div>
    </section>
  );
}
