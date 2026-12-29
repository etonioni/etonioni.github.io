// Every page of the app needs an HTML copy in dist/ (see scripts/pages.js),
// otherwise a direct link or a reload on GitHub Pages ends in a 404.
import { readFileSync } from 'node:fs';
import { describe, expect, test } from 'vitest';

const app = readFileSync('src/App.jsx', 'utf8');
const pagesScript = readFileSync('scripts/pages.js', 'utf8');

const appPaths = [...app.matchAll(/path: '(\/[a-z-]+)'/g)].map((m) => m[1]);
const files = [...pagesScript.matchAll(/file: '([a-z-]+\.html)'/g)].map((m) => m[1]);

describe('pages', () => {
  test('PAGES in App.jsx is not empty', () => {
    expect(appPaths.length).toBeGreaterThan(0);
  });

  test.each(appPaths)('%s has an HTML copy in scripts/pages.js', (path) => {
    expect(files).toContain(`${path.slice(1)}.html`);
  });
});
