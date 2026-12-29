// Events (spec 5): data, not code. Text is in Italian and lives here, as for the
// practices. Effects stay between -6 and +6 per capital. A response with a
// `requisito` that is not met produces `altrimenti` and tells `esitoAltrimenti`:
// the interface never shows the requirement beforehand.
//
// Fields usable in conditions and requirements: E, K, S, hE, hK, T, campo.
// Operators: '>=', '<=', '>', '<', '=='.
//
// Texts avoid any judgement on a social class: each response is a different way
// of facing the same tension.

/** @type {Array<{id:string, titolo:string, testo:string, condizioni?:object[],
 *   risposte: Array<{testo:string, esito:string, requisito?:object, effetti:object,
 *   altrimenti?:object, esitoAltrimenti?:string}>}>} */
export const EVENTI = [
  {
    id: 'cena-dirigenti',
    titolo: 'Una cena importante',
    testo: 'Ti invitano a casa di persone che contano. A tavola si parla di una mostra che non hai visto.',
    condizioni: [{ campo: 'S', op: '>=', valore: 25 }],
    risposte: [
      { testo: 'Ascolti e fai domande', esito: 'Gli altri apprezzano chi ascolta. Torni a casa con qualche contatto in più.', effetti: { S: 2 } },
      {
        testo: 'Improvvisi un parere',
        requisito: { campo: 'hK', op: '>=', valore: 50 },
        esito: 'Le tue parole suonano naturali, e qualcuno ti cerca per un secondo incontro.',
        effetti: { S: 5 },
        esitoAltrimenti: 'Qualcuno ti corregge con garbo. La serata finisce prima del dolce.',
        altrimenti: { S: -3 },
      },
      { testo: 'Resti a casa', esito: 'Una sera tranquilla, e qualche ora di lavoro recuperata.', effetti: { E: 1 } },
    ],
  },
  {
    id: 'consiglio-insegnante',
    titolo: 'Il consiglio dell\u2019insegnante',
    testo: 'A fine anno l\u2019insegnante dei ragazzi ti prende da parte: \u00abForse una scuola pi\u00f9 pratica sarebbe meglio per loro\u00bb.',
    condizioni: [{ campo: 'T', op: '<=', valore: 2 }],
    risposte: [
      { testo: 'Segui il consiglio', esito: 'La scuola pratica costa meno e i ragazzi guadagneranno presto, ma si chiude qualche porta.', effetti: { E: 3, K: -2 } },
      {
        testo: 'Insisti per il percorso lungo',
        requisito: { campo: 'hK', op: '>=', valore: 40 },
        esito: 'Parli con sicurezza e la scuola ti ascolta. Il percorso lungo costa fatica, ma si apre.',
        effetti: { K: 4, E: -3 },
        esitoAltrimenti: 'Fai fatica a spiegare le tue ragioni. Il percorso lungo si apre lo stesso, ma costa pi\u00f9 del previsto.',
        altrimenti: { K: 1, E: -4, S: -1 },
      },
      {
        testo: 'Chiedi un altro parere a un conoscente',
        requisito: { campo: 'S', op: '>=', valore: 30 },
        esito: 'Un conoscente ti spiega come funziona davvero la scelta. Decidi con pi\u00f9 informazioni.',
        effetti: { K: 2 },
        esitoAltrimenti: 'Non sai a chi chiedere, e la decisione resta appesa per settimane.',
        altrimenti: { S: -2 },
      },
    ],
  },
  {
    id: 'eredita-zia',
    titolo: 'L\u2019eredit\u00e0 della zia',
    testo: 'Una zia lontana ti lascia una piccola somma. Puoi spenderla, metterla da parte o trasformarla in altro.',
    risposte: [
      { testo: 'La spendi per stare bene e fare regali', esito: 'Per qualche settimana la casa \u00e8 piena di gente.', effetti: { E: 2, S: 3 } },
      { testo: 'La metti da parte', esito: 'Il conto in banca \u00e8 pi\u00f9 solido, e nessuno sa nulla della tua fortuna.', effetti: { E: 5, S: -1 } },
      { testo: 'Paghi corsi e un viaggio che rimandavi da anni', esito: 'Torni con occhi diversi, e con la sensazione di aver imparato qualcosa.', effetti: { K: 4, E: -1 } },
    ],
  },
  {
    id: 'collega-raccomandato',
    titolo: 'Il collega raccomandato',
    testo: 'Una persona con meno titoli di te ottiene il posto che volevi. Si dice che conoscesse le persone giuste.',
    condizioni: [{ campo: 'T', op: '>=', valore: 1 }],
    risposte: [
      {
        testo: 'Fai valere il tuo titolo',
        requisito: { campo: 'K', op: '>=', valore: 40 },
        esito: 'Presenti le tue ragioni con precisione e ti viene promesso il prossimo incarico.',
        effetti: { E: 3, S: 1 },
        esitoAltrimenti: 'Il tuo discorso suona rancoroso, e l\u2019ambiente si raffredda.',
        altrimenti: { E: -1, S: -2 },
      },
      { testo: 'Cerchi un accordo con il collega', esito: 'Diventate alleati: vi darete una mano quando serve.', effetti: { S: 3, E: 1 } },
      { testo: 'Lasci correre', esito: 'Il rancore passa, ma resta la sensazione di essere rimasto indietro.', effetti: { S: -1 } },
    ],
  },
  {
    id: 'quartiere-cambia',
    titolo: 'Il quartiere che cambia',
    testo: 'Il bar sotto casa, dove nessuno veniva da fuori, \u00e8 diventato un locale di cui si parla. Arrivano persone nuove.',
    condizioni: [{ campo: 'E', op: '<=', valore: 60 }],
    risposte: [
      { testo: 'Ne approfitti e apri alle persone nuove', esito: 'Fai qualche piccolo affare con i nuovi arrivati, ma i vecchi amici ti vedono meno.', effetti: { E: 3, S: -1 } },
      { testo: 'Resti fedele ai tuoi luoghi', esito: 'I vicini di sempre apprezzano la tua costanza.', effetti: { S: 3, E: -1 } },
      { testo: 'Ti sposti in una zona pi\u00f9 tranquilla', esito: 'Il nuovo quartiere costa un po\u2019 e ti fa conoscere persone diverse.', effetti: { E: -2, K: 2 } },
    ],
  },
  {
    id: 'colletta',
    titolo: 'La colletta',
    testo: 'Un conoscente ha avuto un guaio e i vicini organizzano una colletta. Tutti sanno chi d\u00e0 e quanto.',
    condizioni: [{ campo: 'E', op: '>=', valore: 10 }],
    risposte: [
      { testo: 'Dai la tua parte', esito: 'Il gesto viene ricordato, e un giorno toccher\u00e0 a te ricevere.', effetti: { E: -3, S: 4 } },
      { testo: 'Dai meno e prometti di aiutare in altro modo', esito: 'Ti presenti a dare una mano con i traslochi: va bene lo stesso.', effetti: { E: -1, S: 1 } },
      { testo: 'Ti tiri fuori', esito: 'Nessuno dice nulla, ma qualcuno prende nota.', effetti: { E: 1, S: -3 } },
    ],
  },
  {
    id: 'stage-non-pagato',
    titolo: 'Lo stage non pagato',
    testo: 'Un\u2019occasione interessante si apre in un posto che conta, ma per i primi mesi non pagano nulla.',
    risposte: [
      {
        testo: 'Accetti lo stage',
        requisito: { campo: 'E', op: '>=', valore: 35 },
        esito: 'Puoi permetterti di aspettare: impari molto e conosci le persone giuste.',
        effetti: { K: 4, S: 2 },
        esitoAltrimenti: 'Reggi qualche mese, ma i conti non tornano: devi chiedere in prestito per arrivare a fine mese.',
        altrimenti: { K: 2, E: -4 },
      },
      { testo: 'Cerchi un lavoro pagato', esito: 'Il denaro entra subito. L\u2019occasione passa ad altri.', effetti: { E: 3, K: -1 } },
      {
        testo: 'Chiedi aiuto ai tuoi per tirare avanti',
        requisito: { campo: 'S', op: '>=', valore: 30 },
        esito: 'Qualcuno ti aiuta senza fare storie. Impari e restituirai il favore.',
        effetti: { E: 1, K: 2, S: -1 },
        esitoAltrimenti: 'Nessuno pu\u00f2 aiutarti, e lasciar cadere la richiesta \u00e8 imbarazzante.',
        altrimenti: { S: -3 },
      },
    ],
  },
  {
    id: 'festa-laurea',
    titolo: 'La festa di laurea',
    testo: 'Il titolo \u00e8 arrivato. Tutti ti fanno festa, ma sul mercato del lavoro vale meno di quanto sembrava promettere.',
    condizioni: [{ campo: 'T', op: '>=', valore: 1 }],
    risposte: [
      { testo: 'Festeggi in grande', esito: 'Una serata da ricordare, e un conto da pagare.', effetti: { E: -3, S: 4 } },
      { testo: 'Festeggi in famiglia e cerchi subito un lavoro', esito: 'Il lavoro non \u00e8 quello sognato, ma comincia.', effetti: { E: 1, S: 1 } },
      { testo: 'Ti iscrivi a un altro corso', esito: 'Aggiungi un titolo. Intanto le rate continuano.', effetti: { K: 3, E: -2 } },
    ],
  },
  {
    id: 'riunione-scuola',
    titolo: 'La riunione a scuola',
    testo: 'La scuola dei ragazzi convoca i genitori. Si parla di metodi, di progetti e di cose di cui nessuno ti aveva parlato.',
    risposte: [
      {
        testo: 'Partecipi e fai domande',
        requisito: { campo: 'hK', op: '>=', valore: 40 },
        esito: 'Le tue domande sono ascoltate, e i genitori attorno a te ti vedono come uno di loro.',
        effetti: { K: 2, S: 3 },
        esitoAltrimenti: 'Fai una domanda che sembra fuori posto. Ascolti il resto in silenzio.',
        altrimenti: { K: 1, S: -1 },
      },
      { testo: 'Ascolti senza intervenire', esito: 'Prendi appunti e ne parli a casa.', effetti: { K: 1 } },
      { testo: 'Salti la riunione per lavorare', esito: 'Un turno in pi\u00f9 ripaga, ma all\u2019uscita non sai di che cosa si sia parlato.', effetti: { E: 2, S: -1 } },
    ],
  },
  {
    id: 'inaugurazione',
    titolo: 'L\u2019inaugurazione',
    testo: 'Un amico ti invita all\u2019inaugurazione di una mostra. Non \u00e8 il tuo ambiente abituale.',
    condizioni: [{ campo: 'K', op: '>=', valore: 30 }],
    risposte: [
      { testo: 'Vai e ti guardi intorno', esito: 'Conosci qualche persona e vedi cose che non avevi mai visto.', effetti: { S: 3, K: 1 } },
      {
        testo: 'Ci vai con qualcuno che se ne intende',
        requisito: { campo: 'hK', op: '>=', valore: 45 },
        esito: 'Segui la conversazione senza fatica e impari molto.',
        effetti: { K: 3, S: 2 },
        esitoAltrimenti: 'La compagnia \u00e8 piacevole, ma ti sfugge met\u00e0 di quel che si dice.',
        altrimenti: { K: 1 },
      },
      { testo: 'Declini: hai da fare', esito: 'Una sera di lavoro in pi\u00f9.', effetti: { E: 2 } },
    ],
  },
  {
    id: 'straordinari',
    titolo: 'Gli straordinari',
    testo: 'Il tuo responsabile propone ore in pi\u00f9 per qualche mese, pagate bene. Ti toglieranno tempo per altro.',
    condizioni: [{ campo: 'E', op: '<=', valore: 70 }],
    risposte: [
      { testo: 'Accetti tutto', esito: 'Il conto in banca sale, e gli amici ti vedono poco.', effetti: { E: 5, S: -2, K: -1 } },
      { testo: 'Accetti solo met\u00e0 delle ore', esito: 'Un compromesso: un po\u2019 di soldi in pi\u00f9 senza sparire.', effetti: { E: 2 } },
      { testo: 'Rifiuti per stare con i tuoi', esito: 'A casa c\u2019\u00e8 pi\u00f9 serenit\u00e0, e il conto resta quello di prima.', effetti: { S: 2, E: -1 } },
    ],
  },
  {
    id: 'prestito-amico',
    titolo: 'Il prestito',
    testo: 'Un amico ti chiede un prestito. Non sai quando potr\u00e0 restituirlo.',
    condizioni: [{ campo: 'E', op: '>=', valore: 20 }],
    risposte: [
      { testo: 'Presti la somma', esito: 'La riconoscenza dell\u2019amico \u00e8 evidente, e si sa in giro.', effetti: { E: -4, S: 5 } },
      { testo: 'Offri aiuto in altro modo', esito: 'Gli dai una mano a cercare un lavoro. Va bene lo stesso.', effetti: { E: -1, S: 3 } },
      { testo: 'Rifiuti con garbo', esito: 'L\u2019amico capisce, ma l\u2019amicizia si fa pi\u00f9 formale.', effetti: { S: -1 } },
    ],
  },
  {
    id: 'corso-serale',
    titolo: 'Il corso serale',
    testo: 'Si apre un corso serale vicino a casa: ti permetterebbe di imparare qualcosa che ti serve, ma richiede le sere.',
    risposte: [
      { testo: 'Ti iscrivi', esito: 'Le sere sono pesanti, ma impari.', effetti: { K: 4, E: -3 } },
      {
        testo: 'Chiedi i materiali a un conoscente che l\u2019ha seguito',
        requisito: { campo: 'S', op: '>=', valore: 30 },
        esito: 'Studi a casa con i suoi appunti e lo ripaghi con una cena.',
        effetti: { K: 3, S: 1 },
        esitoAltrimenti: 'Non conosci nessuno che l\u2019abbia fatto, e i materiali sono incomprensibili.',
        altrimenti: { K: 1, S: -1 },
      },
      { testo: 'Rimandi all\u2019anno prossimo', esito: 'Una scelta prudente: l\u2019occasione tornerà, forse.', effetti: { E: 1 } },
    ],
  },
  {
    id: 'compito-nuovo',
    titolo: 'Un compito nuovo',
    testo: 'Ti propongono di coordinare un piccolo gruppo. Pi\u00f9 responsabilit\u00e0, pi\u00f9 visibilit\u00e0, qualche rischio.',
    condizioni: [{ campo: 'S', op: '>=', valore: 30 }],
    risposte: [
      {
        testo: 'Accetti',
        requisito: { campo: 'hE', op: '>=', valore: 40 },
        esito: 'Ti muovi a tuo agio nel ruolo, e la fiducia attorno a te cresce.',
        effetti: { E: 3, S: 3 },
        esitoAltrimenti: 'Il ruolo ti pesa. Il gruppo lo nota e ti toglie il compito dopo qualche mese.',
        altrimenti: { E: 1, S: -3 },
      },
      { testo: 'Accetti, ma condividi il ruolo', esito: 'Il carico \u00e8 pi\u00f9 leggero e il risultato pi\u00f9 modesto.', effetti: { E: 1, S: 2 } },
      { testo: 'Rifiuti', esito: 'Nessuna conseguenza, tranne una proposta che non torner\u00e0.', effetti: { K: 1 } },
    ],
  },
  {
    id: 'vecchia-amicizia',
    titolo: 'Una vecchia amicizia',
    testo: 'Ritrovi per caso una persona che conoscevi anni fa. Ora vive in un altro ambiente e ti invita a trovarla.',
    risposte: [
      { testo: 'Vai a trovarla', esito: 'Ti accoglie con calore. Conosci nuove persone e vedi un modo di vivere diverso.', effetti: { S: 3, K: 1, E: -1 } },
      { testo: 'Ti scambi qualche messaggio', esito: 'La cosa resta cordiale, senza impegno.', effetti: { S: 1 } },
      { testo: 'Lasci perdere', esito: 'Ciascuno torna alla sua vita.', effetti: {} },
    ],
  },
  {
    id: 'regalo-libri',
    titolo: 'Una scatola di libri',
    testo: 'Un conoscente che trasloca ti regala una scatola di libri: romanzi, saggi, qualche volume illustrato.',
    condizioni: [{ campo: 'K', op: '<=', valore: 60 }],
    risposte: [
      { testo: 'Li leggi con calma', esito: 'Qualcosa ti resta, anche se non tutto ti piace.', effetti: { K: 3, E: -1 } },
      { testo: 'Li condividi con i vicini', esito: 'Nasce una piccola biblioteca di pianerottolo.', effetti: { S: 3 } },
      { testo: 'Ne vendi qualcuno', esito: 'Ricavi qualcosa, e ti resta meno da leggere.', effetti: { E: 2, K: 1 } },
    ],
  },
];
