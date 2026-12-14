import Link from 'next/link';
import { SourceToggle } from './SourceToggle';
import { person } from '@/content/site';
import { ext, mailto } from '@/lib/links';

const NAV = [
  ['/lavori/', 'lavori'],
  ['/about/', 'about'],
  ['/contatti/', 'contatti'],
] as const;

type Props = { file: string; crumb: string; current?: string; source: React.ReactNode; children: React.ReactNode };

// Every page has the same shape: the "source" (who I am, the brief) on the left, the visual output on the right.
export function Split({ file, crumb, current, source, children }: Props) {
  const cv = ext(person.cv);
  return (
    <>
      <a className="skip" href="#main">
        Vai al contenuto
      </a>
      <div className="split">
        <aside className="source" id="source" aria-label="Sorgente">
          <div className="source-head">
            <Link href="/" className="source-file" aria-label={`${person.name}, home`}>
              {file}
            </Link>
            <SourceToggle />
          </div>
          <nav className="source-nav" aria-label="Principale">
            <ul>
              {NAV.map(([href, label]) => (
                <li key={href}>
                  <Link href={href} aria-current={current === label ? 'page' : undefined}>
                    → {label}
                  </Link>
                </li>
              ))}
              <li>{cv ? <a href={cv}>↓ cv.pdf</a> : <span>↓ {person.cv}</span>}</li>
            </ul>
          </nav>
          <div className="source-body" id="source-body">
            {source}
          </div>
        </aside>
        <main id="main" className="output">
          <p className="output-head">
            <span>output / {crumb}</span>
            <Mail className="accent-link" />
          </p>
          {children}
          <Footer />
        </main>
      </div>
    </>
  );
}

export function Mail({ className, children }: { className?: string; children?: React.ReactNode }) {
  const href = mailto(person.email);
  const body = children ?? `${person.email} →`;
  return href ? (
    <a className={className} href={href}>
      {body}
    </a>
  ) : (
    <span className={className}>{body}</span>
  );
}

function Footer() {
  const links = [
    ['linkedin →', person.linkedin],
    ['github →', person.github],
    ['cv.pdf ↓', person.cv],
  ];
  return (
    <footer className="footer">
      <Mail className="footer-mail">{person.email}</Mail>
      <div className="footer-row">
        <ul className="footer-links">
          {links.map(([label, url]) => (
            <li key={label}>{ext(url) ? <a href={url}>{label}</a> : <span title={url}>{label}</span>}</li>
          ))}
        </ul>
        <p className="caption">
          © 2026 · <a href="https://github.com/r-ccrd/r-ccrd.github.io">sorgente su GitHub</a>
        </p>
      </div>
    </footer>
  );
}
