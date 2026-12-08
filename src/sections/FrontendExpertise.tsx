import { motion } from 'framer-motion';
import { Layout, Palette, Zap, Eye, RefreshCw, Layers, Shield, Paintbrush } from 'lucide-react';
import { SectionHeader } from '../components/ui/SectionHeader';
import { SpotlightBentoCard } from '../components/motion/ParallaxPrimitives';

const expertise = [
  { icon: Layers, title: 'Component Architecture', description: 'Building scalable, reusable component libraries with clear interfaces and separation of concerns.' },
  { icon: Palette, title: 'Design Systems', description: 'Creating consistent, themeable design systems with Tailwind CSS, Shadcn UI, and Material UI.' },
  { icon: Zap, title: 'Performance Optimization', description: 'Lazy loading, code splitting, memoization, bundle optimization, and Core Web Vitals tuning.' },
  { icon: RefreshCw, title: 'State Management', description: 'Expert-level state management with Redux Toolkit, Zustand, Context API, NgRx, and RxJS.' },
  { icon: Eye, title: 'Data Visualization', description: 'Building interactive dashboards with Recharts, Highcharts, Chart.js, and D3.js.' },
  { icon: Shield, title: 'Security & Auth', description: 'Implementing JWT, OAuth2, SSO, RSA encryption, protected routes, and secure API communication.' },
  { icon: Layout, title: 'Responsive Design', description: 'Mobile-first responsive UIs with graceful degradation across all devices and screen sizes.' },
  { icon: Paintbrush, title: 'Theming', description: 'Dark and light mode support with smooth transitions and consistent design tokens.' },
];

export function FrontendExpertise() {
  return (
    <section id="frontend-expertise" className="section-padding relative bg-band border-y border-hairline">
      <div className="relative max-w-content">
        <SectionHeader
          label="Frontend Engineering"
          title="User Interface Expertise"
          description="Deep expertise in modern frontend architecture, design systems, and enterprise UI development."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {expertise.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
            >
              <SpotlightBentoCard maxTilt={8} className="p-5 group">
                <div className="w-10 h-10 rounded-xl bg-chip border border-tuscan/30 flex items-center justify-center mb-3.5 group-hover:scale-110 transition-transform">
                  <item.icon className="w-5 h-5 text-accent-ink" />
                </div>
                <h3 className="text-sm font-semibold text-ink mb-2">{item.title}</h3>
                <p className="text-xs text-ink-muted leading-relaxed">{item.description}</p>
              </SpotlightBentoCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
