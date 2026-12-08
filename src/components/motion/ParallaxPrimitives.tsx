import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useVelocity,
  useAnimationFrame,
  useMotionValue,
} from 'framer-motion';

function useMediaMatch(query: string, defaultValue: boolean) {
  const [matches, setMatches] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return defaultValue;
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mql = window.matchMedia(query);
    const onChange = (e: MediaQueryListEvent) => setMatches(e.matches);
    setMatches(mql.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, [query]);

  return matches;
}

interface SpotlightBentoCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  onClick?: () => void;
}

/** 21st.dev-style Spotlight + 3D perspective card adapting to Dark & Light modes and touch devices */
export function SpotlightBentoCard({
  children,
  className = '',
  maxTilt = 6,
  onClick,
}: SpotlightBentoCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const canHover = useMediaMatch('(hover: hover) and (pointer: fine)', true);
  const [hovered, setHovered] = useState(false);
  const [spot, setSpot] = useState({ x: 50, y: 50 });

  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [maxTilt, -maxTilt]), {
    stiffness: 240,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-maxTilt, maxTilt]), {
    stiffness: 240,
    damping: 24,
  });

  const onMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!canHover) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mx.set(px - 0.5);
    my.set(py - 0.5);
    setSpot({ x: px * 100, y: py * 100 });
  };

  const onMouseLeave = () => {
    setHovered(false);
    mx.set(0);
    my.set(0);
  };

  return (
    <div className="perspective-1000 h-full">
      <motion.div
        ref={ref}
        onMouseMove={onMouseMove}
        onMouseEnter={() => canHover && setHovered(true)}
        onMouseLeave={onMouseLeave}
        onClick={onClick}
        style={canHover ? { rotateX, rotateY, transformStyle: 'preserve-3d' } : undefined}
        className={`relative h-full glass rounded-2xl overflow-hidden transition-colors duration-300 ${className}`}
      >
        {canHover && (
          <>
            <div
              className="pointer-events-none absolute inset-0 transition-opacity duration-300 z-10"
              style={{
                opacity: hovered ? 1 : 0,
                background: `radial-gradient(380px circle at ${spot.x}% ${spot.y}%, var(--spotlight-core), var(--spotlight-edge) 45%, transparent 75%)`,
              }}
            />
            <div
              className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-10"
              style={{
                opacity: hovered ? 1 : 0,
                boxShadow: 'inset 0 0 0 1px var(--border-accent)',
              }}
            />
          </>
        )}
        <div className="relative z-20 h-full">{children}</div>
      </motion.div>
    </div>
  );
}

interface ParallaxLayerProps {
  children: ReactNode;
  offset?: number;
  className?: string;
}

/** Scroll-linked vertical parallax layer (responsive: gentle on mobile to prevent stacked overlap) */
export function ParallaxLayer({ children, offset = 40, className = '' }: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isDesktop = useMediaMatch('(min-width: 1024px)', true);
  const effectiveOffset = isDesktop ? offset : Math.sign(offset) * Math.min(Math.abs(offset), 8);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const rawY = useTransform(scrollYProgress, [0, 1], [effectiveOffset, -effectiveOffset]);
  const y = useSpring(rawY, { stiffness: 120, damping: 24, mass: 0.4 });

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}

function VelocityMarqueeRow({
  items,
  baseVelocity = -28,
  accent = false,
}: {
  items: string[];
  baseVelocity?: number;
  accent?: boolean;
}) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 350 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 4], { clamp: false });

  const directionFactor = useRef<number>(1);
  const x = useTransform(baseX, v => `${((v % 50) - 50) % 50}%`);

  useAnimationFrame((_, delta) => {
    let moveBy = directionFactor.current * baseVelocity * (delta / 1000);
    const vf = velocityFactor.get();
    if (vf < 0) directionFactor.current = -1;
    else if (vf > 0) directionFactor.current = 1;
    moveBy += directionFactor.current * moveBy * Math.abs(vf) * 0.35;
    baseX.set(baseX.get() + moveBy);
  });

  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div className="overflow-hidden whitespace-nowrap flex select-none">
      <motion.div className="flex shrink-0 items-center gap-4 sm:gap-6 py-1.5 sm:py-2" style={{ x }}>
        {repeated.map((item, idx) => (
          <span
            key={idx}
            className={`inline-flex items-center gap-4 sm:gap-6 text-[11px] sm:text-sm font-mono tracking-[0.16em] sm:tracking-[0.2em] uppercase ${
              accent ? 'text-accent-ink font-semibold' : 'text-ink-muted'
            }`}
          >
            <span>{item}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-tuscan" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/** Dual opposing scroll-velocity parallax marquee band */
export function ScrollKineticMarquee() {
  const rowOne = [
    'ANGULAR 8–20',
    'REACT 19',
    'TYPESCRIPT',
    'NODE.JS',
    'RAG & CHAINLIT',
    'HIGHCHARTS & RECHARTS',
  ];
  const rowTwo = [
    'ENTERPRISE ARCHITECTURE',
    'OAUTH2 & AZURE SSO',
    'REDUX & NGRX',
    'POSTGRESQL',
    'AWS & AZURE',
    '10.10+ YEARS EXPERIENCE',
  ];

  return (
    <div className="relative py-4 sm:py-5 border-y border-hairline bg-band backdrop-blur-md overflow-hidden">
      <VelocityMarqueeRow items={rowOne} baseVelocity={-2.8} accent />
      <VelocityMarqueeRow items={rowTwo} baseVelocity={2.4} />
    </div>
  );
}

/** 21st.dev Tracing Beam vertical scroll indicator for Experience */
export function TracingBeam({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 75%', 'end 65%'],
  });

  const scaleY = useSpring(scrollYProgress, { stiffness: 160, damping: 28 });

  return (
    <div ref={ref} className="relative max-w-4xl mx-auto">
      <div className="absolute left-4 sm:left-5 md:left-8 top-2 bottom-2 w-[2px] bg-hairline rounded-full" />
      <motion.div
        style={{ scaleY }}
        className="absolute left-4 sm:left-5 md:left-8 top-2 bottom-2 w-[2px] origin-top rounded-full bg-gradient-to-b from-tuscan via-accent-ink to-ink shadow-[0_0_14px_rgba(245,203,92,0.55)]"
      />
      <div className="relative">{children}</div>
    </div>
  );
}
