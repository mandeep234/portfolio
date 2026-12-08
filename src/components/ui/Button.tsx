import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
  icon?: ReactNode;
  href?: string;
}

export function Button({ variant = 'primary', size = 'md', children, icon, href, className = '', ...props }: ButtonProps) {
  const base = 'relative overflow-hidden inline-flex items-center gap-2 font-semibold rounded-xl transition-all duration-300 cursor-pointer group';
  const sizes = { sm: 'px-4 py-2 text-sm', md: 'px-6 py-3 text-sm md:text-base', lg: 'px-7 py-3.5 text-base' };
  const variants = {
    primary: 'bg-tuscan text-carbon hover:brightness-105 shadow-lg hover:scale-[1.03]',
    secondary: 'glass glass-hover text-ink',
    ghost: 'text-ink-muted hover:text-ink hover:bg-band',
  };

  const classes = `${base} ${sizes[size]} ${variants[variant]} ${className}`;

  if (href) {
    const isExternal = href.startsWith('http');
    return (
      <a
        href={href}
        className={classes}
        {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {variant === 'primary' && (
          <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/35 to-transparent" />
        )}
        <span className="relative z-10 inline-flex items-center gap-2">
          {icon}{children}
        </span>
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {variant === 'primary' && (
        <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/35 to-transparent" />
      )}
      <span className="relative z-10 inline-flex items-center gap-2">
        {icon}{children}
      </span>
    </button>
  );
}
