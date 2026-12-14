import { person, projects, type Project } from '@/content/site';

export const profile = {
  ruolo: person.role,
  prima: person.before,
  studi: person.studies,
  cerca: person.seeking,
  contatto: person.email,
};

export const spec = (p: Project) => ({ nome: p.title, tipo: p.discipline, contesto: p.context, ruolo: p.role, anno: p.year });

export const workSpecs = projects.map((p, i) => ({ id: `work-${i + 1}`, label: `lavoro ${String(i + 1).padStart(2, '0')}`, data: spec(p) }));
