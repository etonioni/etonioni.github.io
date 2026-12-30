// Text of the game guide page (/en/guide). Same structure as it/guida.js.
// Silent on what the player cannot see at first, because the game reveals that itself
// (spec/SPEC-github-game1.md, sections 2 and 4.5), except in the section marked
// `anticipazione`: the page keeps it closed until the reader opens it.

export default {
  titolo: 'Guide to \u201cWhat\u2019s at Stake\u201d',
  indice: 'Contents',
  avviso:
    'The game is complete, but its rules are still being tuned: the numbers may change. This page describes it.',
  sezioni: [
    {
      id: 'idea',
      titolo: 'What it is about',
      paragrafi: [
        'What\u2019s at Stake is a game inspired by Pierre Bourdieu\u2019s Distinction. You lead a family for three generations inside a simulated society of 300 families.',
        'Each turn you divide time and money between work, culture, relationships and children, and choose a way of life. Nothing is worth anything in absolute terms: a qualification is worth something while it is rare, a taste sets you apart until many people adopt it. What counts is where you stand compared with the others, not how much you have.',
        'There are no winners or losers. At the end the game tells you where your family ended up, what could have been expected from that origin, and what you did not see along the way.',
      ],
    },
    {
      id: 'partita',
      titolo: 'How a game works',
      paragrafi: ['A game lasts 30 turns, each of about two years, and takes 45 to 60 minutes.'],
      elenco: [
        'New game: you choose the origin of the family and a stake to pursue. Both are needed: if one is missing, the game tells you. Once the origin is chosen, next to each stake you read where you start and what you have to reach. If you like, you can also give the society code.',
        'Turn: you assign time points to actions, you may change a habit or the field you work in, answer an event if there is one, and end the turn. Until then you can undo. If you have not spent a single time point, the game asks you to confirm.',
        'Resolution: all the families of the society update, and a summary tells you what changed and why.',
        'Handover: at turns 10, 20 and 30 the lead passes to the heir.',
        'Final balance: after turn 30 the game assesses what the family leaves behind.',
      ],
      dopo: [
        'The Family panel always shows the origin, the stake with its starting, present and target values, and the society code. You find them again when you leave the game and resume it.',
        'There is no game over. Money can fall to zero and the family goes on, with less time and fewer choices.',
      ],
    },
    {
      id: 'societa',
      titolo: 'The society and its code',
      paragrafi: [
        'Societies are not ready-made: the game builds one from a code. The same code always gives the same society. If you leave the field empty, the game draws a code of 6 characters, out of about two billion possible ones. You can also make up your own, up to 12 characters.',
      ],
      elenco: [
        'What changes from one code to another: the capitals, tastes and field of the other families, and how much money and culture each practice requires.',
        'What stays the same: the rules, the 300 families, how many belong to each origin, and the capitals yours starts with.',
      ],
      dopo: [
        'The code lets you play the same society again from another origin, or challenge someone under the same conditions.',
        'During the game the \u201cSociety figures\u201d button, in the Family panel, shows the families by origin with their average capitals at the start and now, how capitals are distributed, and how many families work in each field.',
      ],
    },
    {
      id: 'capitali',
      titolo: 'What you own',
      paragrafi: ['The family has three resources, each from 0 to 100, plus a qualification:'],
      elenco: [
        'Economic capital: money and wealth. The more you have, the more free time you have.',
        'Cultural capital: the knowledge and manners absorbed in the family. It builds up by cultivating yourself, and it cannot be handed to others.',
        'Social capital: the network of relationships you can count on.',
        'Qualification: from none to a selective degree. It is worth in proportion to how rare it is: if many people obtain it, it loses value.',
      ],
      dopo: [
        'Time is the resource you spend each turn. Those further from necessity have more of it.',
        'The value of the three capitals and of the qualification gives the family\u2019s rank in society: your position compared with the other 299.',
      ],
    },
    {
      id: 'azioni',
      titolo: 'What you can do',
      paragrafi: [
        'Four basic actions cost one time point each and can be repeated. Repeating them in the same turn always gives less.',
      ],
      elenco: [
        'Work more: raises economic capital.',
        'Cultivate yourself: raises cultural capital, faster when the family is already used to culture.',
        'Cultivate relationships: raises social capital, at a small economic cost.',
        'Look after the children: prepares the investment that will count at the handover, at a small economic cost.',
      ],
      dopo: [
        'Other actions take more time and have limits: changing a habit in your way of life (once per turn), changing field (once every five turns), and socioanalysis.',
        'With socioanalysis the family stops to ask itself why it lives and chooses in a certain way, in an area of your choice. It costs 2 time points, can be done once per turn and does not raise capitals: it gives one point of lucidity, up to 3. The first shows how widespread each practice is and how much it sets apart, the second the value of qualifications, the third the point of the family\u2019s habit on the map. In the first turns, when time is short, it weighs more. After the first game completed on a device, this information is visible from the start.',
        'The name comes from Bourdieu: it is sociology applied to oneself, to understand what shaped us and gain a little freedom.',
        'From time to time, about one turn in three, an event arrives: a situation with two or three responses. You cannot tell in advance what each will produce, and an event does not come back within the same generation.',
        'You can also convert capitals: spend money on private schools or trips, put relationships to work, get a recommendation, offer consultancy. Each conversion costs time and loses something along the way, and sometimes the result arrives only after a few turns.',
      ],
    },
    {
      id: 'campi',
      titolo: 'The four fields',
      paragrafi: [
        'The field is the environment in which the family works and is measured. Each gives different weight to the three capitals and to the qualification, and has its own rules on income:',
      ],
      elenco: [
        'Business: economic capital counts above all. Income has a wide range, from very low to very high.',
        'Education and institutions: the qualification and culture count. Income is steadier.',
        'Art and culture: cultural capital counts above all. Income is often modest.',
        'Trades and neighbourhood: the network of relationships counts above all. It has its own logic and its own stakes.',
      ],
      dopo: [
        'Income depends on the family\u2019s rank in the field, not on the absolute value of its capitals. If everyone advances together, nobody gains position.',
      ],
    },
    {
      id: 'stile',
      titolo: 'The way of life',
      paragrafi: [
        'In each of six areas (food, music, sport, home, holidays, culture) the family follows one practice: for example what you eat, what you listen to, where you go on holiday.',
        'Practices have a cost and a value. The value depends on how many families follow them: while they are rare they set you apart, and when they spread they stop doing so and new ones arrive. That is how fashions are born.',
        'Practices change for those who follow them, too. When they attract families of a different origin, the practice itself moves, and whoever followed it first may look for something else.',
      ],
    },
    {
      id: 'origini',
      titolo: 'The five origins',
      paragrafi: ['The starting family can be one of these, with different starting capitals and fields:'],
      elenco: ['Workers', 'Office workers', 'Shopkeepers', 'Teachers', 'Entrepreneurs'],
      dopo: [
        'No origin is better than another to play, and no strategy is the best for all of them. Different origins have different room to manoeuvre and different problems.',
      ],
    },
    {
      id: 'generazioni',
      titolo: 'Children and generations',
      paragrafi: [
        'What you invest in the children decides the qualification with which the heir starts. At the handover part of the economic and social capital is lost, culture is passed on in part, and the family\u2019s habit shifts towards the new situation.',
        'School opens up to more people over time, and qualifications lose value. A screen shows what was passed on, what was lost, and how much the qualification is worth today compared with the parent\u2019s.',
      ],
    },
    {
      id: 'fine',
      titolo: 'The end of the game',
      paragrafi: [
        'The result is not the position reached, which would favour those who start better. It is the gap between the final rank and what could be expected from that origin. To measure it the game plays the same family in 20 control games, in the same society and without you.',
        'Before you start you choose a stake, which gives no advantage: the balance tells you whether you reached it. What counts is the situation at the end, after the last handover.',
      ],
      elenco: [
        'Ascent: rise higher than could be expected. It takes a rank at least 10 points above the average of the control games. If the average is already close to the maximum, half of the distance between the average and the first place is enough.',
        'Consecration: be at the top of art and culture, or of education and institutions. It takes a rank in the field of at least 90%.',
        'Wealth: end up among the first 30 families out of 300 for economic capital.',
        'Roots: end up among the first 60 families out of 300 for social capital, without ever leaving the field you started in.',
      ],
      dopo: [
        'For Wealth and Roots the game also says how many points it takes at that moment. The threshold moves, because the other families move too.',
        'The balance also contains revelations about what was not visible during the game, the family\u2019s trajectory on the social map, the fashions that passed and the value of each generation\u2019s qualifications. At the end you can play the same society again, with the same code, starting from another origin, and compare the two games.',
      ],
    },
    {
      id: 'limiti',
      titolo: 'What it is and what it is not',
      paragrafi: [
        'The rules are game choices, not empirical data. The numbers do not describe a real society, and the families and trades are stylised in an imaginary contemporary Italy.',
        'Bourdieu\u2019s model has drawn criticism, and the game keeps it in mind. The one about legitimism (Grignon and Passeron): not all the practices of a class are mere imitations of those of the class above. The one about dissonant individual profiles (Lahire): a person may have very different tastes depending on the area. And the one about cultural omnivores (Peterson and Kern): those at the top may appreciate practices of every level.',
        'The game judges no family and no class. No field is \u201cpoor in culture\u201d: each has its own rules and its own stakes.',
        'Inside the game you will find a glossary of the terms and an About page with these limits.',
      ],
    },
    {
      id: 'anticipazioni',
      titolo: 'Spoilers about the ending',
      anticipazione: 'This part gives away what you discover at the end. If you have not finished a game yet, it is better to read it afterwards.',
      apri: 'Show the spoilers',
      paragrafi: [
        'At the end you discover that some possibilities were not ones you had ruled out: you had never seen them. Practices too far from the family\u2019s habits do not appear among the choices, and during the first game the game does not say so. The balance shows:',
      ],
      elenco: [
        'the practices that stayed hidden, for how long, and which families followed them meanwhile;',
        'the family\u2019s path on the social map, with its habits following behind;',
        'how the fashions spread and how much value they lost;',
        'how much each generation\u2019s qualification was worth when it was obtained, and how much it is worth at the end.',
      ],
      dopo: [
        'Socioanalysis is also for this: if there is a hidden practice in the chosen area, it reveals the one closest to the family\u2019s habits. From then on it stays visible for the whole game, but adopting it still takes money and time.',
        'The game gives no moral. One possible reading is this: what we call taste, merit or personal choice depends a great deal on the starting point. An initial advantage can look like talent, and a road never seen can look like a choice not to take it. If everyone advances together, the distances remain.',
        'Destiny is not already written, though: some families rise beyond expectations, and becoming aware of these mechanisms opens choices that could not be seen before. It is a reading inspired by Bourdieu, not a proof, and other sociologists have criticised parts of it.',
      ],
    },
  ],
};
