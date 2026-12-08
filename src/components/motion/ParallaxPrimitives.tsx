import {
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

interface SpotlightBentoCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  onClick?: () => void;
}

/** 21st.dev-style Spotlight + 3D perspective card adapting to Dark & Light modes */
export function SpotlightBentoCard({
  children,
  className = '',
  maxTilt = 6,
  onClick,
}: SpotlightBentoCardProps) {
  const ref = useRef<HTMLDivElement>(null);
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
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={onMouseLeave}
        onClick={onClick}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className={`relative h-full glass rounded-2xl overflow-hidden transition-colors duration-300 ${className}`}
      >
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

/** Scroll-linked vertical parallax layer */
export function ParallaxLayer({ children, offset = 40, className = '' }: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const rawY = useTransform(scrollYProgress, [0, 1], [offset, -offset]);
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
      <motion.div className="flex shrink-0 items-center gap-6 py-2" style={{ x }}>
        {repeated.map((item, idx) => (
          <span
            key={idx}
            className={`inline-flex items-center gap-6 text-xs sm:text-sm font-mono tracking-[0.2em] uppercase ${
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
    <div className="relative py-5 border-y border-hairline bg-band backdrop-blur-md overflow-hidden">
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
      <div className="absolute left-5 md:left-8 top-2 bottom-2 w-[2px] bg-hairline rounded-full" />
      <motion.div
        style={{ scaleY }}
        className="absolute left-5 md:left-8 top-2 bottom-2 w-[2px] origin-top rounded-full bg-gradient-to-b from-tuscan via-accent-ink to-ink shadow-[0_0_14px_rgba(245,203,92,0.55)]"
      />
      <div className="relative">{children}</div>
    </div>
  );
}
