'use client';
import { useState } from 'react';
import { Home, Info, ScrollText, Users, Phone } from 'lucide-react';
import { useApp } from './Providers';
import './BottomNav.css';

const TABS = [['home', Home, 'home'], ['about', Info, 'about'], ['rules', ScrollText, 'rules'], ['members', Users, 'membersNav'], ['contact', Phone, 'contact']];

export default function BottomNav() {
  const { t } = useApp();
  const [active, setActive] = useState('home');
  return (
    <nav className="bn" aria-label="Main">
      {TABS.map(([id, Icon, key]) => (
        <a key={id} href={`#${id}`} onClick={() => setActive(id)} className={active === id ? 'on' : ''}>
          <Icon size={23} strokeWidth={1.8} />
          <span>{t(key)}</span>
        </a>
      ))}
    </nav>
  );
}
