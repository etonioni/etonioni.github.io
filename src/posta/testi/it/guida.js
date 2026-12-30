// Text of the game guide page (/guida). Italian, like the game.
// Silent on what the player cannot see at first, because the game reveals that itself
// (spec/SPEC-github-game1.md, sections 2 and 4.5), except in the section marked
// `anticipazione`: the page keeps it closed until the reader opens it.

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
        'Nuova partita: scegli l\u2019origine della famiglia e una posta da inseguire. Servono tutte e due: se ne manca una, il gioco te lo segnala. Scelta l\u2019origine, accanto a ogni posta leggi da dove parti e che cosa devi raggiungere. Se vuoi, puoi indicare anche il codice della società.',
        'Turno: assegni i punti tempo alle azioni, puoi cambiare una pratica o il campo in cui lavori, rispondi a un eventuale evento e concludi. Fino a quel momento puoi annullare. Se non hai speso nemmeno un punto tempo, il gioco ti chiede conferma.',
        'Risoluzione: tutte le famiglie della società si aggiornano e un riepilogo ti racconta che cosa è cambiato e perché.',
        'Passaggio di generazione: ai turni 10, 20 e 30 la guida passa all\u2019erede.',
        'Bilancio finale: dopo il turno 30 si valuta che cosa la famiglia lascia.',
      ],
      dopo: [
        'Nel pannello Famiglia trovi sempre l\u2019origine, la posta con il valore di partenza, quello attuale e quello da raggiungere, e il codice della società. Li ritrovi anche quando interrompi la partita e la riprendi.',
        'Non esiste il game over. Il denaro può arrivare a zero e la famiglia continua, con meno tempo e meno scelte.',
      ],
    },
    {
      id: 'societa',
      titolo: 'La società e il suo codice',
      paragrafi: [
        'Le società non sono predefinite: il gioco ne costruisce una a partire da un codice. Lo stesso codice dà sempre la stessa società. Se lasci vuoto il campo, il gioco estrae un codice di 6 caratteri, tra circa due miliardi possibili. Puoi anche inventarne uno tuo, fino a 12 caratteri.',
      ],
      elenco: [
        'Che cosa cambia da un codice all\u2019altro: i capitali, i gusti e il campo delle altre famiglie, e quanto denaro e quanta cultura richiede ogni pratica.',
        'Che cosa resta uguale: le regole, le 300 famiglie, quante appartengono a ciascuna origine e i capitali con cui parte la tua.',
      ],
      dopo: [
        'Il codice serve a rigiocare la stessa società partendo da un\u2019altra origine, o a sfidare qualcuno nelle stesse condizioni.',
        'Durante la partita il pulsante «Dati della società», nel pannello Famiglia, mostra le famiglie per origine con la media dei loro capitali alla partenza e adesso, come sono distribuiti i capitali e quante famiglie lavorano in ogni campo.',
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
        'Altre azioni occupano più tempo e hanno dei limiti: cambiare una pratica del proprio stile di vita (una volta per turno), cambiare campo (una volta ogni cinque turni) e la socioanalisi.',
        'Con la socioanalisi la famiglia si ferma a chiedersi perché vive e sceglie in un certo modo, in un ambito a tua scelta. Costa 2 punti tempo, si può fare una volta per turno e non aumenta i capitali: dà un punto di lucidità, fino a 3. Il primo mostra quanto ogni pratica è diffusa e quanto distingue, il secondo il valore dei titoli di studio, il terzo il punto dell\u2019abitudine della famiglia sulla mappa. Nei primi turni, quando il tempo è poco, pesa di più. Dopo la prima partita conclusa su un dispositivo, queste informazioni sono visibili dall\u2019inizio.',
        'Il nome viene da Bourdieu: è la sociologia applicata a sé stessi, per capire che cosa ci ha formati e guadagnare un po\u2019 di libertà.',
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
        'Prima di cominciare scegli una posta, che non dà vantaggi: il bilancio dice se l\u2019hai raggiunta. Conta la situazione alla fine, dopo l\u2019ultimo passaggio di generazione.',
      ],
      elenco: [
        'Ascesa: salire oltre quanto ci si poteva aspettare. Serve un rango di almeno 10 punti sopra la media delle partite di controllo. Se la media è già vicina al massimo, basta metà della distanza tra la media e il primo posto.',
        'Consacrazione: essere ai vertici dell\u2019arte e della cultura, o della scuola e delle istituzioni. Serve un rango nel campo di almeno il 90%.',
        'Patrimonio: finire tra le prime 30 famiglie su 300 per capitale economico.',
        'Radicamento: finire tra le prime 60 famiglie su 300 per capitale sociale, senza mai aver lasciato il campo di partenza.',
      ],
      dopo: [
        'Per Patrimonio e Radicamento il gioco indica anche quanti punti servono in quel momento. La soglia si sposta, perché si muovono anche le altre famiglie.',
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
    {
      id: 'anticipazioni',
      titolo: 'Anticipazioni sul finale',
      anticipazione: 'Questa parte svela che cosa si scopre alla fine. Se non hai ancora concluso una partita, ti conviene leggerla dopo.',
      apri: 'Mostra le anticipazioni',
      paragrafi: [
        'Alla fine scopri che alcune possibilità non le avevi scartate: non le avevi mai viste. Le pratiche troppo lontane dalle abitudini della famiglia non compaiono tra le scelte, e durante la prima partita il gioco non lo dice. Il bilancio mostra:',
      ],
      elenco: [
        'le pratiche rimaste nascoste, per quanto tempo, e quali famiglie intanto le seguivano;',
        'il percorso della famiglia sulla mappa sociale, con le abitudini che la seguono in ritardo;',
        'come si sono diffuse le mode e quanto valore hanno perso;',
        'quanto valeva il titolo di studio di ogni generazione quando è stato ottenuto, e quanto vale alla fine.',
      ],
      dopo: [
        'La socioanalisi serve anche a questo: se nell\u2019ambito scelto c\u2019è una pratica nascosta, rivela quella più vicina alle abitudini della famiglia. Da quel momento resta visibile per tutta la partita, ma per adottarla servono comunque denaro e tempo.',
        'Il gioco non dà una morale. Una lettura possibile è questa: ciò che chiamiamo gusto, merito o scelta personale dipende molto dal punto di partenza. Un vantaggio iniziale può sembrare talento, e una strada mai vista può sembrare una rinuncia. Se tutti avanzano insieme, le distanze restano.',
        'Il destino però non è già scritto: qualche famiglia sale oltre le attese, e rendersi conto di questi meccanismi apre scelte che prima non si vedevano. È una lettura ispirata a Bourdieu, non una prova, e altri sociologi ne hanno criticato alcune parti.',
      ],
    },
  ],
};
