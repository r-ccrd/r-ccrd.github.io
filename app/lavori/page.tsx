import type { Metadata } from 'next';
import { Split } from '@/components/Split';
import { Json } from '@/components/Json';
import { WorkItem } from '@/components/Work';
import { lab, projects } from '@/content/site';

export const metadata: Metadata = { title: 'Lavori' };

export default function Work() {
  const ready = projects.filter((p) => p.slug).length;
  return (
    <Split
      file="lavori/index.json"
      crumb="lavori"
      current="lavori"
      source={
        <>
          <Json data={{ lavori: String(projects.length), 'case study pronti': String(ready), esperimenti: String(lab.length) }} label="Indice" />
          <p className="plain">In chiaro: i lavori selezionati, poi il Lab con esperimenti e prove di codice, tenuti separati.</p>
        </>
      }
    >
      <section className="hero">
        <h1 className="display">Lavori</h1>
        <p className="lead">Pochi progetti, raccontati per intero: problema, processo, soluzione, risultato.</p>
      </section>
      <ol className="works">
        {projects.map((p, i) => (
          <WorkItem key={p.title} p={p} i={i} />
        ))}
      </ol>
      <section className="lab" aria-labelledby="lab-h">
        <h2 id="lab-h" className="h2">
          Lab
        </h2>
        <p className="body measure">Esperimenti, prove di codice e cose strane. Non sono case study, sono il mio quaderno.</p>
        <ul className="log">
          {lab.map((x, i) => (
            <li key={i}>
              <span className="label">{x.date}</span>
              <span>{x.title}</span>
            </li>
          ))}
        </ul>
      </section>
    </Split>
  );
}
