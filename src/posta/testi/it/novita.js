// What changed in each version, newest first. Nothing that gives away the ending.
export default {
  versione: (v) => `Versione ${v}`,
  apri: 'Novità',
  titolo: 'Novità',
  avviso: (v) => `È disponibile una nuova versione del gioco (${v}).`,
  avvisoDettaglio: 'La partita è salvata: dovrai rifare solo le scelte di questo turno.',
  ricarica: 'Ricarica',
  dopo: 'Più tardi',
  versioni: [
    {
      versione: '1.4',
      voci: [
        '«Ascesa» ha un nuovo traguardo, raggiungibile da tutte le origini: arrivare almeno in alto quanto la terza migliore delle 20 partite di controllo.',
        'In fondo alla pagina trovi il numero di versione e questo elenco. Un avviso ti dice quando c’è una versione più recente.',
        'Titoli e descrizioni delle pagine aiutano a trovare il gioco con i motori di ricerca.',
      ],
    },
    {
      versione: '1.3',
      voci: [
        'Il pulsante «Dati della società», nel pannello Famiglia, mostra com’è fatta la società in cui giochi.',
        'La guida spiega il codice della società, la socioanalisi e i traguardi di ogni posta.',
      ],
    },
    {
      versione: '1.2',
      voci: [
        'Origine e posta vanno scelte esplicitamente e restano visibili durante la partita.',
        'Ogni posta mostra il valore di partenza, quello attuale e quello da raggiungere.',
        'Il doppio clic non conclude più due turni, e il gioco chiede conferma se non hai speso tempo.',
      ],
    },
    {
      versione: '1.1',
      voci: [
        'Il bilancio finale non si blocca più con la posta «Consacrazione».',
        'Corretti la cronaca, i numeri di turno e generazione e alcuni testi in inglese.',
        'Anche le partite di controllo incontrano eventi, così il confronto è più equo.',
      ],
    },
    { versione: '1.0', voci: ['Prima versione completa del gioco.'] },
  ],
};
