import { motion } from 'framer-motion';

interface SectionHeaderProps {
  label: string;
  title: string;
  description?: string;
}

export function SectionHeader({ label, title, description }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6 }}
      className="text-center mb-10 sm:mb-14 md:mb-18"
    >
      <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs font-mono font-semibold tracking-[0.2em] uppercase text-accent-ink mb-4">
        <span className="w-1.5 h-1.5 rounded-full bg-tuscan animate-pulse" />
        {label}
      </span>
      <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 text-ink">
        <span className="text-gradient">{title}</span>
      </h2>
      {description && (
        <p className="text-ink-muted max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}
