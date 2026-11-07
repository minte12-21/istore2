'use client';
import { Users, ArrowRight, ShieldCheck, Handshake } from 'lucide-react';
import { useApp } from './Providers';
import './Sections.css';

export default function JoinCta() {
  const { t } = useApp();
  return (
    <section className="cta" id="join">
      <a href="#join" className="cta-btn">
        <Users size={26} />
        <span>{t('joinEqub')}</span>
        <i className="cta-go"><ArrowRight size={22} /></i>
      </a>
      <div className="trust">
        <span><ShieldCheck size={22} /> {t('safe')}</span>
        <span><Handshake size={22} /> {t('transparent')}</span>
        <span><ShieldCheck size={22} /> {t('trusted')}</span>
      </div>
    </section>
  );
}