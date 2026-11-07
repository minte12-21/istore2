'use client';
import { useState } from 'react';
import { Home, Info, FileText, Users, Phone } from 'lucide-react';
import { useApp } from './Providers';
import './BottomNav.css';

const TABS = [
  ['home', Home, 'home'],
  ['about', Info, 'about'],
  ['rules', FileText, 'rules'],
  ['members', Users, 'membersNav'],
  ['contact', Phone, 'contact'],
];

export default function BottomNav() {
  const { t } = useApp();
  const [active, setActive] = useState('home');

  return (
    <div className="bn-wrap">
      {/* layered green hills behind the nav */}
      <svg className="bn-wave" viewBox="0 0 390 128" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="bnw1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#4fdc82" stopOpacity=".85" />
            <stop offset="1" stopColor="#c4f5d4" stopOpacity=".9" />
          </linearGradient>
          <linearGradient id="bnw2" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#22c55e" stopOpacity=".95" />
            <stop offset=".55" stopColor="#5fe28e" stopOpacity=".9" />
            <stop offset="1" stopColor="#2fd15f" stopOpacity=".95" />
          </linearGradient>
          <linearGradient id="bnw3" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f3fff7" stopOpacity=".9" />
            <stop offset="1" stopColor="#d6f8e2" stopOpacity=".95" />
          </linearGradient>
        </defs>
        <path d="M0 36 C55 6 120 14 190 34 S330 54 390 10 L390 128 L0 128 Z" fill="url(#bnw1)" />
        <path d="M0 62 C65 34 140 44 205 60 S335 80 390 44 L390 128 L0 128 Z" fill="url(#bnw2)" />
        <path d="M0 90 C80 70 160 78 230 88 S350 100 390 80 L390 128 L0 128 Z" fill="url(#bnw3)" />
      </svg>

      <nav className="bn" aria-label="Main">
        {TABS.map(([id, Icon, key]) => (
          <button
            key={id}
            type="button"
            onClick={() => setActive(id)}
            className={active === id ? 'on' : ''}
          >
            <Icon className="bn-ico" strokeWidth={1.8} fill={active === id && id === 'home' ? 'currentColor' : 'none'} />
            <span>{t(key)}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}