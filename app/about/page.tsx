import type { Metadata } from 'next';
import { Split } from '@/components/Split';
import { about } from '@/content/site';

export const metadata: Metadata = { title: 'About' };

export default function About() {
  return (
    <Split
      file="storia.log"
      crumb="about"
      current="about"
      source={
        <>
          <ol className="changelog">
            {[...about.chapters].reverse().map((c) => (
              <li key={c.tag}>
                <span className="code-key">{c.tag}</span> {c.title.toLowerCase()}
              </li>
            ))}
          </ol>
          <p className="plain">In chiaro: informatica, poi data engineering, poi il master in branding. Oggi visual designer.</p>
        </>
      }
    >
      <section className="hero">
        <h1 className="display">{about.title}</h1>
        <p className="lead">{about.intro}</p>
      </section>
      {about.chapters.map((c) => (
        <section key={c.tag} className="chapter">
          <h2 className="h2">
            <span className="work-n">{c.tag}</span> {c.title}
          </h2>
          <p className="body measure">{c.body}</p>
        </section>
      ))}
    </Split>
  );
}
