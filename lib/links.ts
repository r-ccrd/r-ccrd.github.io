// Placeholders like {{email}} must not become broken links: they render as plain text until replaced.
export const isReal = (v: string) => !!v && !v.includes('{{');
export const mailto = (email: string) => (isReal(email) ? `mailto:${email}` : undefined);
export const ext = (url: string) => (isReal(url) ? url : undefined);
