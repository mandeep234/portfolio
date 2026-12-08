import { useEffect, useState, type ReactNode } from 'react';
import { ColorModeContext, type ColorMode } from './color-mode';

const STORAGE_KEY = 'portfolio-color-mode';

export function ColorModeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<ColorMode>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') {
        return saved;
      }
    } catch {
      // Ignore storage access errors
    }
    return 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (mode === 'light') {
      root.classList.remove('dark');
      root.classList.add('light');
    } else {
      root.classList.remove('light');
      root.classList.add('dark');
    }
    root.dataset.mode = mode;
    try {
      localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      // Ignore storage access errors
    }
  }, [mode]);

  const toggleMode = () => {
    setModeState(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <ColorModeContext.Provider
      value={{
        mode,
        isDark: mode === 'dark',
        toggleMode,
        setMode: setModeState,
      }}
    >
      {children}
    </ColorModeContext.Provider>
  );
}
