// Text of the game guide page (/guida). Italian, like the game.
// Deliberately silent on what the player cannot see at first: the game reveals
// that itself (spec/SPEC-github-game1.md, sections 2 and 4.5).

export default {
  titolo: 'Guida a «La posta in gioco»',
  indice: 'Indice',
  avviso:
    'Il gioco è completo, ma le sue regole sono ancora in fase di taratura: i numeri possono cambiare. Questa pagina lo descrive.',
  sezioni: [
    {
      id: 'idea',
      titolo: 'Di che cosa si tratta',
      paragrafi: [
        'La posta in gioco è un gioco ispirato a La Distinction di Pierre Bourdieu. Guidi una famiglia per tre generazioni dentro una società simulata di 300 famiglie.',
        'Ogni turno distribuisci tempo e denaro tra lavoro, cultura, relazioni e figli, e scegli uno stile di vita. Nulla vale in assoluto: un titolo di studio vale finché è raro, un gusto distingue finché non lo adottano in molti. Conta dove ti trovi rispetto agli altri, non quanto hai.',
        'Non ci sono vincitori né sconfitti. Alla fine il gioco ti dice dove è finita la tua famiglia, che cosa si poteva aspettare da quell\u2019origine e che cosa non hai visto per strada.',
      ],
    },
    {
      id: 'partita',
      titolo: 'Come si svolge una partita',
      paragrafi: [
        'Una partita dura 30 turni, ciascuno di circa due anni, e richiede 45-60 minuti.',
      ],
      elenco: [
        'Nuova partita: scegli l\u2019origine della famiglia e una posta da inseguire. Se vuoi, puoi indicare anche il codice della società, per ritrovare la stessa.',
        'Turno: assegni i punti tempo alle azioni, puoi cambiare una pratica o il campo in cui lavori, rispondi a un eventuale evento e confermi. Fino alla conferma puoi annullare.',
        'Risoluzione: tutte le famiglie della società si aggiornano e un riepilogo ti racconta che cosa è cambiato e perché.',
        'Passaggio di generazione: ai turni 10, 20 e 30 la guida passa all\u2019erede.',
        'Bilancio finale: dopo il turno 30 si valuta che cosa la famiglia lascia.',
      ],
      dopo: [
        'Non esiste il game over. Il denaro può arrivare a zero e la famiglia continua, con meno tempo e meno scelte.',
      ],
    },
    {
      id: 'capitali',
      titolo: 'Che cosa possiedi',
      paragrafi: [
        'La famiglia dispone di tre risorse, ciascuna da 0 a 100, più un titolo di studio:',
      ],
      elenco: [
        'Capitale economico: denaro e patrimonio. Più ne hai, più tempo libero hai a disposizione.',
        'Capitale culturale: le conoscenze e i modi di fare assimilati in famiglia. Si accumula coltivandosi, e non si cede ad altri.',
        'Capitale sociale: la rete di relazioni su cui si può contare.',
        'Titolo di studio: da nessuno a un titolo selettivo. Vale in proporzione a quanto è raro: se molti lo ottengono, perde valore.',
      ],
      dopo: [
        'Il tempo è la risorsa che spendi ogni turno. Chi è più lontano dalla necessità ne ha di più.',
        'Dal valore dei tre capitali e del titolo risulta il rango della famiglia nella società: la tua posizione rispetto alle altre 299.',
      ],
    },
    {
      id: 'azioni',
      titolo: 'Che cosa puoi fare',
      paragrafi: [
        'Quattro azioni di base costano un punto tempo ciascuna e si possono ripetere. Ripetendole nello stesso turno rendono sempre meno.',
      ],
      elenco: [
        'Lavorare di più: aumenta il capitale economico.',
        'Coltivarsi: aumenta il capitale culturale, più in fretta quando la famiglia è già abituata alla cultura.',
        'Coltivare relazioni: aumenta il capitale sociale, a un piccolo costo economico.',
        'Seguire i figli: prepara l\u2019investimento che conterà al passaggio di generazione, a un piccolo costo economico.',
      ],
      dopo: [
        'Altre azioni occupano più tempo e hanno dei limiti: cambiare una pratica del proprio stile di vita (una volta per turno), cambiare campo (una volta ogni cinque turni) e la socioanalisi, un momento di riflessione sulla propria situazione.',
        'Di tanto in tanto, circa un turno su tre, arriva un evento: una situazione con due o tre risposte. Non si sa in anticipo che cosa produrrà ciascuna, e un evento non torna nella stessa generazione.',
        'Si possono anche convertire i capitali: spendere denaro in scuole private o in viaggi, mettere a frutto le relazioni, farsi raccomandare, offrire consulenze. Ogni conversione costa tempo e fa perdere qualcosa lungo la strada, e talvolta il risultato arriva solo dopo qualche turno.',
      ],
    },
    {
      id: 'campi',
      titolo: 'I quattro campi',
      paragrafi: [
        'Il campo è l\u2019ambiente in cui la famiglia lavora e si misura. Ognuno dà peso diverso ai tre capitali e al titolo di studio, e ha le sue regole sul reddito:',
      ],
      elenco: [
        'Impresa: conta soprattutto il capitale economico. Il reddito ha un\u2019escursione ampia, da molto basso a molto alto.',
        'Scuola e istituzioni: contano il titolo e la cultura. Il reddito è più stabile.',
        'Arte e cultura: conta soprattutto il capitale culturale. Il reddito è spesso modesto.',
        'Mestieri e quartiere: conta soprattutto la rete di relazioni. Ha una logica e una posta proprie.',
      ],
      dopo: [
        'Il reddito dipende dal rango della famiglia nel campo, non dal valore assoluto dei suoi capitali. Se tutti avanzano insieme, nessuno guadagna posizioni.',
      ],
    },
    {
      id: 'stile',
      titolo: 'Lo stile di vita',
      paragrafi: [
        'In ciascuno di sei ambiti (cibo, musica, sport, casa, vacanze, cultura) la famiglia segue una pratica: per esempio che cosa si mangia, che cosa si ascolta, dove si va in vacanza.',
        'Le pratiche hanno un costo e un valore. Il valore dipende da quante famiglie le seguono: finché sono rare distinguono, quando si diffondono smettono di farlo e ne arrivano di nuove. Così nascono le mode.',
        'Le pratiche cambiano anche per chi le segue. Quando attirano famiglie di origine diversa, la pratica stessa si sposta e chi la seguiva per primo può cercare altro.',
      ],
    },
    {
      id: 'origini',
      titolo: 'Le cinque origini',
      paragrafi: [
        'La famiglia di partenza può essere una di queste, con capitali e campi di partenza diversi:',
      ],
      elenco: [
        'Operai',
        'Impiegati',
        'Commercianti',
        'Insegnanti',
        'Imprenditori',
      ],
      dopo: [
        'Nessuna origine è migliore di un\u2019altra per giocare, e nessuna strategia è la migliore per tutte. Origini diverse hanno margini e problemi diversi.',
      ],
    },
    {
      id: 'generazioni',
      titolo: 'Figli e generazioni',
      paragrafi: [
        'Quello che investi sui figli decide il titolo di studio con cui l\u2019erede parte. Al passaggio di generazione una parte del capitale economico e sociale si perde, la cultura si trasmette in parte e l\u2019abitudine della famiglia si sposta verso la nuova situazione.',
        'La scuola si apre a più persone nel tempo, e i titoli si svalutano. Una schermata mostra che cosa si è trasmesso, che cosa si è perso e quanto vale oggi il titolo rispetto a quello del genitore.',
      ],
    },
    {
      id: 'fine',
      titolo: 'La fine della partita',
      paragrafi: [
        'Il risultato non è la posizione raggiunta, che favorirebbe chi parte meglio. È lo scarto tra il rango finale e quello che ci si poteva attendere da quell\u2019origine. Per misurarlo il gioco fa giocare la stessa famiglia a 20 partite di controllo, nella stessa società e senza di te.',
        'Prima di cominciare scegli una posta, che non dà vantaggi: il bilancio dice se l\u2019hai raggiunta.',
      ],
      elenco: [
        'Ascesa: salire oltre quanto ci si poteva aspettare.',
        'Consacrazione: essere ai vertici dell\u2019arte e della cultura, o della scuola e delle istituzioni.',
        'Patrimonio: finire tra le famiglie più ricche.',
        'Radicamento: avere una rete di relazioni tra le più estese, senza mai aver lasciato il campo di partenza.',
      ],
      dopo: [
        'Il bilancio contiene anche delle rivelazioni su ciò che durante la partita non era visibile, la traiettoria della famiglia sulla mappa sociale, le mode che sono passate e il valore dei titoli di ciascuna generazione. Al termine puoi giocare di nuovo la stessa società, con lo stesso codice, partendo da un\u2019altra origine, e confrontare le due partite.',
      ],
    },
    {
      id: 'limiti',
      titolo: 'Che cosa è e che cosa non è',
      paragrafi: [
        'Le regole sono scelte di gioco, non dati empirici. I numeri non descrivono una società reale, e le famiglie e i mestieri sono stilizzati in un\u2019Italia contemporanea immaginaria.',
        'Il modello di Bourdieu ha ricevuto critiche, e il gioco le tiene presenti. Quella del legittimismo (Grignon e Passeron): non tutte le pratiche di una classe sono semplici imitazioni di quelle della classe sopra. Quella dei profili individuali dissonanti (Lahire): una persona può avere gusti molto diversi a seconda dell\u2019ambito. E quella degli onnivori culturali (Peterson e Kern): chi sta in alto può apprezzare pratiche di ogni livello.',
        'Il gioco non giudica nessuna famiglia né nessuna classe. Nessun campo è «povero di cultura»: ognuno ha le sue regole e le sue poste.',
        'Dentro il gioco trovi un glossario dei termini e una pagina Informazioni con questi limiti.',
      ],
    },
  ],
};
