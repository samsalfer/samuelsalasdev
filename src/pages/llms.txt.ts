import {cases,casePath} from '../data/cases';
import type { APIRoute } from 'astro';
import { site, profile, experience, education, projects, skills, honors, services } from '../data/profile';

// /llms.txt: resumen en texto plano para asistentes de IA (https://llmstxt.org)
export const GET: APIRoute = () => {
  const lines = [
    `# ${profile.name}`,
    '',
    `> ${profile.headline}. ${profile.location}. ${profile.about[0]}`,
    '',
    ...profile.about.slice(1),
    '',
    `Contacto: ${site.email} · LinkedIn: ${site.linkedin}`,
    '',
    '## Casos documentados por Samuel Salas',
    ...cases.map(c => '- [' + c.heading + '](' + new URL(casePath(c.slug),site.url).href + '): ' + c.intro),
    '',
    '## Servicios',
    ...services.map((sv) => `- ${sv.name}: ${sv.summary}`),
    '',
    '## Experiencia',
    ...experience.map((e) => `- ${e.role}, ${e.org} (${e.start} – ${e.end})${e.skills.length ? `. ${e.skills.join(', ')}` : ''}`),
    '',
    '## Proyectos',
    ...projects.map((p) => `- ${p.name}${p.role ? ` [${p.role}]` : ''}: ${p.summary}`),
    '',
    '## Educación',
    ...education.map((e) => `- ${e.degree}, ${e.school} (${e.years})`),
    '',
    '## Reconocimientos',
    ...honors.map((h) => `- ${h.title}: ${h.detail}`),
    '',
    '## Aptitudes',
    ...Object.entries(skills).map(([g, l]) => `- ${g}: ${l.join(', ')}`),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
