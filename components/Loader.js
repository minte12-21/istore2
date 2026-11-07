'use client';
import { useEffect, useState } from 'react';
import './Loader.css';

export default function Loader() {
  const [show, setShow] = useState(true);
  const [hide, setHide] = useState(false);
  const [imgErr, setImgErr] = useState(false);

  useEffect(() => {
    const a = setTimeout(() => setHide(true), 1300);
    const b = setTimeout(() => setShow(false), 1750);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, []);

  if (!show) return null;

  return (
    <div className={`ld ${hide ? 'ld-hide' : ''}`} role="status" aria-label="Loading" aria-busy="true">
      <div className="ld-center">
        <div className="ld-ring">
          {!imgErr ? (
            <img src="/images/log.png" alt="" className="ld-mark" onError={() => setImgErr(true)} />
          ) : (
            <span className="ld-fallback">IS</span>
          )}
        </div>

        {!imgErr ? (
          <img src="/images/logo-te.png" alt="I Store by Dev Equb" className="ld-word" onError={() => setImgErr(true)} />
        ) : (
          <p className="ld-text">IStore <small>E Q U B</small></p>
        )}

        <div className="ld-bar"><i /></div>
      </div>

      <svg className="ld-wave" viewBox="0 0 390 128" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="ldw1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#4fdc82" stopOpacity=".85" />
            <stop offset="1" stopColor="#c4f5d4" stopOpacity=".9" />
          </linearGradient>
          <linearGradient id="ldw2" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#22c55e" stopOpacity=".95" />
            <stop offset=".55" stopColor="#5fe28e" stopOpacity=".9" />
            <stop offset="1" stopColor="#2fd15f" stopOpacity=".95" />
          </linearGradient>
          <linearGradient id="ldw3" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f3fff7" stopOpacity=".9" />
            <stop offset="1" stopColor="#d6f8e2" stopOpacity=".95" />
          </linearGradient>
        </defs>
        <path d="M0 36 C55 6 120 14 190 34 S330 54 390 10 L390 128 L0 128 Z" fill="url(#ldw1)" />
        <path d="M0 62 C65 34 140 44 205 60 S335 80 390 44 L390 128 L0 128 Z" fill="url(#ldw2)" />
        <path d="M0 90 C80 70 160 78 230 88 S350 100 390 80 L390 128 L0 128 Z" fill="url(#ldw3)" />
      </svg>
    </div>
  );
}