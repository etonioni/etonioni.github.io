# tonio.work

Personal site (Vite, React 19, Carbon, IBM Plex Mono, SCSS) published on GitHub Pages
by `.github/workflows/deploy.yml`. Site copy is in English.

## Commands

- `npm run dev`: development server
- `npm test -- --run`: tests (Vitest), also run by the deploy workflow
- `npm run bilanciamento`: reproduces the balance tables of the game spec (`-- --rapido` for a quick run)
- `npm run build`: build, then `scripts/pages.js` writes one HTML copy per page
- Install with `IBM_TELEMETRY_DISABLED=true`: Carbon packages ship an IBM telemetry script

## Adding a page

A page needs, in step: an entry in `PAGES` (`src/App.jsx`) and a file in the list in
`scripts/pages.js`. Without the HTML copy, direct links and reloads end in a 404 on
GitHub Pages. `scripts/pages.test.js` checks this.

## Game: "La posta in gioco" (`/posta`)

Spec: `spec/SPEC-github-game1.md` (Italian). Read it fully before working on the game, and
work one stage at a time (section 12): stop after each stage and report. If a rule is
ambiguous or two parts contradict each other, ask before choosing.

Code lives in `src/posta/`, loaded with `React.lazy`. Rules that always apply:

1. The game is in Italian; the rest of the site is English. All game text lives in
   `src/posta/testi/` and `src/posta/data/`, never in `engine/`.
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
   respect `prefers-reduced-motion`. No network requests after load.
8. `localStorage` keys start with `posta:`.
9. Carbon Charts: import styles from `@carbon/charts-react/styles.css` (not `dist/`).
   Verified with React 19 and Vite 8: renders 300 points, theme follows the site's tokens.
