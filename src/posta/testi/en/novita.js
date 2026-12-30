// What changed in each version, newest first. Nothing that gives away the ending.
export default {
  versione: (v) => `Version ${v}`,
  apri: 'What’s new',
  titolo: 'What’s new',
  avviso: (v) => `A new version of the game is available (${v}).`,
  avvisoDettaglio: 'Your game is saved: you will only have to redo the choices of this turn.',
  ricarica: 'Reload',
  dopo: 'Later',
  versioni: [
    {
      versione: '1.4',
      voci: [
        '“Ascent” has a new goal, within reach of every origin: to end up at least as high as the third best of the 20 control games.',
        'At the bottom of the page you find the version number and this list. A notice tells you when there is a newer version.',
        'Page titles and descriptions help people find the game with search engines.',
      ],
    },
    {
      versione: '1.3',
      voci: [
        'The “Society figures” button, in the Family panel, shows what the society you play in is made of.',
        'The guide explains the society code, socioanalysis and the goal of each stake.',
      ],
    },
    {
      versione: '1.2',
      voci: [
        'Origin and stake have to be chosen explicitly and stay visible during the game.',
        'Each stake shows its starting, present and target values.',
        'A double click no longer ends two turns, and the game asks you to confirm if you have not spent any time.',
      ],
    },
    {
      versione: '1.1',
      voci: [
        'The final balance no longer stops with the “Consecration” stake.',
        'Fixed the chronicle, the turn and generation numbers and some English texts.',
        'The control games meet events too, so the comparison is fairer.',
      ],
    },
    { versione: '1.0', voci: ['First complete version of the game.'] },
  ],
};
