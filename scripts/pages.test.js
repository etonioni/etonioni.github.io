// Every address of the site needs an HTML copy in dist/ (see scripts/pages.js),
// otherwise a direct link or a reload on GitHub Pages ends in a 404. The list of
// addresses is the one the app uses, so here we check the copies themselves.
import { describe, expect, test } from 'vitest';
import { LINGUE, PAGINE, analizza, indirizzi, normalizza, percorso } from '../src/i18n/pagine.js';
import { SITO } from '../src/i18n/sito.js';
import { RICERCA } from '../src/i18n/ricerca.js';
import { ROBOTS, copie, mappaDelSito } from './pages.js';

const INDEX = `<!doctype html>
<html lang="en">
  <head>
    <title>tonio.work</title>
    <link rel="canonical" href="https://tonio.work/" />
    <meta property="og:url" content="https://tonio.work/" />
    <meta property="og:title" content="tonio.work" />
  </head>
  <body><div id="root"></div></body>
</html>`;

describe('addresses', () => {
  test('every page has a different address in each language', () => {
    for (const p of PAGINE) {
      expect(new Set(LINGUE.map((l) => percorso(p.id, l))).size).toBe(p.id === 'home' ? 2 : LINGUE.length);
    }
    expect(percorso('gioco', 'it')).toBe('/it/gioco');
    expect(percorso('gioco', 'en')).toBe('/en/game');
    expect(percorso('home', 'en')).toBe('/en');
  });

  test('analizza understands the addresses it writes, with trailing slash and .html', () => {
    for (const l of LINGUE) {
      for (const p of PAGINE) {
        const base = percorso(p.id, l);
        for (const variante of [base, `${base}/`, `${base}.html`, base === `/${l}` ? `/${l}/index.html` : base]) {
          expect(analizza(variante), variante).toEqual({ lingua: l, pagina: p.id });
        }
      }
    }
  });

  test('old addresses and the root have no language but a page', () => {
    expect(analizza('/')).toEqual({ lingua: null, pagina: 'home' });
    expect(analizza('/posta')).toEqual({ lingua: null, pagina: 'gioco' });
    expect(analizza('/posta.html')).toEqual({ lingua: null, pagina: 'gioco' });
    expect(analizza('/guida')).toEqual({ lingua: null, pagina: 'guida' });
    expect(analizza('/contact')).toEqual({ lingua: null, pagina: 'contatti' });
    expect(analizza('/boh')).toEqual({ lingua: null, pagina: null });
    expect(analizza('/it/boh')).toEqual({ lingua: 'it', pagina: null });
    expect(analizza('/it/gioco/altro')).toEqual({ lingua: 'it', pagina: null });
  });

  test('normalizza', () => {
    expect(normalizza('/it/')).toBe('/it');
    expect(normalizza('/')).toBe('/');
    expect(normalizza('')).toBe('/');
    expect(normalizza('/en/game.html')).toBe('/en/game');
  });

  test('the menu has a name for every page in every language', () => {
    for (const l of LINGUE) {
      for (const p of PAGINE.filter((x) => x.id !== 'home')) expect(SITO[l].pagine[p.id], `${l} ${p.id}`).toBeTruthy();
    }
  });
});

describe('HTML copies', () => {
  const file = copie(INDEX);
  const per = (nome) => file.find((c) => c.file === nome);

  test.each(indirizzi())('$file exists, in its language', ({ file: nome, lingua }) => {
    const c = per(nome);
    expect(c, nome).toBeTruthy();
    expect(c.html).toContain(`<html lang="${lingua}">`);
  });

  test('titles, canonical and alternates are those of the page', () => {
    const c = per('en/game.html').html;
    expect(c).toContain('<title>What\u2019s at Stake: a sociology game inspired by Bourdieu</title>');
    expect(c).toContain('<link rel="canonical" href="https://tonio.work/en/game" />');
    expect(c).toContain('hreflang="it" href="https://tonio.work/it/gioco"');
    expect(c).toContain('<meta property="og:url" content="https://tonio.work/en/game" />');
    expect(per('it/guida.html').html).toContain('<title>Guida a La posta in gioco, il gioco ispirato a Bourdieu</title>');
    expect(per('it/index.html').html).toContain('hreflang="x-default" href="https://tonio.work/"');
    expect(per('index.html').html).toContain('<link rel="canonical" href="https://tonio.work/" />');
  });

  test('every page has its own title and description, short enough for search results, and a text', () => {
    const pagine = indirizzi().map(({ file: nome, lingua, pagina }) => ({ lingua, pagina, html: per(nome).html }));
    const titoli = pagine.map((p) => p.html.match(/<title>(.*?)<\/title>/)[1]);
    expect(new Set(titoli).size).toBe(pagine.length);
    for (const t of titoli) expect(t.length, t).toBeLessThanOrEqual(65);
    for (const { lingua, pagina, html } of pagine) {
      const { descrizione } = RICERCA[lingua][pagina];
      expect(descrizione.length, descrizione).toBeLessThanOrEqual(160);
      expect(html).toContain(`<meta name="description" content="${descrizione}" />`);
      expect(html).toMatch(lingua === 'it' ? /name="keywords" content="sociologia, Bourdieu/ : /name="keywords" content="sociology, Bourdieu/);
      expect(html.match(/<h1>/g)).toHaveLength(1);
      expect(html).toContain('<div id="root"><main');
    }
  });

  test('the text of the guide does not give away the ending', () => {
    expect(per('it/guida.html').html).toContain('<h2>I quattro campi</h2>');
    for (const nome of ['it/guida.html', 'en/guide.html']) expect(per(nome).html).not.toMatch(/nascost|hidden/i);
  });

  test('the sitemap lists every address, and robots.txt points to it', () => {
    const mappa = mappaDelSito();
    for (const { lingua, pagina } of indirizzi()) expect(mappa).toContain(`<loc>https://tonio.work${percorso(pagina, lingua)}</loc>`);
    expect(mappa.match(/<url>/g)).toHaveLength(indirizzi().length);
    expect(ROBOTS).toContain('Sitemap: https://tonio.work/sitemap.xml');
  });

  test('old addresses and 404 are kept', () => {
    for (const nome of ['posta.html', 'guida.html', 'contact.html', '404.html']) expect(per(nome), nome).toBeTruthy();
  });
});
