import type { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'accent' | 'neon' | 'amber';
  className?: string;
}

export function Badge({ children, variant = 'default', className = '' }: BadgeProps) {
  const variants = {
    default: 'bg-chip text-ink-muted border border-hairline',
    accent: 'bg-tuscan/20 text-accent-ink border border-tuscan/40',
    neon: 'bg-band text-ink border border-hairline',
    amber: 'bg-tuscan/25 text-accent-ink border border-tuscan/45',
  };

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}
