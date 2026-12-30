// Runs after `vite build`. GitHub Pages serves static files only: to make
// tonio.work/en/game or tonio.work/it/gioco open directly (bookmarks, a reload,
// a shared link), each address gets a copy of index.html. The app then shows the
// right page and language from the URL. The addresses come from the same list the
// app uses (src/i18n/pagine.js), so the two cannot drift apart. Each copy also carries what
// search engines read: title, description, tags and a short text; plus sitemap.xml,
// robots.txt and versione.json.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { LINGUE, PAGINE, indirizzi, percorso } from '../src/i18n/pagine.js';
import { SITO } from '../src/i18n/sito.js';
import { RICERCA, TAG } from '../src/i18n/ricerca.js';
import { VERSIONE } from '../src/posta/versione.js';
import guidaIt from '../src/posta/testi/it/guida.js';
import guidaEn from '../src/posta/testi/en/guida.js';

const SITE_URL = 'https://tonio.work';
const GUIDE = { it: guidaIt, en: guidaEn };
const NOME_GIOCO = { it: 'La posta in gioco', en: 'What\u2019s at Stake' };

const sicuro = (testo) => testo.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

/**
 * Text of a page before the app loads, for search engines and for whoever has no
 * JavaScript: React replaces it. The guide is the real one, without the section
 * that gives away the ending.
 */
function testoIniziale(lingua, pagina) {
  const p = (t) => `<p>${sicuro(t)}</p>`;
  const ul = (voci) => `<ul>${voci.join('')}</ul>`;
  let titolo = pagina === 'contatti' ? SITO[lingua].contatti.titolo : NOME_GIOCO[lingua];
  let corpo;
  if (pagina === 'guida') {
    titolo = GUIDE[lingua].titolo;
    corpo = GUIDE[lingua].sezioni
      .filter((s) => !s.anticipazione)
      .map((s) => [`<h2>${sicuro(s.titolo)}</h2>`, ...s.paragrafi.map(p), s.elenco ? ul(s.elenco.map((v) => `<li>${sicuro(v)}</li>`)) : '', ...(s.dopo ?? []).map(p)].join(''))
      .join('');
  } else corpo = RICERCA[lingua][pagina].testo.map(p).join('');
  const altre = PAGINE.filter((x) => x.id !== 'home' && x.id !== pagina).map((x) => `<li><a href="${percorso(x.id, lingua)}">${sicuro(SITO[lingua].pagine[x.id])}</a></li>`);
  return `<main class="page prose testo-iniziale" style="padding-inline:1rem"><h1>${sicuro(titolo)}</h1>${corpo}${ul(altre)}</main>`;
}

const alternative = (pagina) =>
  [...LINGUE.map((l) => [l, percorso(pagina, l)]), ...(pagina === 'home' ? [['x-default', '/']] : [])].map(([lingua, indirizzo]) => ({
    lingua,
    url: `${SITE_URL}${indirizzo}`,
  }));

/** index.html with the head and the text of a page. `url` is its own address. */
function vesti(index, { lingua, pagina, url }) {
  const titolo = sicuro(SITO[lingua].titoli[pagina]);
  const descrizione = sicuro(RICERCA[lingua][pagina].descrizione);
  const testa = [
    `<meta name="description" content="${descrizione}" />`,
    `<meta name="keywords" content="${sicuro(TAG[lingua].join(', '))}" />`,
    `<meta property="og:description" content="${descrizione}" />`,
    `<meta property="og:locale" content="${lingua === 'it' ? 'it_IT' : 'en_GB'}" />`,
    ...alternative(pagina).map((a) => `<link rel="alternate" hreflang="${a.lingua}" href="${a.url}" />`),
  ];
  // Functions as replacements: in a string `$&` and the like would be read as patterns.
  return index
    .replace('<html lang="en">', () => `<html lang="${lingua}">`)
    .replace(/<title>.*?<\/title>/, () => `<title>${titolo}</title>`)
    .replace(/<link rel="canonical" href="[^"]*" \/>/, () => `<link rel="canonical" href="${url}" />`)
    .replace(/<meta property="og:url" content="[^"]*" \/>/, () => `<meta property="og:url" content="${url}" />`)
    .replace(/<meta property="og:title" content="[^"]*" \/>/, () => `<meta property="og:title" content="${titolo}" />`)
    .replace('</head>', () => `  ${testa.join('\n    ')}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${testoIniziale(lingua, pagina)}</div>`);
}

/** The HTML copies to write: [{ file, html }], given the built index.html. */
export function copie(index) {
  const lingue = indirizzi().map(({ file, lingua, pagina }) => ({
    file,
    html: vesti(index, { lingua, pagina, url: `${SITE_URL}${percorso(pagina, lingua)}` }),
  }));
  // Old addresses (/posta, /guida, /contact): the app leads them to the right language.
  const vecchi = PAGINE.filter((p) => p.vecchio).map((p) => ({ file: `${p.vecchio}.html`, html: index }));
  return [
    ...lingue,
    ...vecchi,
    // Unknown addresses: GitHub Pages serves 404.html, and the app shows the home page.
    { file: '404.html', html: index },
    // The root, which the app leads to the language of the person.
    { file: 'index.html', html: vesti(index, { lingua: 'en', pagina: 'home', url: `${SITE_URL}/` }) },
  ];
}

/** sitemap.xml: every address, with its twin in the other language. */
export function mappaDelSito() {
  const voci = indirizzi().map(({ lingua, pagina }) => {
    const gemelle = alternative(pagina).map((a) => `    <xhtml:link rel="alternate" hreflang="${a.lingua}" href="${a.url}"/>`);
    return ['  <url>', `    <loc>${SITE_URL}${percorso(pagina, lingua)}</loc>`, ...gemelle, '  </url>'].join('\n');
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${voci.join('\n')}\n</urlset>\n`;
}

export const ROBOTS = `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;

// Only when run as a script (the tests import `copie`).
if (process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, '/').split('/').pop())) {
  const index = readFileSync('dist/index.html', 'utf8');
  for (const { file, html } of copie(index)) {
    mkdirSync(dirname(`dist/${file}`), { recursive: true });
    writeFileSync(`dist/${file}`, html);
  }
  writeFileSync('dist/sitemap.xml', mappaDelSito());
  writeFileSync('dist/robots.txt', ROBOTS);
  // Read by the pages already open, to know whether a newer version is out.
  writeFileSync('dist/versione.json', `${JSON.stringify({ versione: VERSIONE })}\n`);
}
