'use client';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, ReactNode } from 'react';
import { T, Lang, Dict } from './i18n';

type Theme = 'light' | 'dark';
type Ctx = {
  lang: Lang; theme: Theme; t: Dict; cart: number;
  toggleLang: () => void; toggleTheme: () => void; addToCart: () => void;
  money: (n: number) => string;
};
const SettingsCtx = createContext<Ctx | null>(null);
export const useSettings = () => {
  const c = useContext(SettingsCtx);
  if (!c) throw new Error('useSettings must be used inside SettingsProvider');
  return c;
};

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('en');
  const [theme, setTheme] = useState<Theme>('light');
  const [cart, setCart] = useState(0);

  // read saved choice (the inline script in layout.tsx already set the attributes before paint)
  useEffect(() => {
    const l = localStorage.getItem('bh-lang') as Lang | null;
    if (l === 'ar' || l === 'en') setLang(l);
    const th = localStorage.getItem('bh-theme') as Theme | null;
    setTheme(th ?? (matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light'));
  }, []);
  useEffect(() => {
    const r = document.documentElement;
    r.lang = lang; r.dir = lang === 'ar' ? 'rtl' : 'ltr';
    localStorage.setItem('bh-lang', lang);
  }, [lang]);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('bh-theme', theme);
  }, [theme]);

  const money = useCallback(
    (n: number) => new Intl.NumberFormat(lang === 'ar' ? 'ar-SA' : 'en-SA', { style: 'currency', currency: 'SAR' }).format(n),
    [lang]
  );
  const value = useMemo<Ctx>(() => ({
    lang, theme, t: T[lang], cart, money,
    toggleLang: () => setLang(l => (l === 'en' ? 'ar' : 'en')),
    toggleTheme: () => setTheme(x => (x === 'dark' ? 'light' : 'dark')),
    addToCart: () => setCart(c => c + 1),
  }), [lang, theme, cart, money]);
  return <SettingsCtx.Provider value={value}>{children}</SettingsCtx.Provider>;
}
