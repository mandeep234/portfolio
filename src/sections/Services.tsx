import { motion } from 'framer-motion';
import { Code2, Server, BarChart3, Shield, Network, Sparkles, Layout, type LucideIcon } from 'lucide-react';
import { SectionHeader } from '../components/ui/SectionHeader';
import { SpotlightBentoCard } from '../components/motion/ParallaxPrimitives';

interface ServiceItem {
  title: string;
  description: string;
  icon: LucideIcon;
}

const servicesList: ServiceItem[] = [
  { title: 'Angular Application Development', description: 'Enterprise-grade Angular solutions with NgRx state management, lazy loading, and comprehensive testing.', icon: Layout },
  { title: 'React Application Development', description: 'Building scalable, high-performance React applications with modern architecture, state management, and component-driven design.', icon: Code2 },
  { title: 'Full-Stack Web Development', description: 'End-to-end development with Angular/React frontends, Node.js backends, and PostgreSQL/MySQL databases.', icon: Server },
  { title: 'SaaS Dashboard Development', description: 'Data-rich dashboards with forecasting, real-time charts, interactive visualizations, and responsive design.', icon: BarChart3 },
  { title: 'Authentication & SSO Integration', description: 'Secure authentication flows with JWT, OAuth2, Azure SSO, role-based access control, and encrypted communications.', icon: Shield },
  { title: 'API Integration & Architecture', description: 'RESTful API design, integration, request/response interceptors, error handling, and API orchestration.', icon: Network },
  { title: 'UI Modernization & Migration', description: 'Legacy to modern framework migrations, design system implementation, and performance optimization.', icon: Sparkles },
];

export function Services() {
  return (
    <section id="services" className="section-padding relative bg-band border-y border-hairline">
      <div className="relative max-w-content">
        <SectionHeader
          label="What I Do"
          title="Professional Services"
          description="Enterprise-grade development services backed by 10.10+ years of experience."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {servicesList.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
              >
                <SpotlightBentoCard maxTilt={8} className="p-6 group">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-chip border border-tuscan/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5 text-accent-ink" />
                    </div>
                    <span className="text-xs font-mono text-ink-muted">0{i + 1}</span>
                  </div>
                  <h3 className="text-base font-semibold text-ink mb-2">{service.title}</h3>
                  <p className="text-sm text-ink-muted leading-relaxed">{service.description}</p>
                </SpotlightBentoCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
