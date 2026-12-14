import Link from 'next/link';
import type { Project } from '@/content/site';

const RATIOS = ['3 / 2', '2 / 1', '16 / 11'];

export function Cover({ src, label, ratio }: { src?: string; label: string; ratio: string }) {
  return src ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img className="cover" src={src} alt={label} loading="lazy" decoding="async" style={{ aspectRatio: ratio }} data-reveal />
  ) : (
    <div className="cover cover-ph" style={{ aspectRatio: ratio }} role="img" aria-label={`Segnaposto immagine: ${label}`} data-reveal>
      <span>{`{{${label}}}`}</span>
    </div>
  );
}

// One project in a list: big cover, then number, title and meta. Covers change ratio so the list never reads as a card grid.
export function WorkItem({ p, i, id }: { p: Project; i: number; id?: string }) {
  const n = String(i + 1).padStart(2, '0');
  const body = (
    <>
      <Cover src={p.cover} label={`cover ${p.title.replace(/[{}]/g, '')}`} ratio={RATIOS[i % RATIOS.length]} />
      <span className="work-caption">
        <span className="work-n">{n}</span>
        <span className="work-title">{p.title}</span>
        <span className="work-meta">{[p.discipline, p.context, p.year].join(' · ')}</span>
      </span>
    </>
  );
  return (
    <li id={id} className="work">
      {p.slug ? (
        <Link href={`/lavori/${p.slug}/`} className="work-link">
          {body}
        </Link>
      ) : (
        <div className="work-link is-soon">
          {body}
          <span className="caption">case study in arrivo</span>
        </div>
      )}
    </li>
  );
}
