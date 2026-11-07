'use client';
import { useState } from 'react';
import { Home, Info, FileText, Users, Phone } from 'lucide-react';
import { useApp } from './Providers';
import './BottomNav.css';

const TABS = [['home', Home, 'home'], ['about', Info, 'about'], ['rules', FileText, 'rules'], ['members', Users, 'membersNav'], ['contact', Phone, 'contact']];

export default function BottomNav() {
  const { t } = useApp();
  const [active, setActive] = useState('home');
  return (
    <nav className="bn" aria-label="Main">
      {TABS.map(([id, Icon, key]) => (
        <a key={id} href={`#${id}`} onClick={() => setActive(id)} className={active === id ? 'on' : ''}>
          <Icon size={26} strokeWidth={1.7} fill={active === id && id === 'home' ? 'currentColor' : 'none'} />
          <span>{t(key)}</span>
        </a>
      ))}
    </nav>
  );
}