// The pages of the site and their addresses in each language. Plain data, no
// React: scripts/pages.js reads it to write one HTML copy per address.
//   /it/gioco  /en/game   /it/guida  /en/guide   /it/contatti  /en/contact
// Old addresses (/posta, /guida, /contact) still work: they lead to the same
// page in the language the person prefers.

export const LINGUE = ['it', 'en'];

export const PAGINE = [
  { id: 'home', slug: { it: '', en: '' } },
  { id: 'gioco', slug: { it: 'gioco', en: 'game' }, vecchio: 'posta' },
  { id: 'guida', slug: { it: 'guida', en: 'guide' }, vecchio: 'guida' },
  { id: 'contatti', slug: { it: 'contatti', en: 'contact' }, vecchio: 'contact' },
];

/** Address of a page in a language: '/it', '/en/game'. */
export function percorso(id, lingua) {
  const pagina = PAGINE.find((p) => p.id === id);
  if (!pagina || !LINGUE.includes(lingua)) throw new Error('pagina-sconosciuta');
  const slug = pagina.slug[lingua];
  return slug ? `/${lingua}/${slug}` : `/${lingua}`;
}

/** The same address without the trailing slash or the .html GitHub Pages may add. */
export function normalizza(pathname) {
  const p = pathname.replace(/\.html$/, '').replace(/\/index$/, '').replace(/\/+$/, '');
  return p === '' ? '/' : p;
}

/**
 * What an address means: `{ lingua, pagina }` for '/it/gioco' (pagina is null for
 * an unknown page of a language), `{ lingua: null, pagina }` for an old address
 * such as '/posta' ('home' for '/'), `{ lingua: null, pagina: null }` otherwise.
 */
export function analizza(pathname) {
  const p = normalizza(pathname);
  if (p === '/') return { lingua: null, pagina: 'home' };
  const [, prima, seconda, resto] = p.split('/');
  if (LINGUE.includes(prima)) {
    if (resto !== undefined) return { lingua: prima, pagina: null };
    if (seconda === undefined) return { lingua: prima, pagina: 'home' };
    const pagina = PAGINE.find((x) => x.slug[prima] === seconda);
    return { lingua: prima, pagina: pagina ? pagina.id : null };
  }
  if (seconda === undefined) {
    const vecchia = PAGINE.find((x) => x.vecchio === prima);
    if (vecchia) return { lingua: null, pagina: vecchia.id };
  }
  return { lingua: null, pagina: null };
}

/** Every address of the site, for the HTML copies: [{ file, lingua, pagina }]. */
export function indirizzi() {
  const voci = [];
  for (const lingua of LINGUE) {
    for (const p of PAGINE) {
      voci.push({ file: p.slug[lingua] ? `${lingua}/${p.slug[lingua]}.html` : `${lingua}/index.html`, lingua, pagina: p.id });
    }
  }
  return voci;
}
