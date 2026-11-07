'use client';
import { Gem, ChevronRight } from 'lucide-react';
import { useApp } from './Providers';
import './Hero.css';

export default function Hero() {
  const { t } = useApp();
  return (
    <section className="hero" id="home">
      <div className="banner">
        <img src="/images/hero-car.png" alt="Suzuki Dzire" className="banner-img" />
        <div className="banner-text">
          <span className="banner-tag"><Gem /> {t('tag')}</span>
          <h1>
            <span className="l1">{t('t1')}</span>
            <span className="l2">{t('t2')}</span>
            <span className="l3">{t('t3')}<em>{t('t4')}</em></span>
          </h1>
          <span className="banner-by">{t('by')}</span>
          <p>{t('sub')}</p>
          <a href="#join" className="banner-btn">{t('joinNow')} <ChevronRight /></a>
        </div>
        <div className="banner-dots"><i className="on" /><i /><i /></div>
      </div>
    </section>
  );
}