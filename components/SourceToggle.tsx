'use client';
import { useState } from 'react';

// Below 1024px the source column collapses into a bar; this opens it. Hidden on desktop.
export function SourceToggle() {
  const [open, setOpen] = useState(false);
  const toggle = () => {
    document.getElementById('source')?.toggleAttribute('data-open', !open);
    setOpen(!open);
  };
  return (
    <button type="button" className="source-toggle" aria-expanded={open} aria-controls="source-body" onClick={toggle}>
      {open ? 'chiudi ▴' : 'apri ▾'}
    </button>
  );
}
