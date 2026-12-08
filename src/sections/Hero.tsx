import { useState, useEffect, useCallback, useRef, type MouseEvent } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, Download, Eye, Mail, MapPin } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { AuroraBackground } from '../components/ui/aurora-background';
import { HeroBackground3D, HeroCore3D } from '../components/three/HeroScene';
import { portfolioData } from '../data/portfolio';
import { useColorMode } from '../context/color-mode';

function Typewriter({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index];
    const timeout = setTimeout(() => {
      if (!deleting && charIndex < word.length) {
        setCharIndex(prev => prev + 1);
      } else if (!deleting && charIndex >= word.length) {
        setTimeout(() => setDeleting(true), 2000);
      } else if (deleting && charIndex > 0) {
        setCharIndex(prev => prev - 1);
      } else if (deleting && charIndex === 0) {
        setDeleting(false);
        setIndex(prev => (prev + 1) % words.length);
      }
    }, deleting ? 38 : 75);

    return () => clearTimeout(timeout);
  }, [charIndex, deleting, index, words]);

  return (
    <span className="text-gradient-gold font-semibold">
      {words[index].substring(0, charIndex)}
      <span className="animate-pulse text-ink">|</span>
    </span>
  );
}

export function Hero() {
  const { isDark } = useColorMode();
  const sectionRef = useRef<HTMLElement>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(min-width: 1024px)').matches : true
  );

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mql = window.matchMedia('(min-width: 1024px)');
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    setIsDesktop(mql.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, isDesktop ? 90 : 0]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.85], [1, isDesktop ? 0.2 : 1]);
  const coreY = useTransform(scrollYProgress, [0, 1], [0, isDesktop ? 55 : 0]);
  const coreScale = useTransform(scrollYProgress, [0, 1], [1, isDesktop ? 0.93 : 1]);
  const gridY = useTransform(scrollYProgress, [0, 1], [0, 120]);

  const handleMouseMove = useCallback((e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setMouse({ x, y });
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      onMouseMove={handleMouseMove}
      className="relative min-h-[100svh] flex items-center overflow-hidden bg-canvas transition-colors duration-300"
    >
      <AuroraBackground
        variant="custom"
        colors={
          isDark
            ? ['hsla(44, 88%, 66%, 0.22)', 'hsla(150, 15%, 83%, 0.12)', 'transparent']
            : ['hsla(44, 88%, 60%, 0.28)', 'hsla(150, 15%, 72%, 0.24)', 'transparent']
        }
        speed={0.45}
        blobCount={4}
        className="absolute inset-0"
      />

      <motion.div
        style={{ y: gridY }}
        className="absolute inset-0 bg-grid-architectural opacity-80 pointer-events-none"
      />
      <HeroBackground3D mouse={mouse} />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: isDark
            ? 'linear-gradient(to bottom, rgba(36,36,35,0.2), rgba(36,36,35,0.45), var(--surface-page))'
            : 'linear-gradient(to bottom, rgba(232,237,223,0.18), rgba(232,237,223,0.4), var(--surface-page))',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-14 sm:pt-28 sm:pb-20 md:py-28 lg:py-32 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-8 items-center">
          <motion.div
            style={{ y: textY, opacity: textOpacity }}
            className="lg:col-span-6 min-w-0 w-full"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-wrap gap-2 mb-5 sm:mb-6"
            >
              <Badge variant="neon">
                <span className="w-2 h-2 rounded-full bg-tuscan mr-2 inline-block animate-pulse" />
                Available for opportunities
              </Badge>
              <Badge variant="accent">
                <MapPin className="w-3 h-3 mr-1 inline" />
                {portfolioData.location}
              </Badge>
              <Badge variant="amber">
                {portfolioData.expYears} years experience
              </Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.15 }}
              className="text-3xl sm:text-5xl md:text-6xl xl:text-7xl font-bold mb-3 sm:mb-4 leading-[1.08] tracking-tight"
            >
              <span className="text-ink">Mandeep</span>{' '}
              <span className="text-gradient-gold">Singh</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.28 }}
              className="text-lg sm:text-2xl md:text-3xl font-medium mb-4 sm:mb-6 text-ink min-h-[3.25rem] sm:min-h-[2.75rem]"
            >
              <Typewriter words={portfolioData.roles} />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.38 }}
              className="text-base sm:text-lg md:text-xl text-ink/85 max-w-2xl mb-3 sm:mb-4 leading-relaxed"
            >
              {portfolioData.summary}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.48 }}
              className="text-sm sm:text-base text-ink-muted max-w-2xl mb-7 sm:mb-9 leading-relaxed"
            >
              I create enterprise-grade web applications, AI-powered experiences, secure platforms and high-performance user interfaces using Angular, React, Node.js and modern AI technologies.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.58 }}
              className="flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-3.5"
            >
              <Button
                variant="primary"
                size="lg"
                href="#projects"
                icon={<Eye className="w-5 h-5" />}
                className="w-full sm:w-auto justify-center"
              >
                View My Work
              </Button>
              <a
                href={`${import.meta.env.BASE_URL}resume.pdf`}
                download
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-medium rounded-xl glass glass-hover text-ink w-full sm:w-auto"
              >
                <Download className="w-5 h-5 text-accent-ink" />
                Download Resume
              </a>
              <Button
                variant="ghost"
                size="lg"
                href="#contact"
                icon={<Mail className="w-5 h-5" />}
                className="w-full sm:w-auto justify-center"
              >
                Contact Me
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            style={{ y: coreY, scale: coreScale }}
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.35 }}
            className="lg:col-span-6 min-w-0 w-full"
          >
            <HeroCore3D />
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        aria-label="Scroll to About section"
        className="hidden lg:block absolute bottom-20 left-1/2 -translate-x-1/2 text-ink-muted hover:text-accent-ink transition-colors z-10"
      >
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }}>
          <ArrowDown className="w-6 h-6" />
        </motion.div>
      </motion.a>
    </section>
  );
}
