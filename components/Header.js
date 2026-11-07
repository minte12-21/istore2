'use client';
import { Car, User } from 'lucide-react';
import { useApp } from './Providers';
import './Header.css';

export default function Header() {
  const { lang, setLang } = useApp();
  return (
    <header className="hd">
      <a href="#home" className="hd-logo">
        <span className="hd-logo-ico"><Car size={26} strokeWidth={1.7} /></span>
        <span className="hd-logo-t"><b>I Store</b><small>by <i>Dev Equb</i></small></span>
      </a>
      <div className="hd-right">
        <div className="hd-lang" role="group" aria-label="Language">
          {[['en', 'EN'], ['am', 'አማ']].map(([l, x]) => (
            <button key={l} onClick={() => setLang(l)} className={lang === l ? 'on' : ''}>{x}</button>
          ))}
        </div>
        <a href="#profile" className="hd-avatar" aria-label="Profile">
          <span className="hd-ph"><User size={20} /></span>
          <span className="hd-img" />
          <span className="hd-dot" />
        </a>
      </div>
    </header>
  );
}
