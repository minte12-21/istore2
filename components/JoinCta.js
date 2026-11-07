'use client';
import { Rocket, ChevronRight, ShieldCheck } from 'lucide-react';
import { useApp } from './Providers';
import './Sections.css';

export default function JoinCta() {
  const { t } = useApp();
  return (
    <section className="cta" id="join">
      <a href="#join" className="cta-btn"><Rocket size={22} /><span>{t('joinEqub')}</span><ChevronRight size={22} /></a>
      <p className="cta-note"><ShieldCheck size={16} /> {t('safe')}</p>
    </section>
  );
}
