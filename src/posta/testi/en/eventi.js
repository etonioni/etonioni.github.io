// Texts of the events (spec 5), in English. The rules (conditions, requirements,
// effects) are in data/eventi.js, the same for every language; the responses are
// in the same order as there. A response with a requirement also has `esitoAltrimenti`.

export default {
  'cena-dirigenti': {
    titolo: 'An important dinner',
    testo: 'You are invited to the home of people who matter. At the table they talk about an exhibition you have not seen.',
    risposte: [
      { testo: 'You listen and ask questions', esito: 'People appreciate someone who listens. You go home with a few more contacts.' },
      {
        testo: 'You improvise an opinion',
        esito: 'Your words sound natural, and someone looks you up for a second meeting.',
        esitoAltrimenti: 'Someone corrects you politely. The evening ends before dessert.',
      },
      { testo: 'You stay at home', esito: 'A quiet evening, and a few hours of work caught up.' },
    ],
  },
  'consiglio-insegnante': {
    titolo: 'The teacher\u2019s advice',
    testo: 'At the end of the year the children\u2019s teacher takes you aside: \u201cPerhaps a more practical school would suit them better\u201d.',
    risposte: [
      { testo: 'You follow the advice', esito: 'The practical school costs less and the children will earn sooner, but some doors close.' },
      {
        testo: 'You insist on the long route',
        esito: 'You speak with confidence and the school listens. The long route takes effort, but it opens.',
        esitoAltrimenti: 'You struggle to explain your reasons. The long route opens all the same, but costs more than planned.',
      },
      {
        testo: 'You ask an acquaintance for a second opinion',
        esito: 'An acquaintance explains how the choice really works. You decide with more information.',
        esitoAltrimenti: 'You do not know whom to ask, and the decision hangs for weeks.',
      },
    ],
  },
  'eredita-zia': {
    titolo: 'The aunt\u2019s inheritance',
    testo: 'A distant aunt leaves you a small sum. You can spend it, put it aside or turn it into something else.',
    risposte: [
      { testo: 'You spend it on feeling well and on gifts', esito: 'For a few weeks the house is full of people.' },
      { testo: 'You put it aside', esito: 'The bank account is more solid, and nobody knows about your good fortune.' },
      { testo: 'You pay for courses and a trip you had been putting off for years', esito: 'You come back seeing things differently, with the feeling of having learned something.' },
    ],
  },
  'collega-raccomandato': {
    titolo: 'The recommended colleague',
    testo: 'Someone with fewer qualifications than you gets the job you wanted. People say they knew the right people.',
    risposte: [
      {
        testo: 'You make your qualification count',
        esito: 'You set out your case precisely and are promised the next assignment.',
        esitoAltrimenti: 'Your speech sounds bitter, and the atmosphere cools.',
      },
      { testo: 'You look for an agreement with the colleague', esito: 'You become allies: you will lend each other a hand when needed.' },
      { testo: 'You let it go', esito: 'The resentment passes, but the feeling of having been left behind stays.' },
    ],
  },
  'quartiere-cambia': {
    titolo: 'The changing neighbourhood',
    testo: 'The bar downstairs, where nobody from outside ever came, has become a place people talk about. New people are arriving.',
    risposte: [
      { testo: 'You take advantage and open up to the newcomers', esito: 'You make a few small deals with the new arrivals, but old friends see you less.' },
      { testo: 'You stay loyal to your places', esito: 'The neighbours of always appreciate your constancy.' },
      { testo: 'You move to a quieter area', esito: 'The new neighbourhood costs a little and introduces you to different people.' },
    ],
  },
  colletta: {
    titolo: 'The collection',
    testo: 'An acquaintance has run into trouble and the neighbours organise a collection. Everyone knows who gives and how much.',
    risposte: [
      { testo: 'You give your share', esito: 'The gesture is remembered, and one day it will be your turn to receive.' },
      { testo: 'You give less and promise to help another way', esito: 'You turn up to help with the removals: that is fine too.' },
      { testo: 'You opt out', esito: 'Nobody says anything, but someone takes note.' },
    ],
  },
  'stage-non-pagato': {
    titolo: 'The unpaid internship',
    testo: 'An interesting opportunity opens up in a place that matters, but for the first months they pay nothing.',
    risposte: [
      {
        testo: 'You accept the internship',
        esito: 'You can afford to wait: you learn a great deal and meet the right people.',
        esitoAltrimenti: 'You last a few months, but the accounts do not add up: you have to borrow to reach the end of the month.',
      },
      { testo: 'You look for a paid job', esito: 'Money comes in at once. The opportunity goes to someone else.' },
      {
        testo: 'You ask your family to help you get by',
        esito: 'Someone helps you without making a fuss. You learn, and you will return the favour.',
        esitoAltrimenti: 'Nobody can help you, and dropping the request is awkward.',
      },
    ],
  },
  'festa-laurea': {
    titolo: 'The graduation party',
    testo: 'The qualification has arrived. Everyone celebrates you, but on the job market it is worth less than it seemed to promise.',
    risposte: [
      { testo: 'You celebrate in style', esito: 'An evening to remember, and a bill to pay.' },
      { testo: 'You celebrate with the family and look for work at once', esito: 'The job is not the one you dreamed of, but it is a start.' },
      { testo: 'You enrol in another course', esito: 'You add a qualification. Meanwhile the instalments go on.' },
    ],
  },
  'riunione-scuola': {
    titolo: 'The school meeting',
    testo: 'The children\u2019s school calls the parents together. They talk about methods, projects and things nobody had mentioned to you.',
    risposte: [
      {
        testo: 'You take part and ask questions',
        esito: 'Your questions are heard, and the parents around you see you as one of them.',
        esitoAltrimenti: 'You ask a question that seems out of place. You listen to the rest in silence.',
      },
      { testo: 'You listen without speaking', esito: 'You take notes and talk about it at home.' },
      { testo: 'You skip the meeting to work', esito: 'An extra shift pays off, but on the way out you do not know what was discussed.' },
    ],
  },
  inaugurazione: {
    titolo: 'The opening',
    testo: 'A friend invites you to the opening of an exhibition. It is not your usual setting.',
    risposte: [
      { testo: 'You go and look around', esito: 'You meet a few people and see things you had never seen.' },
      {
        testo: 'You go with someone who knows about these things',
        esito: 'You follow the conversation easily and learn a lot.',
        esitoAltrimenti: 'The company is pleasant, but half of what is said escapes you.',
      },
      { testo: 'You decline: you are busy', esito: 'One more evening of work.' },
    ],
  },
  straordinari: {
    titolo: 'The overtime',
    testo: 'Your manager offers extra hours for a few months, well paid. They will take time away from other things.',
    risposte: [
      { testo: 'You accept all of it', esito: 'The bank account rises, and your friends see little of you.' },
      { testo: 'You accept only half the hours', esito: 'A compromise: a little more money without disappearing.' },
      { testo: 'You refuse to be with your family', esito: 'There is more serenity at home, and the account stays as it was.' },
    ],
  },
  'prestito-amico': {
    titolo: 'The loan',
    testo: 'A friend asks you for a loan. You do not know when it can be repaid.',
    risposte: [
      { testo: 'You lend the sum', esito: 'The friend\u2019s gratitude is plain, and word gets around.' },
      { testo: 'You offer help another way', esito: 'You help the friend look for a job. That is fine too.' },
      { testo: 'You decline politely', esito: 'The friend understands, but the friendship becomes more formal.' },
    ],
  },
  'corso-serale': {
    titolo: 'The evening course',
    testo: 'An evening course opens near home: it would teach you something you need, but it takes your evenings.',
    risposte: [
      { testo: 'You enrol', esito: 'The evenings are heavy, but you learn.' },
      {
        testo: 'You ask an acquaintance who took it for the materials',
        esito: 'You study at home with their notes and repay them with a dinner.',
        esitoAltrimenti: 'You do not know anyone who took it, and the materials are incomprehensible.',
      },
      { testo: 'You put it off until next year', esito: 'A prudent choice: the chance will come back, perhaps.' },
    ],
  },
  'compito-nuovo': {
    titolo: 'A new assignment',
    testo: 'You are offered the chance to coordinate a small group. More responsibility, more visibility, some risk.',
    risposte: [
      {
        testo: 'You accept',
        esito: 'You move comfortably in the role, and trust around you grows.',
        esitoAltrimenti: 'The role weighs on you. The group notices and takes it away after a few months.',
      },
      { testo: 'You accept, but share the role', esito: 'The load is lighter and the result more modest.' },
      { testo: 'You decline', esito: 'No consequences, apart from an offer that will not come back.' },
    ],
  },
  'vecchia-amicizia': {
    titolo: 'An old friendship',
    testo: 'By chance you meet someone you knew years ago. Now they live in a different setting and invite you to visit.',
    risposte: [
      { testo: 'You go and visit', esito: 'They welcome you warmly. You meet new people and see a different way of living.' },
      { testo: 'You exchange a few messages', esito: 'It stays friendly, without commitment.' },
      { testo: 'You let it drop', esito: 'Each goes back to their own life.' },
    ],
  },
  'regalo-libri': {
    titolo: 'A box of books',
    testo: 'An acquaintance who is moving gives you a box of books: novels, essays, a few illustrated volumes.',
    risposte: [
      { testo: 'You read them at leisure', esito: 'Something stays with you, even if you do not like everything.' },
      { testo: 'You share them with the neighbours', esito: 'A small landing library is born.' },
      { testo: 'You sell a few', esito: 'You make a little money, and have less left to read.' },
    ],
  },
};
