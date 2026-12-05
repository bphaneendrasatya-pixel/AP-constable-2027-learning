import React, { createContext, useContext, useEffect, useState } from 'react';
import { translations } from '../i18n/translations.js';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('ap_theme') === 'dark');
  const [lang, setLang] = useState(() => localStorage.getItem('ap_lang') || 'en');

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) root.classList.add('dark');
    else root.classList.remove('dark');
    localStorage.setItem('ap_theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('ap_lang', lang);
  }, [lang]);

  const t = (key) => translations[lang]?.[key] || translations.en[key] || key;

  return (
    <ThemeContext.Provider value={{ darkMode, setDarkMode, toggleDarkMode: () => setDarkMode((v) => !v), lang, setLang, t }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
