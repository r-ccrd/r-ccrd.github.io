'use client';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { Json } from './Json';
import { reducedMotion } from '@/lib/motion';

export type Spec = { id: string; label: string; data: Record<string, string> };

// The source column follows the reader: it shows the brief of the project currently in the middle of the screen.
export function ActiveSpec({ specs }: { specs: Spec[] }) {
  const [i, setI] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setI(specs.findIndex((s) => s.id === e.target.id))),
      { rootMargin: '-45% 0px -45% 0px' },
    );
    specs.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [specs]);

  // Lines re-type one after the other, like a file being rewritten.
  useEffect(() => {
    if (first.current) return void (first.current = false);
    if (reducedMotion() || !ref.current) return;
    gsap.fromTo(ref.current.querySelectorAll('.code > span'), { opacity: 0, x: -6 }, { opacity: 1, x: 0, duration: 0.25, stagger: 0.04, ease: 'power2.out' });
  }, [i]);

  const s = specs[i];
  return (
    <div ref={ref} className="active-spec">
      <p className="code-comment">{`// in vista: ${s.label}`}</p>
      <Json data={s.data} label={`Scheda di ${s.label}`} />
    </div>
  );
}
