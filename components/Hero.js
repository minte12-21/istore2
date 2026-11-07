'use client';
import { Car, ArrowRight } from 'lucide-react';
import { useApp } from './Providers';
import './Hero.css';

export default function Hero() {
  const { t } = useApp();
  return (
    <section className="hero" id="home">
      <div className="banner">
        <img src="/images/hero-car.webp" alt="Suzuki Dzire" className="banner-img" width="1672" height="941" />
        <div className="banner-text">
          <span className="banner-tag"><Car /> {t('tag')}</span>
          <h1>{t('t1')}<br />{t('t2')} <em>{t('t3')}</em></h1>
          <p>{t('sub')}</p>
          <a href="#join" className="banner-btn">{t('joinNow')} <ArrowRight /></a>
        </div>
      </div>
    </section>
  );
}
