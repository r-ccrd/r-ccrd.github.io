'use client';
import { useEffect, useState } from 'react';

// Case study index: marks the section being read.
export function Toc({ items }: { items: { id: string; title: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' },
    );
    items.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [items]);
  return (
    <nav aria-label="In questa pagina">
      <ol className="toc">
        {items.map(({ id, title }, n) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={active === id ? 'location' : undefined}>
              {`0${n + 1} ${title.toLowerCase()}`}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
