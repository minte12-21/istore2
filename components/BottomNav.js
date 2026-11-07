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
      <svg className="bn-wave" viewBox="0 0 390 120" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="bnw" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7fe3a0" stopOpacity=".75" />
            <stop offset="1" stopColor="#c9f4d6" stopOpacity=".9" />
          </linearGradient>
        </defs>
        <path d="M0 38 C60 8 125 20 200 40 S335 58 390 18 L390 120 L0 120 Z" fill="#a6ecbd" fillOpacity=".45" />
        <path d="M0 64 C70 40 150 50 215 64 S335 80 390 50 L390 120 L0 120 Z" fill="url(#bnw)" />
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