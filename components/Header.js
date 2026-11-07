'use client';
import { useState } from 'react';
import { Car, Bell } from 'lucide-react';
import { useApp } from './Providers';
import './Header.css';

export default function Header() {
  const { t } = useApp();
  const [logoErr, setLogoErr] = useState(false);
  return (
    <header className="hd">
      <a href="#home" className="hd-logo" aria-label="I Store by Dev Equb">
        {logoErr ? (
          <span className="hd-fallback">
            <Car className="hd-car" strokeWidth={1.7} />
            <span className="hd-logo-t"><b>I Store</b><small>{t('by')}</small></span>
          </span>
        ) : (
          <span className="hd-logo-box">
            <img src="/images/logo.jpg" alt="I Store" className="hd-logo-img" onError={() => setLogoErr(true)} />
            <span className="hd-by">{t('by')}</span>
          </span>
        )}
      </a>
      <div className="hd-right">
        <button className="hd-bell" aria-label="Notifications"><Bell size={22} /><span className="hd-red" /></button>
        <a href="#profile" className="hd-avatar" aria-label="Profile">
          <span className="hd-img" />
          <span className="hd-dot" />
        </a>
      </div>
    </header>
  );
}