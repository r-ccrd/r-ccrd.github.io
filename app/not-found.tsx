import { Bar } from '@/components/Bar';

export default function NotFound() {
  return (
    <>
      <Bar base="/" />
      <main className="lost">
        <h1 className="display lost-h">Non è qui.</h1>
        <p>Questa pagina non esiste.</p>
        <a className="hero-cta" href="/">
          Torna al portfolio
        </a>
      </main>
    </>
  );
}
