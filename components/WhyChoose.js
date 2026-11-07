'use client';
import { useState } from 'react';
import { Car, ShieldCheck, ChevronRight } from 'lucide-react';
import { useApp } from './Providers';
import './Sections.css';

export default function WhyChoose() {
  const { t } = useApp();
  const [err, setErr] = useState(false);
  return (
    <section className="why-wrap">
      <div className="why">
        <div className="why-art">
          {err ? (
            <>
              <Car className="why-car" strokeWidth={1.6} />
              <ShieldCheck className="why-shield" strokeWidth={2} />
            </>
          ) : (
            <img src="/images/why-car.png" alt="" className="why-img" onError={() => setErr(true)} />
          )}
        </div>
        <div className="why-text">
          <b>{t('whyT')}</b>
          <small>{t('whyBy')}</small>
          <p>{t('whyD')}</p>
        </div>
        <a href="#about" className="why-go" aria-label="More"><ChevronRight size={20} /></a>
      </div>
    </section>
  );
}