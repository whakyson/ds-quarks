/**
 * QUARKS Design System - Theme Manager
 * Sistema gerenciável para alterações de tema em tempo real
 */

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// ============================================
// TIPOS
// ============================================

export type ThemeMode = 'light' | 'dark';

export interface ThemeColors {
  primary: string;
  primaryHover: string;
  primaryActive: string;
}

export interface ThemeConfig {
  mode: ThemeMode;
  colors: ThemeColors;
  borderRadius: {
    button: string;
    card: string;
    input: string;
  };
  focusRing: {
    color: string;
    width: string;
  };
}

// ============================================
// TEMA PADRÃO
// ============================================

const defaultTheme: ThemeConfig = {
  mode: 'light',
  colors: {
    primary: 'var(--action-primary)',
    primaryHover: 'var(--action-primary-hover)',
    primaryActive: '#CC6000',
  },
  borderRadius: {
    button: 'rounded-full',
    card: 'rounded-md',
    input: 'rounded-md',
  },
  focusRing: {
    color: 'hsl(220 13% 85%)', // Cinza neutro
    width: '2px',
  },
};

// ============================================
// TEMAS PRÉ-DEFINIDOS
// ============================================

export const predefinedThemes = {
  orange: {
    ...defaultTheme,
    colors: {
      primary: 'var(--action-primary)',
      primaryHover: 'var(--action-primary-hover)',
      primaryActive: '#CC6000',
    },
  },
  blue: {
    ...defaultTheme,
    colors: {
      primary: '#3B82F6',
      primaryHover: '#2563EB',
      primaryActive: '#1D4ED8',
    },
  },
  green: {
    ...defaultTheme,
    colors: {
      primary: '#10B981',
      primaryHover: '#059669',
      primaryActive: '#047857',
    },
  },
  purple: {
    ...defaultTheme,
    colors: {
      primary: '#8B5CF6',
      primaryHover: '#7C3AED',
      primaryActive: '#6D28D9',
    },
  },
} as const;

// ============================================
// CONTEXT
// ============================================

interface ThemeContextValue {
  theme: ThemeConfig;
  setTheme: (theme: Partial<ThemeConfig>) => void;
  toggleMode: () => void;
  applyPresetTheme: (preset: keyof typeof predefinedThemes) => void;
  resetTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

// ============================================
// PROVIDER
// ============================================

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeConfig>(defaultTheme);

  // Aplicar tema no DOM
  useEffect(() => {
    const root = document.documentElement;

    // Modo (dark/light)
    root.classList.toggle('dark', theme.mode === 'dark');

    // CSS Variables customizadas
    root.style.setProperty('--theme-primary', theme.colors.primary);
    root.style.setProperty('--theme-primary-hover', theme.colors.primaryHover);
    root.style.setProperty('--theme-primary-active', theme.colors.primaryActive);
    root.style.setProperty('--theme-focus-ring', theme.focusRing.color);
    root.style.setProperty('--theme-focus-ring-width', theme.focusRing.width);

    // Salvar no localStorage
    localStorage.setItem('quarks-theme', JSON.stringify(theme));
  }, [theme]);

  // Carregar tema do localStorage
  useEffect(() => {
    const saved = localStorage.getItem('quarks-theme');
    if (saved) {
      try {
        setThemeState(JSON.parse(saved));
      } catch (e) {
        console.error('Erro ao carregar tema:', e);
      }
    }
  }, []);

  const setTheme = (newTheme: Partial<ThemeConfig>) => {
    setThemeState(prev => ({
      ...prev,
      ...newTheme,
      colors: { ...prev.colors, ...newTheme.colors },
      borderRadius: { ...prev.borderRadius, ...newTheme.borderRadius },
      focusRing: { ...prev.focusRing, ...newTheme.focusRing },
    }));
  };

  const toggleMode = () => {
    setThemeState(prev => ({
      ...prev,
      mode: prev.mode === 'light' ? 'dark' : 'light',
    }));
  };

  const applyPresetTheme = (preset: keyof typeof predefinedThemes) => {
    setThemeState(predefinedThemes[preset]);
  };

  const resetTheme = () => {
    setThemeState(defaultTheme);
    localStorage.removeItem('quarks-theme');
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleMode, applyPresetTheme, resetTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// ============================================
// HOOK
// ============================================

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme deve ser usado dentro de ThemeProvider');
  }
  return context;
}

// ============================================
// COMPONENTE DE CONTROLE (OPCIONAL)
// ============================================

export function ThemeControls() {
  const { theme, setTheme, toggleMode, applyPresetTheme, resetTheme } = useTheme();

  return (
    <div className="fixed bottom-4 right-4 p-4 bg-[hsl(var(--background-primary))] border border-[hsl(var(--border-default))] rounded-md shadow-xl z-50 max-w-sm">
      <h3 className="text-[hsl(var(--text-emphasis))] font-semibold mb-3">Controles de Tema</h3>

      {/* Dark Mode Toggle */}
      <div className="mb-4">
        <label className="flex items-center justify-between mb-2">
          <span className="text-sm text-[hsl(var(--text-label))]">Modo Escuro</span>
          <button
            onClick={toggleMode}
            className={`w-12 h-6 rounded-full transition-colors ${
              theme.mode === 'dark' ? 'bg-[hsl(var(--action-primary))]' : 'bg-gray-300'
            }`}
          >
            <div
              className={`w-5 h-5 bg-white rounded-full transition-transform ${
                theme.mode === 'dark' ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </label>
      </div>

      {/* Preset Themes */}
      <div className="mb-4">
        <p className="text-sm text-[hsl(var(--text-label))] mb-2">Temas Pré-definidos</p>
        <div className="grid grid-cols-4 gap-2">
          {Object.keys(predefinedThemes).map((preset) => (
            <button
              key={preset}
              onClick={() => applyPresetTheme(preset as keyof typeof predefinedThemes)}
              className="w-10 h-10 rounded-full border-2 border-gray-300 hover:scale-110 transition-transform"
              style={{
                backgroundColor: predefinedThemes[preset as keyof typeof predefinedThemes].colors.primary,
              }}
              title={preset}
            />
          ))}
        </div>
      </div>

      {/* Custom Primary Color */}
      <div className="mb-4">
        <label className="block text-sm text-[hsl(var(--text-label))] mb-2">
          Cor Primária
        </label>
        <input
          type="color"
          value={theme.colors.primary}
          onChange={(e) => setTheme({ colors: { ...theme.colors, primary: e.target.value } })}
          className="w-full h-10 rounded-md cursor-pointer"
        />
      </div>

      {/* Reset */}
      <button
        onClick={resetTheme}
        className="w-full px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-md text-sm transition-colors"
      >
        Resetar Tema
      </button>
    </div>
  );
}

