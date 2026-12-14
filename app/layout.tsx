import type { Metadata, Viewport } from 'next';
import { Archivo, Space_Mono } from 'next/font/google';
import 'lenis/dist/lenis.css';
import './globals.css';
import { Motion } from '@/components/Motion';
import { person } from '@/content/site';

const archivo = Archivo({ subsets: ['latin'], variable: '--font-archivo', display: 'swap' });
const mono = Space_Mono({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-mono', display: 'swap' });

export const metadata: Metadata = {
  title: { default: `${person.name}, ${person.role}`, template: `%s · ${person.name}` },
  description: `${person.name}: brand identity e visual design, con il metodo di chi costruiva pipeline di dati.`,
};

export const viewport: Viewport = { themeColor: '#1a1c1a' };

// Runs before paint: lets CSS know JS is on (the mobile source bar starts collapsed only then).
const boot = `document.documentElement.classList.add('js')`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it" className={`${archivo.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>
        {children}
        <Motion />
      </body>
    </html>
  );
}
