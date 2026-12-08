import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { SectionHeader } from '../components/ui/SectionHeader';
import { SpotlightBentoCard, ParallaxLayer } from '../components/motion/ParallaxPrimitives';

const testimonials = [
  {
    quote: "Mandeep is an exceptional frontend engineer with deep expertise in Angular and React. His ability to architect complex enterprise applications is remarkable.",
    author: "Senior Engineering Manager",
    role: "Mobile Programming LLC",
  },
  {
    quote: "Working with Mandeep on AI integration was seamless. His understanding of both frontend and AI workflows made our RAG implementation smooth and efficient.",
    author: "AI Product Lead",
    role: "Enterprise Client",
  },
  {
    quote: "Mandeep's attention to detail and commitment to code quality sets him apart. He delivers production-ready solutions that are both performant and maintainable.",
    author: "Technical Architect",
    role: "Previous Team Lead",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="section-padding relative bg-canvas">
      <div className="relative max-w-content">
        <SectionHeader
          label="Endorsements"
          title="What People Say"
          description="Professional recognition from colleagues and clients."
        />

        <ParallaxLayer offset={16}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {testimonials.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
              >
                <SpotlightBentoCard maxTilt={7} className="p-6 flex flex-col justify-between">
                  <div>
                    <Quote className="w-8 h-8 text-accent-ink/60 mb-4" />
                    <p className="text-sm text-ink-muted mb-6 leading-relaxed italic">{item.quote}</p>
                  </div>
                  <div className="pt-4 border-t border-hairline">
                    <p className="text-sm font-semibold text-ink">{item.author}</p>
                    <p className="text-xs text-accent-ink font-mono">{item.role}</p>
                  </div>
                </SpotlightBentoCard>
              </motion.div>
            ))}
          </div>
        </ParallaxLayer>
      </div>
    </section>
  );
}
