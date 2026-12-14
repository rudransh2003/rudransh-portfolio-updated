/** External pages and PDFs open in a new tab; mailto and in-page links stay put. */
export function linkProps(href: string) {
  return /^https?:\/\/|\.pdf$/.test(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {}
}
