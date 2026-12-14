import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Split } from '@/components/Split';
import { Toc } from '@/components/Toc';
import { Cover } from '@/components/Work';
import { projects } from '@/content/site';

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.filter((p) => p.slug).map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return { title: p?.title };
}

export default async function CaseStudy({ params }: Params) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects.slice(i + 1).find((x) => x.slug);
  const brief = [
    ['problema', p.summary.problem],
    ['cosa ho fatto', p.summary.did],
    ['esito', p.summary.outcome],
    ['ruolo · team', `${p.role} · ${p.team}`],
    ['contesto', `${p.context} · ${p.year}`],
    ['strumenti', p.tools],
  ];
  return (
    <Split
      file={`${p.slug}/brief.md`}
      crumb={`lavori / ${p.slug}`}
      current="lavori"
      source={
        <>
          <Link href="/lavori/" className="back">
            ← lavori
          </Link>
          <dl className="brief">
            <dt className="brief-h"># {p.title}</dt>
            <dd>{p.discipline}</dd>
            {brief.map(([k, v]) => (
              <div key={k}>
                <dt>## {k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <Toc items={p.sections} />
        </>
      }
    >
      <section className="hero">
        <h1 className="display">{p.title}</h1>
        <p className="lead">{p.oneLiner}</p>
        <Cover src={p.cover} label="immagine chiave del progetto" ratio="16 / 10" />
      </section>
      {p.sections.map((s, n) => (
        <section key={s.id} id={s.id} className="chapter">
          <h2 className="h2">
            <span className="work-n">{`0${n + 1}`}</span> {s.title}
          </h2>
          <p className="body measure">{s.body}</p>
          {s.images && (
            <div className="figures" data-count={s.images.length}>
              {s.images.map((label) => (
                <Cover key={label} label={label.replace(/[{}]/g, '')} ratio={s.images!.length > 1 ? '4 / 5' : '16 / 10'} />
              ))}
            </div>
          )}
        </section>
      ))}
      <Link href={next ? `/lavori/${next.slug}/` : '/lavori/'} className="next">
        <span className="label">{next ? 'prossimo lavoro' : 'tutti i lavori'}</span>
        <span className="h2">{next ? next.title : 'Torna all’indice'} →</span>
      </Link>
    </Split>
  );
}
