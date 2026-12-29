// Texts of the events (spec 5), in Italian. The rules (conditions, requirements,
// effects) are in data/eventi.js, the same for every language. Same keys in en/.
// A response with a requirement also has `esitoAltrimenti`.

export default {
  "cena-dirigenti": {
    titolo: "Una cena importante",
    testo: "Ti invitano a casa di persone che contano. A tavola si parla di una mostra che non hai visto.",
    risposte: [
      { testo: "Ascolti e fai domande", esito: "Gli altri apprezzano chi ascolta. Torni a casa con qualche contatto in pi\u00f9." },
      { testo: "Improvvisi un parere", esito: "Le tue parole suonano naturali, e qualcuno ti cerca per un secondo incontro.", esitoAltrimenti: "Qualcuno ti corregge con garbo. La serata finisce prima del dolce." },
      { testo: "Resti a casa", esito: "Una sera tranquilla, e qualche ora di lavoro recuperata." },
    ],
  },
  "consiglio-insegnante": {
    titolo: "Il consiglio dell\u2019insegnante",
    testo: "A fine anno l\u2019insegnante dei ragazzi ti prende da parte: \u00abForse una scuola pi\u00f9 pratica sarebbe meglio per loro\u00bb.",
    risposte: [
      { testo: "Segui il consiglio", esito: "La scuola pratica costa meno e i ragazzi guadagneranno presto, ma si chiude qualche porta." },
      { testo: "Insisti per il percorso lungo", esito: "Parli con sicurezza e la scuola ti ascolta. Il percorso lungo costa fatica, ma si apre.", esitoAltrimenti: "Fai fatica a spiegare le tue ragioni. Il percorso lungo si apre lo stesso, ma costa pi\u00f9 del previsto." },
      { testo: "Chiedi un altro parere a un conoscente", esito: "Un conoscente ti spiega come funziona davvero la scelta. Decidi con pi\u00f9 informazioni.", esitoAltrimenti: "Non sai a chi chiedere, e la decisione resta appesa per settimane." },
    ],
  },
  "eredita-zia": {
    titolo: "L\u2019eredit\u00e0 della zia",
    testo: "Una zia lontana ti lascia una piccola somma. Puoi spenderla, metterla da parte o trasformarla in altro.",
    risposte: [
      { testo: "La spendi per stare bene e fare regali", esito: "Per qualche settimana la casa \u00e8 piena di gente." },
      { testo: "La metti da parte", esito: "Il conto in banca \u00e8 pi\u00f9 solido, e nessuno sa nulla della tua fortuna." },
      { testo: "Paghi corsi e un viaggio che rimandavi da anni", esito: "Torni con occhi diversi, e con la sensazione di aver imparato qualcosa." },
    ],
  },
  "collega-raccomandato": {
    titolo: "Il collega raccomandato",
    testo: "Una persona con meno titoli di te ottiene il posto che volevi. Si dice che conoscesse le persone giuste.",
    risposte: [
      { testo: "Fai valere il tuo titolo", esito: "Presenti le tue ragioni con precisione e ti viene promesso il prossimo incarico.", esitoAltrimenti: "Il tuo discorso suona rancoroso, e l\u2019ambiente si raffredda." },
      { testo: "Cerchi un accordo con il collega", esito: "Diventate alleati: vi darete una mano quando serve." },
      { testo: "Lasci correre", esito: "Il rancore passa, ma resta la sensazione di essere rimasto indietro." },
    ],
  },
  "quartiere-cambia": {
    titolo: "Il quartiere che cambia",
    testo: "Il bar sotto casa, dove nessuno veniva da fuori, \u00e8 diventato un locale di cui si parla. Arrivano persone nuove.",
    risposte: [
      { testo: "Ne approfitti e apri alle persone nuove", esito: "Fai qualche piccolo affare con i nuovi arrivati, ma i vecchi amici ti vedono meno." },
      { testo: "Resti fedele ai tuoi luoghi", esito: "I vicini di sempre apprezzano la tua costanza." },
      { testo: "Ti sposti in una zona pi\u00f9 tranquilla", esito: "Il nuovo quartiere costa un po\u2019 e ti fa conoscere persone diverse." },
    ],
  },
  "colletta": {
    titolo: "La colletta",
    testo: "Un conoscente ha avuto un guaio e i vicini organizzano una colletta. Tutti sanno chi d\u00e0 e quanto.",
    risposte: [
      { testo: "Dai la tua parte", esito: "Il gesto viene ricordato, e un giorno toccher\u00e0 a te ricevere." },
      { testo: "Dai meno e prometti di aiutare in altro modo", esito: "Ti presenti a dare una mano con i traslochi: va bene lo stesso." },
      { testo: "Ti tiri fuori", esito: "Nessuno dice nulla, ma qualcuno prende nota." },
    ],
  },
  "stage-non-pagato": {
    titolo: "Lo stage non pagato",
    testo: "Un\u2019occasione interessante si apre in un posto che conta, ma per i primi mesi non pagano nulla.",
    risposte: [
      { testo: "Accetti lo stage", esito: "Puoi permetterti di aspettare: impari molto e conosci le persone giuste.", esitoAltrimenti: "Reggi qualche mese, ma i conti non tornano: devi chiedere in prestito per arrivare a fine mese." },
      { testo: "Cerchi un lavoro pagato", esito: "Il denaro entra subito. L\u2019occasione passa ad altri." },
      { testo: "Chiedi aiuto ai tuoi per tirare avanti", esito: "Qualcuno ti aiuta senza fare storie. Impari e restituirai il favore.", esitoAltrimenti: "Nessuno pu\u00f2 aiutarti, e lasciar cadere la richiesta \u00e8 imbarazzante." },
    ],
  },
  "festa-laurea": {
    titolo: "La festa di laurea",
    testo: "Il titolo \u00e8 arrivato. Tutti ti fanno festa, ma sul mercato del lavoro vale meno di quanto sembrava promettere.",
    risposte: [
      { testo: "Festeggi in grande", esito: "Una serata da ricordare, e un conto da pagare." },
      { testo: "Festeggi in famiglia e cerchi subito un lavoro", esito: "Il lavoro non \u00e8 quello sognato, ma comincia." },
      { testo: "Ti iscrivi a un altro corso", esito: "Aggiungi un titolo. Intanto le rate continuano." },
    ],
  },
  "riunione-scuola": {
    titolo: "La riunione a scuola",
    testo: "La scuola dei ragazzi convoca i genitori. Si parla di metodi, di progetti e di cose di cui nessuno ti aveva parlato.",
    risposte: [
      { testo: "Partecipi e fai domande", esito: "Le tue domande sono ascoltate, e i genitori attorno a te ti vedono come uno di loro.", esitoAltrimenti: "Fai una domanda che sembra fuori posto. Ascolti il resto in silenzio." },
      { testo: "Ascolti senza intervenire", esito: "Prendi appunti e ne parli a casa." },
      { testo: "Salti la riunione per lavorare", esito: "Un turno in pi\u00f9 ripaga, ma all\u2019uscita non sai di che cosa si sia parlato." },
    ],
  },
  "inaugurazione": {
    titolo: "L\u2019inaugurazione",
    testo: "Un amico ti invita all\u2019inaugurazione di una mostra. Non \u00e8 il tuo ambiente abituale.",
    risposte: [
      { testo: "Vai e ti guardi intorno", esito: "Conosci qualche persona e vedi cose che non avevi mai visto." },
      { testo: "Ci vai con qualcuno che se ne intende", esito: "Segui la conversazione senza fatica e impari molto.", esitoAltrimenti: "La compagnia \u00e8 piacevole, ma ti sfugge met\u00e0 di quel che si dice." },
      { testo: "Declini: hai da fare", esito: "Una sera di lavoro in pi\u00f9." },
    ],
  },
  "straordinari": {
    titolo: "Gli straordinari",
    testo: "Il tuo responsabile propone ore in pi\u00f9 per qualche mese, pagate bene. Ti toglieranno tempo per altro.",
    risposte: [
      { testo: "Accetti tutto", esito: "Il conto in banca sale, e gli amici ti vedono poco." },
      { testo: "Accetti solo met\u00e0 delle ore", esito: "Un compromesso: un po\u2019 di soldi in pi\u00f9 senza sparire." },
      { testo: "Rifiuti per stare con i tuoi", esito: "A casa c\u2019\u00e8 pi\u00f9 serenit\u00e0, e il conto resta quello di prima." },
    ],
  },
  "prestito-amico": {
    titolo: "Il prestito",
    testo: "Un amico ti chiede un prestito. Non sai quando potr\u00e0 restituirlo.",
    risposte: [
      { testo: "Presti la somma", esito: "La riconoscenza dell\u2019amico \u00e8 evidente, e si sa in giro." },
      { testo: "Offri aiuto in altro modo", esito: "Gli dai una mano a cercare un lavoro. Va bene lo stesso." },
      { testo: "Rifiuti con garbo", esito: "L\u2019amico capisce, ma l\u2019amicizia si fa pi\u00f9 formale." },
    ],
  },
  "corso-serale": {
    titolo: "Il corso serale",
    testo: "Si apre un corso serale vicino a casa: ti permetterebbe di imparare qualcosa che ti serve, ma richiede le sere.",
    risposte: [
      { testo: "Ti iscrivi", esito: "Le sere sono pesanti, ma impari." },
      { testo: "Chiedi i materiali a un conoscente che l\u2019ha seguito", esito: "Studi a casa con i suoi appunti e lo ripaghi con una cena.", esitoAltrimenti: "Non conosci nessuno che l\u2019abbia fatto, e i materiali sono incomprensibili." },
      { testo: "Rimandi all\u2019anno prossimo", esito: "Una scelta prudente: l\u2019occasione torner\u00e0, forse." },
    ],
  },
  "compito-nuovo": {
    titolo: "Un compito nuovo",
    testo: "Ti propongono di coordinare un piccolo gruppo. Pi\u00f9 responsabilit\u00e0, pi\u00f9 visibilit\u00e0, qualche rischio.",
    risposte: [
      { testo: "Accetti", esito: "Ti muovi a tuo agio nel ruolo, e la fiducia attorno a te cresce.", esitoAltrimenti: "Il ruolo ti pesa. Il gruppo lo nota e ti toglie il compito dopo qualche mese." },
      { testo: "Accetti, ma condividi il ruolo", esito: "Il carico \u00e8 pi\u00f9 leggero e il risultato pi\u00f9 modesto." },
      { testo: "Rifiuti", esito: "Nessuna conseguenza, tranne una proposta che non torner\u00e0." },
    ],
  },
  "vecchia-amicizia": {
    titolo: "Una vecchia amicizia",
    testo: "Ritrovi per caso una persona che conoscevi anni fa. Ora vive in un altro ambiente e ti invita a trovarla.",
    risposte: [
      { testo: "Vai a trovarla", esito: "Ti accoglie con calore. Conosci nuove persone e vedi un modo di vivere diverso." },
      { testo: "Ti scambi qualche messaggio", esito: "La cosa resta cordiale, senza impegno." },
      { testo: "Lasci perdere", esito: "Ciascuno torna alla sua vita." },
    ],
  },
  "regalo-libri": {
    titolo: "Una scatola di libri",
    testo: "Un conoscente che trasloca ti regala una scatola di libri: romanzi, saggi, qualche volume illustrato.",
    risposte: [
      { testo: "Li leggi con calma", esito: "Qualcosa ti resta, anche se non tutto ti piace." },
      { testo: "Li condividi con i vicini", esito: "Nasce una piccola biblioteca di pianerottolo." },
      { testo: "Ne vendi qualcuno", esito: "Ricavi qualcosa, e ti resta meno da leggere." },
    ],
  },
};
