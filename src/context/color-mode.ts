import { createContext, useContext } from 'react';

export type ColorMode = 'dark' | 'light';

export interface ColorModeContextValue {
  mode: ColorMode;
  isDark: boolean;
  toggleMode: () => void;
  setMode: (mode: ColorMode) => void;
}

export const ColorModeContext = createContext<ColorModeContextValue | null>(null);

export function useColorMode() {
  const ctx = useContext(ColorModeContext);
  if (!ctx) {
    throw new Error('useColorMode must be used within a ColorModeProvider');
  }
  return ctx;
}
