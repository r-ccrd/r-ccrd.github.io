import Link from 'next/link';
import { Split } from '@/components/Split';
import { Json } from '@/components/Json';

export default function NotFound() {
  return (
    <Split file="404.json" crumb="404" source={<Json data={{ errore: '404', pagina: 'non trovata' }} label="Errore" />}>
      <section className="hero">
        <h1 className="display">Non è qui.</h1>
        <p className="lead">Questa pagina non esiste.</p>
        <Link href="/" className="accent-link">
          ← Torna alla home
        </Link>
      </section>
    </Split>
  );
}
