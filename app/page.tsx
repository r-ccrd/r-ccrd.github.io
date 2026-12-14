import Link from 'next/link';
import { Split } from '@/components/Split';
import { Json } from '@/components/Json';
import { ActiveSpec } from '@/components/ActiveSpec';
import { WorkItem } from '@/components/Work';
import { home, person, projects } from '@/content/site';
import { profile, workSpecs } from '@/lib/specs';

export default function Home() {
  return (
    <Split
      file="riccardo_santarossa.json"
      crumb="home"
      source={
        <>
          <Json data={profile} label="Profilo" />
          <p className="plain">{person.plain}</p>
          <ActiveSpec specs={workSpecs} />
        </>
      }
    >
      <section className="hero">
        <h1 className="display">
          {home.title.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </h1>
        <p className="lead">{home.intro}</p>
      </section>

      <section aria-labelledby="work-h">
        <h2 id="work-h" className="sr-only">
          Lavori selezionati
        </h2>
        <ol className="works">
          {projects.map((p, i) => (
            <WorkItem key={p.title} p={p} i={i} id={workSpecs[i].id} />
          ))}
        </ol>
        <Link href="/lavori/" className="accent-link more">
          Tutti i lavori ed esperimenti →
        </Link>
      </section>

      <section className="panel">
        <h2 className="h2">{home.about.heading}</h2>
        <p className="body measure">{home.about.body}</p>
        <Link href="/about/" className="accent-link">
          La storia completa →
        </Link>
      </section>
    </Split>
  );
}
