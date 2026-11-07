'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import { T } from '@/lib/i18n';

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

export default function Providers({ children }) {
  const [lang, setLangState] = useState('en');

  useEffect(() => {
    try {
      const l = localStorage.getItem('lang');
      if (l === 'en' || l === 'am') setLangState(l);
    } catch {}
  }, []);

  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  const setLang = (l) => {
    setLangState(l);
    try { localStorage.setItem('lang', l); } catch {}
  };

  const t = (k) => T[lang]?.[k] ?? T.en[k] ?? k;

  return <Ctx.Provider value={{ lang, setLang, t }}>{children}</Ctx.Provider>;
}