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
          <>
            {/* 1) icon  |  2) divider line  |  3) text logo */}
            <img
              src="/images/log.png"
              alt=""
              className="hd-mark"
              onError={() => setLogoErr(true)}
            />
            <span className="hd-div" />
            <img
              src="/images/logo-te.png"
              alt="I Store by Dev Equb"
              className="hd-word"
              onError={() => setLogoErr(true)}
            />
          </>
        ) : (
          <span className="hd-fallback">
            IStore <small>E Q U B</small>
          </span>
        )}
      </a>

      <div className="hd-right">
        <button className="hd-lang" type="button" onClick={toggleLang} aria-label="Change language">
          <Languages size={19} strokeWidth={2} />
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