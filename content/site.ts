/*
 * SITE CONTENT: the only file to edit for words and links.
 * Facts come only from the brief: name, role (programmatore/designer), the FABALOUS project
 * (Talent Garden), the bachelor's in Scienze e Tecnologie Informatiche and the Talent Garden master.
 * Everything marked PLACEHOLDER must be replaced before you share the site widely.
 */

export const person = {
  name: 'Riccardo Santarossa',
  firstName: 'Riccardo',
  lastName: 'Santarossa',
  positioning: 'Programmatore e designer.',
  intro: 'Una triennale in informatica, un master in branding e visual design. Il codice e il design, nella stessa persona.',
  // PLACEHOLDER: replace with your real address
  email: 'ciao@example.com',
};

export const rows = {
  heading: 'Ho iniziato dal codice.',
  body: 'Laurea triennale in Scienze e Tecnologie Informatiche. Prima di disegnare le cose, capire come funzionano.',
  aside: 'Il lato tecnico non è un hobby: è il punto di partenza.',
};

export const turn = {
  sentence: 'Poi il Master in Branding e Visual Design di Talent Garden: la parte che le persone vedono davvero.',
};

export const craft = {
  heading: 'Cosa faccio',
  items: [
    { word: 'Codice', text: 'Siti e prototipi in codice, così il design arriva intatto nel browser.' },
    { word: 'Brand', text: 'Identità visive: marchio, colore, tipografia.' },
    { word: 'Visual', text: 'Layout e gerarchia prima della decorazione.' },
    { word: 'Sistemi', text: 'Regole e token che tengono insieme un brand.' },
  ],
};

/*
 * FABALOUS is the only project in the brief. Its case study is not written yet.
 * When it is: update `summary`, add `href`. New projects go in the same list.
 */
export const work = {
  heading: 'Progetti',
  note: 'Case study in preparazione.',
  projects: [
    { title: 'FABALOUS', kind: 'Progetto Talent Garden', summary: 'Case study in preparazione.', href: '', placeholder: false },
  ],
};

export const route = {
  heading: 'Il percorso',
  stops: [
    { title: 'Scienze e Tecnologie Informatiche', text: 'Laurea triennale. Il lato del codice.' },
    { title: 'Branding e Visual Design', text: 'Master, Talent Garden. Il lato del design.' },
    { title: 'Adesso', text: 'Programmatore e designer: le due metà nello stesso lavoro.' },
  ],
};

export const contact = {
  big: 'ciao',
  line: 'Per progetti, collaborazioni o due chiacchiere su codice e design.',
  footer: 'Progettato e sviluppato da Riccardo Santarossa. Ogni elemento visivo di questa pagina è codice.',
};
