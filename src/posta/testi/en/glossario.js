// Glossary and information screens (English). Same structure as it/glossario.js.

export default {
  glossario: {
    titolo: 'Glossary',
    intro: 'The terms the game uses, in plain words. They are there to help you find your way, not to study.',
    voci: [
      ['Economic capital', 'Money and wealth. The more you have, the more free time you have each turn.'],
      ['Cultural capital', 'Knowledge and manners absorbed in the family. It builds up by cultivating yourself, and it cannot be handed to others.'],
      ['Social capital', 'The network of relationships you can count on.'],
      ['Qualification', 'From none to a selective degree. It is worth in proportion to how rare it is: if many people obtain it, it loses value.'],
      ['Field', 'The environment in which the family works and is measured. Each field gives different weight to the capitals and to the qualification.'],
      ['Rank', 'The family\u2019s position compared with the others, from 0 to 100%. In the field it decides income, in society it decides the final balance.'],
      ['Volume', 'The overall measure of capitals and qualification, used on the vertical axis of the social map.'],
      ['Social map', 'One dot per family: horizontally how much the economy weighs against culture, vertically the overall volume.'],
      ['Practice', 'A way of living in one area (food, music, sport, home, holidays, culture). It has a cost and a value.'],
      ['Spread', 'The share of families that follow a practice.'],
      ['Distinctive value', 'How much a practice sets apart those who follow it. It falls as the practice spreads, down to zero beyond 25% of families.'],
      ['Habit (habitus)', 'The point from which the family looks at the world: the one it grew up in. When the position changes, the habit follows late.'],
      ['\u201cNatural\u201d, \u201cnot for us\u201d, \u201cbeneath us\u201d', 'How a practice looks to the family: within reach, too far above, or left behind.'],
      ['Lucidity', 'How much the family understands of its own situation. It unlocks information, not numerical advantages.'],
      ['Socioanalysis', 'A moment of reflection on one area: it raises lucidity and helps you look at your own tastes with fresh eyes.'],
      ['Conversion', 'Exchanging one capital for another. Something is always lost, and sometimes you have to wait a few turns.'],
      ['Avant-garde', 'The new practice that appears in each area later in the game.'],
      ['Stake', 'What you choose to pursue at the start. It gives no advantage: the balance tells you whether you reached it.'],
      ['Control games', 'Twenty games of the same family in the same society, played without you. They estimate where you could have ended up.'],
      ['Trajectory gap', 'The difference between the final rank and the average of the control games. It is the main measure of the balance.'],
    ],
  },
  informazioni: {
    titolo: 'About',
    intro: 'What this game is, and what it is not.',
    sezioni: [
      {
        titolo: 'What it is',
        testo: [
          'A game inspired by Pierre Bourdieu\u2019s Distinction. It is not a study and does not replace one: it takes a few ideas and turns them into rules to try out.',
          'The families, trades and practices are stylised, in an imaginary contemporary Italy.',
        ],
      },
      {
        titolo: 'The rules are not data',
        testo: [
          'The coefficients are game choices, not empirical measurements. The numbers do not describe a real society and should not be read as predictions.',
        ],
      },
      {
        titolo: 'Three criticisms of the model',
        testo: [
          'Legitimism (Grignon and Passeron): not all the practices of a class are mere imitations of those of the class above.',
          'Dissonant individual profiles (Lahire): a person may have very different tastes depending on the area.',
          'Cultural omnivores (Peterson and Kern): those at the top may appreciate practices of every level.',
          'The game keeps them in mind, but its model remains a simplification.',
        ],
      },
      {
        titolo: 'What it does not do',
        testo: [
          'It judges no family and no class. No taste is better than another: distances count, not merits.',
        ],
      },
      {
        titolo: 'Your data',
        testo: [
          'The game is kept only in your browser (keys starting with \u201cposta:\u201d). After the page has loaded the game only checks whether a new version has been published, by reading a file of this site: it does not send your games and collects nothing.',
          'You can export the game to a file and import it elsewhere.',
        ],
      },
    ],
    indietro: 'Back',
  },
};
