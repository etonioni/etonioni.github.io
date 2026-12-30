// What search engines and link previews read of each page, in both languages: the
// description, the tags and a short text that is in the HTML before the app loads.
// Read only by scripts/pages.js, so it adds nothing to what the browser downloads.
// The titles are in sito.js (`titoli`), because the app shows them too.

export const TAG = {
  it: ['sociologia', 'Bourdieu', 'Pierre Bourdieu', 'La distinzione', 'gioco di sociologia', 'capitale culturale', 'habitus'],
  en: ['sociology', 'Bourdieu', 'Pierre Bourdieu', 'Distinction', 'sociology game', 'cultural capital', 'habitus'],
};

export const RICERCA = {
  it: {
    home: {
      descrizione: 'tonio.work ospita La posta in gioco, un gioco gratuito di sociologia ispirato a Pierre Bourdieu: guidi una famiglia per tre generazioni.',
      testo: [
        'La posta in gioco è un gioco di sociologia ispirato a La distinzione di Pierre Bourdieu. Guidi una famiglia per tre generazioni in una società simulata: conta dove ti trovi rispetto agli altri, non quanto hai.',
        'Si gioca nel browser, è gratuito e disponibile in italiano e in inglese.',
      ],
    },
    gioco: {
      descrizione: 'Gioco gratuito di sociologia ispirato a Pierre Bourdieu: guida una famiglia per tre generazioni tra denaro, cultura, relazioni e gusti. Si gioca nel browser.',
      testo: [
        'La posta in gioco è un gioco di sociologia ispirato a La distinzione di Pierre Bourdieu. Guidi una famiglia per tre generazioni in una società simulata di 300 famiglie.',
        'A ogni turno distribuisci il tempo tra lavoro, cultura, relazioni e figli, e scegli uno stile di vita. Capitale economico, culturale e sociale contano in rapporto a quelli degli altri: un titolo di studio vale finché è raro, un gusto distingue finché non lo adottano in molti.',
        'Si gioca nel browser, è gratuito e una partita dura 45-60 minuti.',
      ],
    },
    guida: {
      descrizione: 'Come si gioca a La posta in gioco, il gioco di sociologia ispirato a Bourdieu: capitali, campi, stili di vita, origini, traguardi e limiti del modello.',
    },
    contatti: {
      descrizione: 'Domande o commenti su La posta in gioco, il gioco di sociologia ispirato a Bourdieu? Scrivi una email.',
      testo: ['Domande o commenti su La posta in gioco, il gioco di sociologia ispirato a Bourdieu? In questa pagina trovi l’indirizzo email.'],
    },
  },
  en: {
    home: {
      descrizione: 'tonio.work is home to What’s at Stake, a free sociology game inspired by Pierre Bourdieu: lead a family through three generations.',
      testo: [
        'What’s at Stake is a sociology game inspired by Pierre Bourdieu’s Distinction. You lead a family through three generations in a simulated society: what counts is where you stand compared with the others, not how much you have.',
        'It runs in the browser, it is free, and it is available in English and Italian.',
      ],
    },
    gioco: {
      descrizione: 'A free sociology game inspired by Pierre Bourdieu: lead a family through three generations of money, culture, relationships and taste. Play in the browser.',
      testo: [
        'What’s at Stake is a sociology game inspired by Pierre Bourdieu’s Distinction. You lead a family through three generations in a simulated society of 300 families.',
        'Each turn you divide your time between work, culture, relationships and children, and choose a way of life. Economic, cultural and social capital count in relation to those of the others: a qualification is worth something while it is rare, a taste sets you apart until many people adopt it.',
        'It runs in the browser, it is free, and a game takes 45 to 60 minutes.',
      ],
    },
    guida: {
      descrizione: 'How to play What’s at Stake, the sociology game inspired by Bourdieu: capitals, fields, ways of life, origins, goals and the limits of the model.',
    },
    contatti: {
      descrizione: 'Questions or feedback about What’s at Stake, the sociology game inspired by Bourdieu? Write an email.',
      testo: ['Questions or feedback about What’s at Stake, the sociology game inspired by Bourdieu? This page has the email address.'],
    },
  },
};
