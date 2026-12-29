// Every address of the site needs an HTML copy in dist/ (see scripts/pages.js),
// otherwise a direct link or a reload on GitHub Pages ends in a 404. The list of
// addresses is the one the app uses, so here we check the copies themselves.
import { describe, expect, test } from 'vitest';
import { LINGUE, PAGINE, analizza, indirizzi, normalizza, percorso } from '../src/i18n/pagine.js';
import { SITO } from '../src/i18n/sito.js';
import { copie } from './pages.js';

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
    expect(c).toContain('<title>Game \u00b7 tonio.work</title>');
    expect(c).toContain('<link rel="canonical" href="https://tonio.work/en/game" />');
    expect(c).toContain('hreflang="it" href="https://tonio.work/it/gioco"');
    expect(c).toContain('<meta property="og:url" content="https://tonio.work/en/game" />');
    expect(per('it/guida.html').html).toContain('<title>Guida \u00b7 tonio.work</title>');
    expect(per('it/index.html').html).toContain('<title>tonio.work</title>');
  });

  test('old addresses and 404 are kept', () => {
    for (const nome of ['posta.html', 'guida.html', 'contact.html', '404.html']) expect(per(nome), nome).toBeTruthy();
  });
});
