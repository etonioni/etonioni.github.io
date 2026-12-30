# tonio.work

Personal site (Vite, React 19, Carbon, IBM Plex Mono, SCSS) published on GitHub Pages
by `.github/workflows/deploy.yml`. The site is bilingual (Italian and English), see "Languages".

## Commands

- `npm run dev`: development server
- `npm test -- --run`: tests (Vitest), also run by the deploy workflow
- `npm run bilanciamento`: reproduces the balance tables of the game spec (`-- --rapido` for a quick run)
- `npm run build`: build, then `scripts/pages.js` writes one HTML copy per page
- Install with `IBM_TELEMETRY_DISABLED=true`: Carbon packages ship an IBM telemetry script

## Languages

Every page has an address per language: `/it/gioco`, `/en/game`, `/it/guida`, `/en/guide`,
`/it/contatti`, `/en/contact`, `/it`, `/en`. The list of pages and their slugs is
`src/i18n/pagine.js`; the app and `scripts/pages.js` both read it. The old addresses
(`/`, `/posta`, `/guida`, `/contact`) lead to the same page in the language of the person
(saved choice in `localStorage` key `lingua`, else the browser's, else English).
Site texts: `src/i18n/sito.js`. Game texts: see rule 1 below. A text added in one
language needs its twin in the other: `src/posta/testi/testi.test.js` compares the keys.

## Adding a page

A page needs, in step: an entry in `PAGINE` (`src/i18n/pagine.js`, with a slug per language),
its component in `COMPONENTI` and its name in `SITO` (`src/App.jsx`, `src/i18n/sito.js`).
It also needs a title (`titoli` in `src/i18n/sito.js`) and, for search engines, a
description and a short text in `src/i18n/ricerca.js`.
`scripts/pages.js` writes one HTML copy per address, sitemap.xml and robots.txt from the same list; without it, direct
links and reloads end in a 404 on GitHub Pages. `scripts/pages.test.js` checks this.

## Game: "La posta in gioco" / "What's at Stake" (`/it/gioco`, `/en/game`)

Spec: `spec/SPEC-github-game1.md` (Italian). Read it fully before working on the game, and
work one stage at a time (section 12): stop after each stage and report. If a rule is
ambiguous or two parts contradict each other, ask before choosing.

Code lives in `src/posta/`, loaded with `React.lazy`. Rules that always apply:

1. The game is bilingual. All game text lives in `src/posta/testi/<lingua>/` (`index.js`,
   `frasi.js`, `eventi.js`, `guida.js`), never in `engine/` or `data/`, which hold rules and
   language-neutral identifiers only. Components read text through `tx` from
   `src/posta/testi/index.js`, never from a language file. The player view carries a
   `voce` (identifier) for each practice, never a text and never the number of the type.
2. `engine/` is pure: no React, no DOM, no `Math.random`, no `Date`. Same seed and same
   choices give the same result. State is JSON-serializable. Each family has its own
   random stream derived from seed, turn and id.
3. The engine decides what is visible: the UI reads only `vistaGiocatore(state)`. Hidden
   practices must never leak, not even their name or number (spec 4.5). Never signal that
   hidden practices exist during the first game: no locks, empty slots or counters.
4. Coefficients are game choices, not empirical data: all in `engine/config.js`; after
   changing one, run `npm run bilanciamento` and note why.
5. No judgement on any social class in the texts. No quotes attributed to Bourdieu
   beyond those in the spec.
6. Game styles stay in `src/posta/posta.scss`, classes start with `posta-`. The game
   does not touch global styles and the other pages do not import from the game.
7. Charts always come with a text alternative. Full keyboard use, WCAG AA, 360 px wide,
   respect `prefers-reduced-motion`. No network requests after load, except
   `/versione.json` (below).
8. `localStorage` keys start with `posta:`. At every publication raise `VERSIONE` in
   `src/posta/versione.js` and add what changed to `testi/<lingua>/novita.js` (no dates):
   an open page compares it with `/versione.json` and offers to reload.
9. Carbon Charts: import styles from `@carbon/charts-react/styles.css` (not `dist/`).
   Verified with React 19 and Vite 8: renders 300 points, theme follows the site's tokens.
