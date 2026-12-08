import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  Download,
  Home,
  User,
  Briefcase,
  Cpu,
  FolderGit2,
  BrainCircuit,
  Layers,
  Mail,
  Sun,
  Moon,
} from 'lucide-react';
import { ScrollProgress } from '../components/ui/ScrollProgress';
import { ColorModeToggle } from '../components/ui/ColorModeToggle';
import { useColorMode } from '../context/color-mode';

const navItems = [
  { label: 'Home', href: '#home', icon: Home },
  { label: 'About', href: '#about', icon: User },
  { label: 'Experience', href: '#experience', icon: Briefcase },
  { label: 'Skills', href: '#skills', icon: Cpu },
  { label: 'Projects', href: '#projects', icon: FolderGit2 },
  { label: 'AI Expertise', href: '#ai-expertise', icon: BrainCircuit },
  { label: 'Services', href: '#services', icon: Layers },
  { label: 'Contact', href: '#contact', icon: Mail },
];

export function Navigation() {
  const { isDark, toggleMode } = useColorMode();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('#home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const sections = navItems.map(item => item.href.slice(1));
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 180) {
          setActive(`#${id}`);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <ScrollProgress />
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-navbg backdrop-blur-2xl border-b border-hairline shadow-lg'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <a href="#home" className="flex items-center gap-2 sm:gap-2.5 group min-w-0">
              <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl glass-elevated flex items-center justify-center font-mono text-[11px] sm:text-xs font-bold text-accent-ink group-hover:scale-105 transition-transform shrink-0">
                {'<MS/>'}
              </span>
              <span className="text-base sm:text-lg font-bold tracking-tight text-ink truncate">
                Mandeep <span className="text-accent-ink">Singh</span>
              </span>
            </a>

            <div className="hidden lg:flex items-center gap-1 px-1.5 py-1 rounded-2xl glass">
              {navItems.slice(0, -1).map(item => {
                const isActive = active === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className={`relative px-3.5 py-1.5 text-sm font-medium rounded-xl transition-colors duration-300 ${
                      isActive ? 'text-carbon font-semibold' : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-xl bg-tuscan -z-10"
                      />
                    )}
                    {item.label}
                  </a>
                );
              })}
            </div>

            <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
              <ColorModeToggle className="sm:hidden px-2 py-1.5" />
              <ColorModeToggle showLabel className="hidden sm:inline-flex" />

              <a
                href={`${import.meta.env.BASE_URL}resume.pdf`}
                download
                className="hidden md:inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-xl bg-tuscan text-carbon hover:bg-accent-light hover:shadow-lg transition-all duration-300"
              >
                <Download className="w-4 h-4" />
                Resume
              </a>

              <button
                className="lg:hidden p-2 rounded-xl glass glass-hover text-ink cursor-pointer"
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle menu"
              >
                {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden border-t border-hairline bg-navbg backdrop-blur-2xl max-h-[calc(100dvh-4rem)] overflow-y-auto"
            >
              <div className="px-4 py-4 space-y-1">
                {navItems.map(item => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`block px-4 py-3 text-sm rounded-xl transition-all ${
                      active === item.href
                        ? 'bg-tuscan/20 text-accent-ink font-semibold'
                        : 'text-ink-muted hover:text-ink hover:bg-band'
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
                <div className="pt-2 flex items-center justify-between gap-3">
                  <ColorModeToggle showLabel className="w-full justify-between" />
                </div>
                <a
                  href={`${import.meta.env.BASE_URL}resume.pdf`}
                  download
                  className="flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold rounded-xl bg-tuscan text-carbon mt-2"
                >
                  <Download className="w-4 h-4" />
                  Download Resume
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* 21st.dev Floating Bottom Dock (Desktop) */}
      <div className="hidden md:flex fixed bottom-5 left-1/2 -translate-x-1/2 z-40 max-w-[calc(100vw-2rem)]">
        <div className="flex items-center gap-1 px-2.5 py-2 rounded-2xl glass-elevated shadow-2xl overflow-x-auto no-scrollbar">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = active === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                title={item.label}
                aria-label={item.label}
                className={`relative p-2.5 rounded-xl transition-all duration-200 group ${
                  isActive
                    ? 'bg-tuscan text-carbon shadow-md scale-105'
                    : 'text-ink-muted hover:text-ink hover:bg-band hover:-translate-y-0.5'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-lg bg-canvas border border-hairline text-[11px] font-mono text-ink whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
                  {item.label}
                </span>
              </a>
            );
          })}

          <span className="w-px h-5 bg-hairline mx-1" />

          <button
            type="button"
            onClick={toggleMode}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="relative p-2.5 rounded-xl text-accent-ink hover:bg-band hover:-translate-y-0.5 transition-all duration-200 cursor-pointer group"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-lg bg-canvas border border-hairline text-[11px] font-mono text-ink whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
              {isDark ? 'Light Mode' : 'Dark Mode'}
            </span>
          </button>
        </div>
      </div>
    </>
  );
}
