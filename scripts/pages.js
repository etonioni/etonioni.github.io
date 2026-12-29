// Runs after `vite build`. GitHub Pages serves static files only: to make
// tonio.work/en/game or tonio.work/it/gioco open directly (bookmarks, a reload,
// a shared link), each address gets a copy of index.html. The app then shows the
// right page and language from the URL. The addresses come from the same list the
// app uses (src/i18n/pagine.js), so the two cannot drift apart.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { PAGINE, indirizzi, percorso } from '../src/i18n/pagine.js';
import { SITO } from '../src/i18n/sito.js';

const SITE_URL = 'https://tonio.work';

/** The HTML copies to write: [{ file, html }], given the built index.html. */
export function copie(index) {
  const site = index.match(/<title>(.*?)<\/title>/)[1];
  const copiaDi = ({ file, lingua, pagina }) => {
    const nome = SITO[lingua].pagine[pagina];
    const url = `${SITE_URL}${percorso(pagina, lingua)}`;
    const alternative = ['it', 'en']
      .map((l) => `<link rel="alternate" hreflang="${l}" href="${SITE_URL}${percorso(pagina, l)}" />`)
      .join('\n    ');
    let html = index
      .replace('<html lang="en">', `<html lang="${lingua}">`)
      .replace(`<title>${site}</title>`, `<title>${nome ? `${nome} \u00b7 ${site}` : site}</title>`)
      .replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />\n    ${alternative}`)
      .replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`);
    if (nome) html = html.replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${nome} \u00b7 ${site}" />`);
    return { file, html };
  };
  const lingue = indirizzi().map(copiaDi);
  // Old addresses (/posta, /guida, /contact): the app leads them to the right language.
  const vecchi = PAGINE.filter((p) => p.vecchio).map((p) => ({ file: `${p.vecchio}.html`, html: index }));
  // Unknown addresses: GitHub Pages serves 404.html, and the app shows the home page.
  return [...lingue, ...vecchi, { file: '404.html', html: index }];
}

// Only when run as a script (the tests import `copie`).
if (process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, '/').split('/').pop())) {
  const index = readFileSync('dist/index.html', 'utf8');
  for (const { file, html } of copie(index)) {
    mkdirSync(dirname(`dist/${file}`), { recursive: true });
    writeFileSync(`dist/${file}`, html);
  }
}
