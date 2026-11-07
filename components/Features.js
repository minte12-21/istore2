'use client';
import { ShieldCheck, Handshake, Car, Rocket } from 'lucide-react';
import { useApp } from './Providers';
import './Sections.css';

const ITEMS = [[ShieldCheck, 'f1', 'f1d'], [Handshake, 'f2', 'f2d'], [Car, 'f3', 'f3d'], [Rocket, 'f4', 'f4d']];

export default function Features() {
  const { t } = useApp();
  return (
    <section className="feats">
      {ITEMS.map(([Icon, a, b]) => (
        <div className="feat" key={a}><Icon className="feat-ico" strokeWidth={1.6} /><b>{t(a)}</b><p>{t(b)}</p></div>
      ))}
    </section>
  );
}
