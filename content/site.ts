/*
 * SITE CONTENT: the only file to edit for words, links and projects.
 * Anything written as {{like this}} is a placeholder Ric must replace (list in README.md).
 * Never put invented clients, numbers or testimonials here.
 */

export const person = {
  name: 'Riccardo Santarossa',
  role: 'brand & visual designer',
  before: 'data engineer, ~2 anni',
  studies: ['Scienze e Tecnologie Informatiche', 'Master Branding e Visual Design, Talent Garden'],
  seeking: '{{ruolo che cerchi}}',
  email: '{{email}}',
  linkedin: '{{linkedin}}',
  github: '{{github}}',
  cv: '{{cv.pdf}}',
  plain: 'In chiaro: disegno identità visive. Prima costruivo pipeline di dati, e si vede nel metodo.',
};

export const home = {
  title: ['Scrivo il sistema.', 'Poi disegno il segno.'],
  intro:
    "Brand identity e visual design per chi vuole un'identità che funzioni anche quando la usano altri: regole chiare, file puliti, un sito che la fa vivere.",
  about: {
    heading: 'Prima i dati, poi il segno.',
    body: 'Due anni da data engineer mi hanno insegnato a progettare cose che reggono. Il master in Branding e Visual Design a Talent Garden mi ha dato il linguaggio per renderle belle.',
  },
};

export type Section = { id: string; title: string; body: string; images?: string[] };
export type Project = {
  slug: string; // '' = no case study page yet
  title: string;
  discipline: string;
  context: string;
  year: string;
  role: string;
  team: string;
  tools: string;
  cover?: string; // path under /public, e.g. '/work/fabalous.avif'
  oneLiner: string;
  summary: { problem: string; did: string; outcome: string };
  sections: Section[];
};

export const projects: Project[] = [
  {
    slug: 'fabalous',
    title: 'FABALOUS',
    discipline: '{{disciplina}}',
    context: 'Talent Garden',
    year: '{{anno}}',
    role: '{{ruolo}}',
    team: '{{team / con chi}}',
    tools: '{{strumenti}}',
    oneLiner: '{{Una frase su cosa è FABALOUS e perché esiste.}}',
    summary: {
      problem: '{{Il problema in una riga}}',
      did: '{{Il tuo contributo in una riga}}',
      outcome: '{{Esito qualitativo o metrica verificata}}',
    },
    sections: [
      { id: 'problema', title: 'Problema', body: '{{Contesto, brief e vincoli. Per chi era, cosa non funzionava, cosa chiedeva il brief.}}' },
      {
        id: 'processo',
        title: 'Processo',
        body: '{{Ricerca, concept scartati e perché. Mostra anche le strade abbandonate.}}',
        images: ['{{concept scartato}}', '{{concept scelto}}'],
      },
      {
        id: 'soluzione',
        title: 'Soluzione',
        body: '{{Il sistema finale: marchio, colore, tipografia, applicazioni. Il perché di ogni scelta.}}',
        images: ['{{sistema di identità}}'],
      },
      {
        id: 'risultato',
        title: 'Risultato',
        body: '{{Esito onesto: cosa è successo dopo, feedback reale, cosa hai imparato. Se i numeri sono del cliente, dillo.}}',
      },
    ],
  },
  {
    slug: '',
    title: '{{progetto 02}}',
    discipline: '{{disciplina}}',
    context: '{{contesto}}',
    year: '{{anno}}',
    role: '{{ruolo}}',
    team: '',
    tools: '',
    oneLiner: '',
    summary: { problem: '', did: '', outcome: '' },
    sections: [],
  },
  {
    slug: '',
    title: '{{progetto 03}}',
    discipline: '{{disciplina}}',
    context: '{{contesto}}',
    year: '{{anno}}',
    role: '{{ruolo}}',
    team: '',
    tools: '',
    oneLiner: '',
    summary: { problem: '', did: '', outcome: '' },
    sections: [],
  },
];

// Experiments kept apart from selected work (studios ask to see them).
export const lab = [
  { date: '{{AAAA-MM}}', title: '{{esperimento tipografico}}' },
  { date: '{{AAAA-MM}}', title: '{{prova di motion o di codice}}' },
];

export const about = {
  title: 'Dal codice al segno.',
  intro: 'Non ho cambiato mestiere per caso. Ho cambiato strumenti, il modo di ragionare è rimasto.',
  chapters: [
    {
      tag: 'v1',
      title: 'Informatica',
      body: 'Laurea triennale in Scienze e Tecnologie Informatiche. Prima di disegnare le cose, capire come funzionano.',
    },
    {
      tag: 'v2',
      title: 'Data engineering',
      body: 'Circa due anni a costruire pipeline di dati: sistemi che devono reggere anche quando nessuno li guarda. {{Un esempio concreto di cosa facevi, senza dati riservati.}}',
    },
    {
      tag: 'v3',
      title: 'Branding e visual design',
      body: 'Il Master in Branding e Visual Design a Talent Garden. {{Cosa ti ha fatto cambiare strada, in due righe tue.}}',
    },
    {
      tag: 'v4',
      title: 'Adesso',
      body: 'Progetto identità visive come sistemi: regole chiare, applicazioni coerenti, e il codice per farle vivere sul web. Cerco: {{ruolo che cerchi}}.',
    },
  ],
};

export const contact = {
  title: 'Scrivimi.',
  body: 'Per una posizione, un progetto di identità o due chiacchiere su design e codice. {{Tempi di risposta o disponibilità.}}',
};
