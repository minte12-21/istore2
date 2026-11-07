'use client';
import { Users, ArrowRight, ShieldCheck, Handshake } from 'lucide-react';
import { useApp } from './Providers';
import './Sections.css';

export default function JoinCta() {
  const { t } = useApp();
  return (
    <section className="cta" id="join">
      <a href="#join" className="cta-btn">
        <Users className="cta-users" strokeWidth={1.8} />
        <span>{t('joinEqub')}</span>
        <i className="cta-go"><ArrowRight strokeWidth={2.4} /></i>
      </a>
      <div className="trust">
        <span><ShieldCheck strokeWidth={1.9} /><em>{t('safe')}</em></span>
        <span><Handshake strokeWidth={1.9} /><em>{t('transparent')}</em></span>
        <span><ShieldCheck strokeWidth={1.9} /><em>{t('trusted')}</em></span>
      </div>
    </section>
  );
}