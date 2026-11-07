'use client';
import { CalendarDays, Clock, Users, Trophy, ChevronRight } from 'lucide-react';
import { useApp } from './Providers';
import './Sections.css';

const ITEMS = [
  [CalendarDays, 'daily', 'dailyV', '#1f9d55', '#e4f6e9'],
  [Clock, 'payout', 'payoutV', '#2563eb', '#e1ebff'],
  [Users, 'members', 'membersV', '#f97316', '#ffe8d6'],
  [Trophy, 'ends', 'endsV', '#7c3aed', '#ece3ff'],
];

export default function Stats() {
  const { t } = useApp();
  return (
    <section className="stats-wrap">
      <div className="stats">
        {ITEMS.map(([Icon, a, b, c, bg]) => (
          <div className="stat" key={a}>
            <span className="stat-tile" style={{ background: bg }}>
              <Icon className="stat-ico" strokeWidth={1.9} style={{ color: c }} />
            </span>
            <div className="stat-txt"><small>{t(a)}</small><b>{t(b)}</b></div>
            <ChevronRight className="stat-go" strokeWidth={2.2} />
          </div>
        ))}
      </div>
    </section>
  );
}