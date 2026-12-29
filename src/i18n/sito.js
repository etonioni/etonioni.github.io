// Copy of the site outside the game (menu, contact, footer), in both languages.
// The game has its own texts in src/posta/testi/.

export const SITO = {
  it: {
    nome: 'tonio.work',
    pagine: { gioco: 'Gioco', guida: 'Guida', contatti: 'Contatti' },
    menu: { apri: 'Apri il menu', chiudi: 'Chiudi il menu', pagine: 'Pagine', laterale: 'Pagine (menu)' },
    cambiaLingua: { etichetta: 'English', sigla: 'EN', lingua: 'en', descrizione: 'EN: switch to English' },
    contatti: {
      titolo: 'Contatti',
      messaggio: 'Domande o commenti? Scrivimi una email.',
    },
    fotoAlt: 'Folla vista dall\u2019alto, in bianco e nero: si vedono solo le teste.',
    fotoCredito: 'Foto:',
    sottotitolo: 'Un gioco su ci\u00f2 che il denaro non pu\u00f2 comprare: dove ti trovi rispetto agli altri.',
    saltaAlContenuto: 'Vai al contenuto principale',
    caricamento: 'Caricamento\u2026',
  },
  en: {
    nome: 'tonio.work',
    pagine: { gioco: 'Game', guida: 'Guide', contatti: 'Contact' },
    menu: { apri: 'Open menu', chiudi: 'Close menu', pagine: 'Pages', laterale: 'Pages (menu)' },
    cambiaLingua: { etichetta: 'Italiano', sigla: 'IT', lingua: 'it', descrizione: 'IT: passa all\u2019italiano' },
    contatti: {
      titolo: 'Contact',
      messaggio: 'Questions or feedback? Write me an email.',
    },
    fotoAlt: 'A crowd seen from above, in black and white: only the heads show.',
    fotoCredito: 'Photo:',
    sottotitolo: 'A game about what money can\u2019t buy: where you stand compared with the others.',
    saltaAlContenuto: 'Skip to main content',
    caricamento: 'Loading\u2026',
  },
};
