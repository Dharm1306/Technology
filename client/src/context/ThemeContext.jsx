import React, { createContext, useCallback, useContext, useState } from 'react';

const ThemeContext = createContext(null);

// Guard against older saved dark/blue themes so the user-requested pure white
// canvas + dark matching typography stays intact unless an admin sets another custom light theme.
const LEGACY_BG_HEX = new Set([
  '#deeffb', '#c2e3fa', '#92beff',
  '#030305', '#07080a', '#050608', '#08080f', '#0b0e15', '#000000',
  '#f4f5f7', '#eaedf2',
]);
const LEGACY_TEXT_HEX = new Set(['#1b3559', '#47688d', '#1f527f', '#193c64', '#ffffff', '#09090b', '#000000']);
const LEGACY_ACCENT_HEX = new Set(['#5ba8ff', '#1f527f', '#b6ff00', '#2557ff', '#09090b', '#000000']);

const isLegacyTheme = (themeConfig) => {
  if (!themeConfig) return true;
  const bg = (themeConfig.primaryBg || '').toLowerCase().trim();
  const txt = (themeConfig.primaryText || '').toLowerCase().trim();
  const accent = (themeConfig.primaryAccent || '').toLowerCase().trim();
  return LEGACY_BG_HEX.has(bg) || LEGACY_TEXT_HEX.has(txt) || LEGACY_ACCENT_HEX.has(accent);
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(null);

  const applyTheme = useCallback((themeConfig) => {
    if (!themeConfig || typeof document === 'undefined') return;
    if (isLegacyTheme(themeConfig)) {
      setTheme(null);
      return;
    }

    const root = document.documentElement;
    const mapping = {
      primaryBg: '--color-bg-primary',
      secondaryBg: '--color-bg-secondary',
      cardBg: '--color-bg-card',
      primaryText: '--color-text-primary',
      secondaryText: '--color-text-secondary',
      primaryAccent: '--color-accent-primary',
      secondaryAccent: '--color-accent-secondary',
      borderColor: '--color-border',
    };

    Object.entries(mapping).forEach(([key, cssVar]) => {
      if (themeConfig[key]) {
        root.style.setProperty(cssVar, themeConfig[key]);
      }
    });

    if (themeConfig.headingFont) {
      root.style.setProperty('--font-heading', `'${themeConfig.headingFont}', system-ui, sans-serif`);
    }
    if (themeConfig.bodyFont) {
      root.style.setProperty('--font-body', `'${themeConfig.bodyFont}', system-ui, sans-serif`);
    }
    if (themeConfig.accentFont) {
      root.style.setProperty('--font-accent', `'${themeConfig.accentFont}', ui-monospace, monospace`);
    }

    setTheme(themeConfig);
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, applyTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
