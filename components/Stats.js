'use client';
import { CalendarDays, Clock, Users, Trophy } from 'lucide-react';
import { useApp } from './Providers';
import './Sections.css';

const ITEMS = [[CalendarDays, 'daily', 'dailyV'], [Clock, 'payout', 'payoutV'], [Users, 'members', 'membersV'], [Trophy, 'ends', 'endsV']];

export default function Stats() {
  const { t } = useApp();
  return (
    <section className="card stats">
      {ITEMS.map(([Icon, a, b]) => (
        <div className="stat" key={a}>
          <Icon className="stat-ico" strokeWidth={1.6} />
          <div><small>{t(a)}</small><b>{t(b)}</b></div>
        </div>
      ))}
    </section>
  );
}
