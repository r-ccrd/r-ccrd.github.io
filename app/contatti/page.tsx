import type { Metadata } from 'next';
import { Split, Mail } from '@/components/Split';
import { Json } from '@/components/Json';
import { contact, person } from '@/content/site';

export const metadata: Metadata = { title: 'Contatti' };

export default function Contact() {
  return (
    <Split
      file="contatti.json"
      crumb="contatti"
      current="contatti"
      source={<Json data={{ email: person.email, linkedin: person.linkedin, github: person.github, cv: person.cv }} label="Contatti" />}
    >
      <section className="hero">
        <h1 className="display">{contact.title}</h1>
        <p className="lead">{contact.body}</p>
        <Mail className="h2 accent-link">{person.email} →</Mail>
      </section>
    </Split>
  );
}
