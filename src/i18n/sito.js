// Copy of the site outside the game (menu, contact, footer), in both languages.
// The game has its own texts in src/posta/testi/.

export const SITO = {
  it: {
    nome: 'tonio.work',
    pagine: { gioco: 'Gioco', guida: 'Guida', contatti: 'Contatti' },
    menu: { apri: 'Apri il menu', chiudi: 'Chiudi il menu', pagine: 'Pagine' },
    cambiaLingua: { etichetta: 'English', sigla: 'EN', lingua: 'en', descrizione: 'Switch to English' },
    contatti: {
      titolo: 'Contatti',
      messaggio: 'Domande o commenti? Scrivimi una email.',
    },
    saltaAlContenuto: 'Vai al contenuto principale',
    caricamento: 'Caricamento\u2026',
  },
  en: {
    nome: 'tonio.work',
    pagine: { gioco: 'Game', guida: 'Guide', contatti: 'Contact' },
    menu: { apri: 'Open menu', chiudi: 'Close menu', pagine: 'Pages' },
    cambiaLingua: { etichetta: 'Italiano', sigla: 'IT', lingua: 'it', descrizione: 'Passa all\u2019italiano' },
    contatti: {
      titolo: 'Contact',
      messaggio: 'Questions or feedback? Write me an email.',
    },
    saltaAlContenuto: 'Skip to main content',
    caricamento: 'Loading\u2026',
  },
};
