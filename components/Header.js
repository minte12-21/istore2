'use client';
import { useState } from 'react';
import { Languages, ChevronDown } from 'lucide-react';
import { useApp } from './Providers';
import './Header.css';

export default function Header() {
  const { lang, setLang, t } = useApp();
  const [logoErr, setLogoErr] = useState(false);

  // The pill shows the language you can switch to (like the design: "Amharic")
  const toggleLang = () => setLang(lang === 'en' ? 'am' : 'en');

  return (
    <header className="hd">
      <a href="#home" className="hd-logo" aria-label="I Store Equb">
        {!logoErr ? (
          <img
            src="/images/logo.png"
            alt="I Store by Dev Equb"
            className="hd-logo-img"
            onError={() => setLogoErr(true)}
          />
        ) : (
          <span className="hd-fallback">
            IStore <small>E Q U B</small>
          </span>
        )}
      </a>

      <div className="hd-right">
        <button className="hd-lang" type="button" onClick={toggleLang} aria-label="Change language">
          <Languages size={20} strokeWidth={2} />
          <span>{t('langOther')}</span>
          <ChevronDown size={14} strokeWidth={2.6} />
        </button>

        <button className="hd-avatar" type="button" aria-label="Profile">
          <span className="hd-img" />
          <span className="hd-dot" />
        </button>
      </div>
    </header>
  );
}