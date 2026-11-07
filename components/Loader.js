'use client';
import { useEffect, useState } from 'react';
import { Car } from 'lucide-react';
import './Loader.css';

export default function Loader() {
  const [show, setShow] = useState(true);
  const [hide, setHide] = useState(false);
  useEffect(() => {
    const a = setTimeout(() => setHide(true), 700);
    const b = setTimeout(() => setShow(false), 1100);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, []);
  if (!show) return null;
  return (
    <div className={`ld ${hide ? 'ld-hide' : ''}`} role="status" aria-label="Loading">
      <div className="ld-ring"><Car className="ld-car" size={34} strokeWidth={1.8} /></div>
      <p className="ld-text">I Store<span>.</span><span>.</span><span>.</span></p>
    </div>
  );
}
