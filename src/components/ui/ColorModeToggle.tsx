import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useColorMode } from '../../context/color-mode';

export function ColorModeToggle({ showLabel = false, className = '' }: { showLabel?: boolean; className?: string }) {
  const { isDark, toggleMode } = useColorMode();

  return (
    <button
      type="button"
      onClick={toggleMode}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl glass glass-hover text-ink cursor-pointer select-none ${className}`}
    >
      <div className="relative w-10 h-5 rounded-full bg-canvas/80 border border-hairline flex items-center px-0.5">
        <motion.div
          layout
          transition={{ type: 'spring', stiffness: 450, damping: 28 }}
          className={`w-4 h-4 rounded-full flex items-center justify-center shadow-sm ${
            isDark ? 'translate-x-0 bg-tuscan text-carbon' : 'translate-x-[18px] bg-carbon text-tuscan'
          }`}
        >
          {isDark ? <Moon className="w-2.5 h-2.5" /> : <Sun className="w-2.5 h-2.5" />}
        </motion.div>
      </div>
      {showLabel && (
        <span className="text-xs font-mono font-medium text-ink-muted">
          {isDark ? 'Dark' : 'Light'}
        </span>
      )}
    </button>
  );
}
