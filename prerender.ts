import type { Plugin } from 'vite'
import { closing, experience, interview, journey, profile, technical } from './src/content/portfolio'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const list = (items: string[]) => `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`

// Writes the site's text into index.html for readers that don't run JavaScript.
// React replaces it as soon as the app mounts.
export function prerender(): Plugin {
  const html = [
    `<h1>${esc(profile.name)}, ${esc(profile.role)}</h1>`,
    `<p>${esc(interview.answer)} ${esc(profile.intro)}</p>`,
    `<p>${profile.links.map((l) => `<a href="${esc(l.href)}">${esc(l.label)}</a>`).join(' ')} ${esc(closing.email)}</p>`,
    `<h2>${esc(experience.title)}</h2>`,
    ...journey.milestones.map(
      (m) => `<h3>${esc(m.title)}</h3><p>${esc(m.date ?? '')}</p>${list(m.built)}<p>${esc(m.stack.join(', '))}</p>`,
    ),
    `<h2>Skills</h2>`,
    ...technical.groups.map((g) => `<h3>${esc(g.title)}</h3>${list(g.skills.map((s) => `${s.name}: ${s.proof}`))}`),
    `<p>${esc(experience.also)}</p>`,
    `<h2>${esc(experience.educationTitle)}</h2>`,
    `<p>${esc(Object.values(experience.education).join(', '))}</p>`,
  ].join('')

  return {
    name: 'prerender-content',
    apply: 'build',
    transformIndexHtml: (page) =>
      page.replace('<div id="root"></div>', () => `<div id="root"><noscript><style>body{background:#0a0a0f;color:#fff}</style></noscript>${html}</div>`),
  }
}
