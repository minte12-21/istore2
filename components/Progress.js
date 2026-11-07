'use client';
import { CheckCircle2, Clock } from 'lucide-react';
import { useApp } from './Providers';
import './Sections.css';

// Edit these numbers here
const P = { percent: 40, paid: '2,160,000', remaining: '3,240,000' };

export default function Progress() {
  const { t } = useApp();
  return (
    <section className="card prog">
      <div className="bar-wrap">
        <div className="bar"><div className="bar-fill" style={{ width: `${P.percent}%` }}><span className="bar-tip">{P.percent}%</span></div></div>
      </div>
      <div className="prog-row">
        <div className="prog-col">
          <span className="prog-label"><CheckCircle2 className="ok" size={20} /> {t('paid')}</span>
          <b>{P.paid} <small>{t('etb')}</small></b>
        </div>
        <div className="prog-col right">
          <span className="prog-label"><Clock className="gold" size={20} /> {t('remaining')}</span>
          <b>{P.remaining} <small>{t('etb')}</small></b>
        </div>
      </div>
    </section>
  );
}
