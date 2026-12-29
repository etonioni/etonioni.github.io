// Runs after `vite build`. GitHub Pages serves static files only: to make
// tonio.work/tools and tonio.work/contact open directly (bookmarks, a reload,
// a shared link), each page gets a copy of index.html, served by GitHub Pages
// without the .html extension. The app then shows the right page from the URL.
// Keep this list in step with PAGES in src/App.jsx.
import { readFileSync, writeFileSync } from 'node:fs';

const pages = [
  { file: 'tools.html', title: 'Tools' },
  // Old address of Tools: the app moves it to /tools (see src/router.js).
  { file: 'download.html', title: 'Tools' },
  { file: 'posta.html', title: 'Posta' },
  { file: 'contact.html', title: 'Contact' },
];

const index = readFileSync('dist/index.html', 'utf8');
const site = index.match(/<title>(.*?)<\/title>/)[1];

for (const { file, title } of pages) {
  writeFileSync(
    `dist/${file}`,
    index.replace(`<title>${site}</title>`, `<title>${title} · ${site}</title>`)
  );
}

// Unknown paths: GitHub Pages serves 404.html, and the app shows the home page.
writeFileSync('dist/404.html', index);
