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
    sottotitolo: 'Capitale, gusto e classe, in gioco per tre generazioni.',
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
    sottotitolo: 'Capital, taste and class, played out over three generations.',
    saltaAlContenuto: 'Skip to main content',
    caricamento: 'Loading\u2026',
  },
};
