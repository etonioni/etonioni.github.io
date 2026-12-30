# La posta in gioco: specifiche

Gestionale per browser ispirato a *La Distinction* di Pierre Bourdieu. Documento destinato a Claude Code, che deve svilupparlo. Versione 1.1, 29 dicembre 2026. Rispetto alla 1.0: il gioco è una pagina del sito `tonio.work` e l'interfaccia usa Carbon al posto di MUI.

## 1. In breve

Il giocatore guida una famiglia per tre generazioni in una società simulata di 300 famiglie. Ogni turno distribuisce tempo e denaro tra lavoro, cultura, relazioni e figli, e sceglie uno stile di vita. Tutto ciò che ottiene vale solo in rapporto agli altri: un titolo di studio vale finché è raro, un gusto distingue finché non lo adottano in molti.

L'idea centrale è che **l'origine sociale decide che cosa il giocatore vede**. Alcune pratiche non compaiono nell'interfaccia, altre compaiono come «non per noi». A fine partita il gioco rivela ciò che era rimasto nascosto e invita a rigiocare la stessa società partendo da un'altra origine.

### Requisiti posti dal committente

- Gestionale scritto in JavaScript, con React.
- Pubblicato su GitHub, senza parte server.
- Realizzato come pagina del sito esistente (questo repository), con Carbon, la libreria di componenti già usata dal sito. La versione 1.0 prevedeva MUI: è stata scartata per non avere due librerie e due temi nello stesso sito.

### Scelte fatte in queste specifiche

Il committente non le ha indicate. Sono modificabili, ma vanno seguite salvo diversa istruzione.

| Tema | Scelta |
|---|---|
| Pubblicazione | Pagina `/posta` del sito, con il deploy su GitHub Pages già esistente |
| Interfaccia | Carbon (`@carbon/react`) e Carbon Charts, nello stile del sito |
| Linguaggio | JavaScript con commenti di tipo JSDoc, non TypeScript |
| Titolo | «La posta in gioco», provvisorio. Indirizzo: `/posta` |
| Ambientazione | Italia contemporanea stilizzata, non la Francia degli anni Sessanta |
| Lingua | Solo italiano, con tutti i testi in file separati dal codice. Il resto del sito è in inglese |
| Durata | 30 turni, obiettivo 45-60 minuti |

### Fuori dalla versione 1

Account, classifiche online, multigiocatore, analytics, chiamate a servizi esterni, traduzioni, audio, editor di scenari.

## 2. Dalla teoria alle regole

I numeri di pagina si riferiscono all'edizione digitale Minuit del 2016.

| Concetto | Pagine | Regola nel gioco |
|---|---|---|
| Specie di capitale | 134-137 | Tre risorse (economico, culturale, sociale) più i titoli di studio |
| Volume e struttura | 134-136 | I due assi della mappa sociale |
| Habitus | 195-201 | Un punto che insegue in ritardo la posizione reale e determina che cosa si percepisce |
| Isteresi | 128, 163-164 | La distanza tra quel punto e la posizione reale |
| Campo | 132-133, 255-264 | Quattro ambienti che pesano i capitali in modo diverso |
| Riconversione | 151-162 | Scambi tra capitali, con perdita e spesso con ritardo |
| Inflazione dei titoli | 153-182 | Il valore di un titolo cala quando lo possiedono in tanti |
| Traslazione della struttura | 182-193 | I redditi dipendono dal rango: se tutti avanzano, nessuno guadagna posizioni |
| Distinzione e divulgazione | 255-260, 277-293 | Una pratica perde valore quando si diffonde, e ne arrivano di nuove |
| «Non per gente come noi» | 449-454 | Etichetta e costo aggiuntivo per le pratiche lontane dall'habitus |
| Disgusto | 66 | Anche le pratiche «sotto di noi» sono distanti e costose da adottare |
| *Amor fati* e presa di coscienza | 277 | L'azione «Socioanalisi» |

### Vincoli di progetto

1. **Le regole non sono dati empirici.** I coefficienti sono scelte di gioco. La schermata «Informazioni» deve dirlo.
2. **Nessun giudizio sulle famiglie.** I testi non ridicolizzano nessuna classe. Il campo «Mestieri e quartiere» ha logica e poste proprie, non è un campo «povero di cultura».
3. **Il gioco non spiega prima, mostra.** La teoria compare nel glossario e nel bilancio finale, non in tutorial lunghi.
4. **Limiti dichiarati.** «Informazioni» cita tre critiche: il legittimismo (Grignon e Passeron), i profili individuali dissonanti (Lahire), gli onnivori culturali (Peterson e Kern).
5. **Niente citazioni inventate.** Non attribuire a Bourdieu frasi che non compaiono in questo documento.

## 3. Struttura della partita

1. **Nuova partita.** Si sceglie l'origine (paragrafo 4.2), una posta (paragrafo 7) e, facoltativamente, il codice della società (il seme casuale). Origine e posta non sono preselezionate: senza una delle due la partita non comincia e un messaggio dice che cosa manca.
2. **Turno.** Un turno vale circa due anni. Il giocatore assegna i punti tempo, può cambiare pratiche o campo, risponde a un eventuale evento e conferma.
3. **Risoluzione.** Il motore aggiorna tutte le famiglie e mostra un riepilogo di ciò che è cambiato e perché.
4. **Passaggio di generazione.** Ai turni 10, 20 e 30 la guida passa all'erede.
5. **Bilancio finale.** Dopo il passaggio del turno 30 si valuta ciò che la famiglia lascia.

Non esiste il game over: il capitale economico può scendere a 0, e la famiglia continua con meno tempo e meno scelte.

## 4. Modello della società

Tutti i capitali e le coordinate vanno da 0 a 100 e vengono sempre limitati a quell'intervallo a fine turno. I coefficienti stanno in un solo file, `src/posta/engine/config.js`.

### 4.1 Stato di una famiglia

| Campo | Significato |
|---|---|
| `E`, `K`, `S` | Capitale economico, culturale incorporato, sociale |
| `T` | Livello del titolo: 0 nessuno, 1 obbligo, 2 diploma, 3 laurea, 4 titolo selettivo |
| `hE`, `hK` | Habitus: i livelli di E e K a cui la famiglia è assuefatta |
| `inv` | Investimento sui figli nella generazione in corso, da 0 a 100 |
| `campo` | Uno dei quattro campi |
| `stile` | Una pratica per ciascuno dei sei ambiti |
| `fase` | Sfasamento generazionale da 0 a 9. Per il giocatore è 0 |

### 4.2 Origini

Valori di partenza. Alle famiglie simulate si aggiunge a E, K e S un rumore `5·n`, con `n = (u1+u2+u3−1,5)·4/3` e `u` uniformi in [0,1). Il giocatore parte dai valori esatti e dal primo campo elencato. All'inizio `hE = E`, `hK = K`, `inv = 0`.

| Origine | Quota | E | K | S | T | Campi e probabilità |
|---|---|---|---|---|---|---|
| Operai | 45% | 15 | 12 | 20 | 0 | mestieri 0,9; istituzioni 0,1 |
| Impiegati | 25% | 30 | 34 | 25 | 1 | istituzioni 0,7; mestieri 0,2; impresa 0,1 |
| Commercianti | 12% | 45 | 20 | 35 | 1 | mestieri 0,5; impresa 0,5 |
| Insegnanti | 8% | 46 | 76 | 48 | 3 | istituzioni 0,7; arte 0,3 |
| Imprenditori | 10% | 82 | 44 | 66 | 2 | impresa 0,9; arte 0,1 |

Il giocatore prende il posto della prima famiglia della propria origine, quindi il totale resta 300.

### 4.3 Valore dei titoli, volume e rango

- Valore del titolo di livello `t ≥ 1`: `valT(t) = 100 · (1 − quota di famiglie con T ≥ t)`. Per `t = 0` vale 0.
- Volume: `V = 0,35·E + 0,30·K + 0,20·S + 0,15·valT(T)`.
- Rango sociale `r`: si ordinano le famiglie per V crescente, `r = (indice + 0,5) / 300`.

### 4.4 Campi e reddito

| Campo | Peso E | Peso K | Peso valT | Peso S | Reddito min | Reddito max |
|---|---|---|---|---|---|---|
| Impresa | 0,50 | 0,05 | 0,15 | 0,30 | 3 | 24 |
| Scuola e istituzioni | 0,05 | 0,35 | 0,45 | 0,15 | 4 | 12 |
| Arte e cultura | 0,15 | 0,50 | 0,10 | 0,25 | 1 | 11 |
| Mestieri e quartiere | 0,25 | 0,10 | 0,15 | 0,50 | 3 | 9 |

- Forza nel campo: `Q` = somma pesata di E, K, valT(T) e S.
- Rango nel campo: `rc = (indice per Q crescente + 0,5) / numero di famiglie nel campo`.
- Reddito: `min + (max − min) · rc^1,5`.

Il reddito dipende dal rango e non dal valore assoluto. È il meccanismo che riproduce le distanze.

### 4.5 Pratiche e percezione

Ogni ambito ha cinque pratiche attive e una d'avanguardia che compare più tardi. Ogni pratica ha una posizione (`pE`, `pK`), un costo `c`, una legittimità `L` tra 0 e 1 e una diffusione `a` (quota di famiglie che la seguono).

| Tipo | pE | pK | c |
|---|---|---|---|
| A | 12 | 10 | 0,2 |
| B | 30 | 25 | 0,5 |
| C | 50 | 20 | 1,0 |
| D | 48 | 75 | 0,8 |
| E | 82 | 48 | 2,0 |
| F, avanguardia | 68 | 72 | 1,2 |

- Ai tipi A-E si aggiunge a pE e pK un rumore `4·n`.
- Legittimità iniziale: `(pE + pK) / 200`, con i valori della tabella prima del rumore. Per F vale 0,6.
- L'avanguardia dell'ambito di indice `d` (da 0 a 5) compare al turno `4 + 4·d`. La adottano subito le 6 famiglie con `r > 0,8` più vicine a essa. Se tra queste c'è il giocatore, si passa alla famiglia successiva: il giocatore sceglie sempre da sé.
- Pratica iniziale di ogni famiglia, in ciascun ambito: quella attiva con `distanza + 0,1·u` minima.

**Distanza dall'habitus:** `d = √((pE − hE)² + (pK − hK)²) / 100`. La pratica è «verso l'alto» se `pE + pK > hE + hK`.

| Condizione | Etichetta | Effetto per il giocatore |
|---|---|---|
| `d ≤ 0,22` | «Naturale» | Adottarla costa 1 tempo |
| `0,22 < d ≤ 0,42`, verso l'alto | «Non per noi» | Adottarla costa 2 tempi |
| `d > 0,42`, verso l'alto | **Nascosta** | Non compare in nessun elenco |
| `d > 0,22`, verso il basso | «Sotto di noi» | Adottarla costa 2 tempi |

Una pratica già adottata resta visibile anche se l'habitus se ne allontana. Una pratica è acquistabile se `c ≤ 0,25 + E/40`.

**Non segnalare mai al giocatore che esistono pratiche nascoste durante la prima partita.** Niente lucchetti, spazi vuoti o contatori. La scoperta avviene con la Socioanalisi o nel bilancio finale.

**Valore distintivo:** `D = L · max(0, 1 − a/0,25)`. Oltre il 25% di diffusione una pratica non distingue più.

### 4.6 Azioni

Tempo disponibile: `4 + parte intera di (E/34)`, calcolato a inizio turno. Chi è più lontano dalla necessità dispone di più tempo.

Le quattro azioni di base costano 1 tempo e si possono ripetere. Il rendimento `y` cala con le ripetizioni nello stesso turno: 1; 0,8; 0,6; 0,45; 0,35; 0,25; 0,25.

| Azione | Effetto |
|---|---|
| Lavorare di più | `E += 1,6·y` |
| Coltivarsi | `K += 1,4·y·(0,5 + hK/100)` |
| Coltivare relazioni | `E −= 0,3` e `S += 1,8·y·(0,6 + S/125)` |
| Seguire i figli | `E −= 0,3` e `inv += 7·y` |

Le altre azioni:

| Azione | Tempo | Effetto e limiti |
|---|---|---|
| Cambiare pratica | 1 o 2 | Sostituisce la pratica di un ambito. Una sola volta per turno |
| Cambiare campo | 3 | Una volta ogni 5 turni. L'interfaccia mostra in anticipo il rango stimato |
| Socioanalisi | 2 | Rivela la pratica nascosta più vicina in un ambito a scelta e aggiunge 1 punto di lucidità. Se non ce ne sono, dà solo la lucidità. Una volta per turno |

Una pratica rivelata resta visibile per tutta la partita e si adotta con 2 tempi.

**Riconversioni.** Costano 1 tempo ciascuna, e ognuna è possibile una volta per turno. Servono capitali sufficienti.

| Riconversione | Si spende | Si ottiene |
|---|---|---|
| Scuole e lezioni private | 6 E | 16 `inv`, subito |
| Ospitalità e donazioni | 6 E | 4 S, subito |
| Corsi, viaggi, collezioni | 6 E | 3 K, dopo 2 turni |
| Chiedere un favore | 6 S | 3 E, dopo 1 turno |
| Farsi raccomandare | 8 S | +8 a Q per i 2 turni successivi |
| Consulenze | nessun capitale | `3·K/100` E, subito. La cultura incorporata si usa, non si cede |

Nessuna catena di riconversioni che spendono capitale deve restituirne più di quanto ne è stato speso. Va verificato con un test. Le consulenze sono escluse, perché il loro limite è il tempo.

### 4.7 Lucidità

La lucidità sblocca informazioni, non vantaggi numerici.

| Punti | Che cosa diventa visibile |
|---|---|
| 0 | Capitali, reddito, etichette delle pratiche, prestigio come «alto, medio, basso» |
| 1 | Diffusione e valore distintivo di ogni pratica visibile, con andamento nel tempo |
| 2 | Valore corrente dei titoli e suo andamento |
| 3 | Il punto dell'habitus sulla mappa sociale |

Dalla seconda partita sullo stesso dispositivo tutto è visibile dall'inizio, tranne le pratiche nascoste, che ora vengono contate («4 pratiche fuori dalla tua vista»).

### 4.8 Famiglie simulate

A ogni turno ciascuna famiglia non giocata:

1. Spende tutto il tempo in azioni di base estratte a caso, con pesi: lavoro = peso E del campo; cultura = peso K + 0,1; relazioni = peso S; figli = 0,3. Vale lo stesso rendimento decrescente.
2. Con probabilità 0,35 riconsidera un ambito a caso. Tra le pratiche attive, acquistabili e non nascoste sceglie con probabilità proporzionale a `exp(−6·d + 8·D)`.

Non cambia campo e non usa riconversioni, eventi o Socioanalisi. Questo stesso comportamento si chiama **pilota automatico** e serve anche al bilancio finale.

### 4.9 Ordine di risoluzione del turno

1. Incrementare il turno. Attivare l'eventuale avanguardia.
2. Applicare gli effetti ritardati in scadenza e l'evento.
3. Applicare le azioni di tutte le famiglie, usando valori distintivi e ranghi del turno precedente.
4. Per ogni famiglia, nell'ordine:
   - `E += reddito − 1,5 − 0,115·E − 0,35·(somma dei costi c delle sei pratiche)`
   - `K += Σ [0,7 · pK/100 · (0,4 + 0,6·max(0, 1 − d/0,42))] − 0,045·K`, sommando sulle sei pratiche
   - prestigio = media dei sei valori D; `S += 6·prestigio + 0,8 − 0,06·S`
   - limitare E, K, S a 0-100
   - `hE += 0,06·(E − hE)` e `hK += 0,06·(K − hK)`
5. Eseguire il passaggio di generazione per le famiglie con `(turno + fase) mod 10 = 0`.
6. Aggiornare le pratiche seguite da almeno una famiglia, con le medie calcolate alla fine del turno precedente:
   - `L += 0,2·(media di V/100 di chi la segue − L)`
   - `pE += 0,10·(media di hE di chi la segue − pE)`, e lo stesso per pK con hK
7. Ricalcolare diffusione, valori distintivi, valore dei titoli, volumi e ranghi.

**Chiarimenti emersi nella tappa 2.** Al punto 4 il reddito, i valori distintivi e il prestigio usano i ranghi e i valori calcolati a inizio turno, gli stessi del punto 3 (la lettura opposta, con ranghi ricalcolati dopo le azioni, non è stata provata: con questa le tabelle del paragrafo 10 si riproducono). Al punto 6 i seguaci di una pratica sono quelli dopo i punti 1-3, mentre i valori di V e di habitus sono quelli di inizio turno. Chi cambia campo usa per il reddito del turno il rango stimato nel nuovo campo.

**Chiarimenti emersi nella tappa 6.** Le riconversioni si applicano prima delle azioni di base, nel punto 3, e si pagano con i capitali di inizio turno (un evento che costa capitale nello stesso turno può portare E o S sotto zero prima del limite del punto 4: lo scarto è al più pari al costo dell'evento). Un effetto ritardato «dopo n turni» scade al turno in cui si è fatta la riconversione più n, e si applica al punto 2. «+8 a Q per i 2 turni successivi» vale per la forza usata dal reddito dei due turni dopo quello in cui si chiede. L'evento del turno è deciso solo da seme, turno e stato della famiglia del giocatore, quindi l'interfaccia lo mostra prima delle scelte. Senza risposta l'evento passa senza effetti: lo impone l'interfaccia, non il motore. Il pilota automatico non incontra eventi, tranne nelle partite di controllo (paragrafo 7).

**Test 7 e raccomandazione.** Le riconversioni che scambiano capitale perdono tutte (scuole: al massimo 4 K da 6 E, ospitalità 4 S da 6 E, corsi 3 K da 6 E, favore 3 E da 6 S). La raccomandazione rende reddito e non capitale, e il rendimento dipende dal salto di rango: in media vale circa 3 E in due turni contro 8 S spesi, ma negli stati più sfavorevoli (soprattutto imprenditori, dove molte famiglie hanno forza simile) arriva fino a circa 16 E. Abbassare il bonus non risolve il caso peggiore, perché il salto dipende dalla densità e non dall'entità: con +2 il massimo resta intorno a 12. Per questo il reddito ricavabile dal bonus ha un tetto: al massimo 3 E per turno in più (`tettoReddito` in `config.js`), cioè 6 E in due turni contro 8 S spesi. Il rango resta quello con il bonus, ma il reddito non lo segue oltre il tetto. Il test 7 verifica così il caso peggiore, non solo la media. Il pilota automatico non usa la raccomandazione, quindi le tabelle del paragrafo 10 non cambiano.

Il punto 6 produce la divulgazione: quando una pratica attira famiglie di origine più bassa si fa più accessibile, si diffonde e perde valore, e chi la seguiva per primo si sposta altrove.

### 4.10 Passaggio di generazione

1. Punteggio scolastico: `0,55·K + 0,15·E + 0,30·min(100, inv) + rumore uniforme in [−8, +8)`.
2. Soglie per i livelli 1-4: 34, 50, 66, 82, ciascuna ridotta di `0,3 · turno`. La scuola si apre a tutti e i titoli si svalutano.
3. `T` diventa il numero di soglie raggiunte.
4. `E ×= 0,85`.
5. `K = 0,6·K + 0,25·min(100, inv)·(0,4 + 0,6·K/100)`, usando il K precedente.
6. `S ×= 0,7`, poi `inv = 0`.
7. `hE = 0,8·hE + 0,2·E` e `hK = 0,8·hK + 0,2·K`, con i nuovi valori.

La schermata del passaggio mostra che cosa si è trasmesso, che cosa si è perso e quanto vale oggi il titolo rispetto a quello del genitore.

## 5. Eventi

Dal turno 2, con probabilità 0,35 per turno, il giocatore riceve un evento con due o tre risposte. Lo stesso evento non torna nella stessa generazione. Gli eventi sono dati, non codice:

```js
{
  id: 'cena-dirigenti',
  titolo: 'Una cena importante',
  testo: 'Ti invitano a casa di persone che contano. A tavola si parla di una mostra che non hai visto.',
  condizioni: [{ campo: 'S', op: '>=', valore: 25 }],
  risposte: [
    { testo: 'Ascolti e fai domande', effetti: { S: 2 } },
    { testo: 'Improvvisi un parere', requisito: { campo: 'hK', op: '>=', valore: 50 },
      effetti: { S: 5 }, altrimenti: { S: -3 } },
    { testo: 'Resti a casa', effetti: { E: 1 } }
  ]
}
```

Se il requisito non è soddisfatto la risposta resta selezionabile, ma produce `altrimenti`. Non va segnalato prima. Gli effetti stanno tra −6 e +6 per capitale.

Servono almeno 16 eventi, almeno 2 accessibili a ogni origine fin dal turno 2. Otto spunti:

| Evento | Tensione |
|---|---|
| Una cena importante | Disinvoltura ereditata contro sforzo visibile |
| Il consiglio dell'insegnante | L'orientamento scolastico: «forse una scuola più pratica» |
| L'eredità della zia | Consumare, investire o convertire |
| Il collega raccomandato | Titolo contro relazioni |
| Il quartiere che cambia | La pratica locale diventa di moda |
| La colletta | Solidarietà e obblighi reciproci |
| Lo stage non pagato | Chi può permettersi di aspettare |
| La festa di laurea | Un titolo che vale meno di quanto prometteva |

## 6. Catalogo delle pratiche

Nomi provvisori, inventati per il gioco. L'associazione con le posizioni è una convenzione iniziale, non un dato: durante la partita posizioni e legittimità cambiano.

| Ambito | A | B | C | D | E | F, avanguardia |
|---|---|---|---|---|---|---|
| Cibo | Pranzo abbondante in famiglia | Piatti pronti e pizza del sabato | Grigliata con molti invitati | Cucina etnica fatta in casa | Ristorante rinomato | Fermentazioni e vini naturali |
| Musica | Canzoni alla radio | Festival in televisione | Grandi concerti negli stadi | Jazz e musica da camera | Prima all'opera | Elettronica sperimentale |
| Sport | Calcetto con gli amici | Palestra di zona | Moto e motori | Escursionismo | Vela e golf | Arrampicata su vie remote |
| Casa | Mobili solidi e pratici | Arredo in serie coordinato | Salotto importante e grande schermo | Libri ovunque e mobili usati | Antiquariato e architetto | Spazi quasi vuoti, pezzi d'autore |
| Vacanze | Dai parenti | Campeggio al mare | Villaggio tutto incluso | Città d'arte in treno | Casa di proprietà in montagna | Residenza in un borgo abbandonato |
| Cultura | Settimanali e cruciverba | Bestseller | Parchi a tema e grandi eventi | Saggi e cinema d'autore | Mostre su invito | Performance in spazi occupati |

Ogni pratica ha anche una frase per ciascuna etichetta di percezione. Esempio per «Prima all'opera»: naturale, «Ci andiamo da sempre»; non per noi, «Bella, ma non è roba per gente come noi».

## 7. Bilancio finale

### Scarto di traiettoria

La misura principale non è la posizione raggiunta, che favorirebbe chi parte meglio. È la differenza tra il rango finale e quello che ci si poteva attendere da quell'origine:

`scarto = r finale del giocatore − media di r in 20 partite di controllo`

Le partite di controllo usano la stessa società e la stessa origine, con il pilota automatico al posto del giocatore. Nelle 20 partite cambia solo il flusso casuale di quella famiglia, che incontra gli eventi e risponde a caso: senza eventi lo scarto premierebbe il solo fatto di averne avuti (corretto il 30 dicembre 2026). Si calcolano in un Web Worker, con indicatore di avanzamento.

| Scarto | Testo |
|---|---|
| oltre +0,15 | Traiettoria improbabile |
| da +0,05 a +0,15 | In ascesa |
| da −0,05 a +0,05 | Destino probabile |
| da −0,15 a −0,05 | In declino |
| sotto −0,15 | Caduta |

### Poste

La posta è ciò che la famiglia ritiene valga la pena inseguire. Si sceglie all'inizio e non dà vantaggi. Il bilancio dice se è stata raggiunta. Accanto a ogni posta, nella schermata «Nuova partita» appena si sceglie l'origine e poi nel pannello della famiglia, sono scritti in numeri il valore di partenza, quello attuale (durante la partita) e quello da raggiungere. Per «Ascesa» le partite di controllo si calcolano già allora, in secondo piano. Se il codice della società è vuoto, quello casuale si estrae all'apertura della schermata, così i numeri mostrati sono quelli della partita che comincia.

| Posta | Condizione al turno 30 |
|---|---|
| Ascesa | Rango finale almeno pari a quello della terza migliore delle 20 partite di controllo. Uno scarto fisso dalla media (prima era +0,10) era fuori portata per gli impiegati, le cui partite finiscono tutte vicine |
| Consacrazione | Rango nel campo di almeno 0,90 in Arte e cultura o in Scuola e istituzioni, senza contare una raccomandazione ancora attiva |
| Patrimonio | E tra i 30 più alti della società |
| Radicamento | S tra i 60 più alti, senza aver mai lasciato il campo di partenza |

### Rivelazioni

1. **Ciò che non vedevi.** L'elenco delle pratiche rimaste nascoste, con i turni in cui lo erano e chi le seguiva.
2. **La tua traiettoria** sulla mappa sociale, con il ritardo dell'habitus.
3. **Le mode che sono passate.** L'andamento delle sei avanguardie.
4. **Il valore dei titoli** di ciascuna generazione, alla consegna e alla fine.
5. **Rigioca questa società da un'altra origine.** Mantiene il seme. Al termine un confronto affianca le due partite: pratiche visibili, tempo disponibile, rango e scarto.

## 8. Interfaccia

Tre aree su schermo largo, disposte con la griglia di Carbon. Su telefono diventano schede con navigazione in basso.

| Area | Contenuto |
|---|---|
| Famiglia, a sinistra | Origine, posta e codice della società scelti all'inizio, un pulsante che apre i dati della società (famiglie per origine con le medie dei capitali, distribuzione dei capitali, famiglie per campo; niente sulle pratiche né sul valore dei titoli), capitali con variazione dell'ultimo turno, titolo, campo e rango nel campo, generazione, turno |
| Centro | Schede: **Turno** (azioni), **Stile di vita** (sei ambiti), **Società** (mappa), **Campi** |
| Cronaca, a destra | Riepilogo del turno in frasi, con le cause principali di ogni variazione |

Una barra fissa mostra i punti tempo rimasti, l'anteprima degli effetti certi e il pulsante «Concludi il turno». Le azioni del turno si possono annullare fino alla conferma. Se non è stato speso nessun punto tempo, il gioco chiede conferma prima di concludere; un secondo clic entro 0,7 secondi dal primo viene ignorato.

**Mappa sociale.** Grafico a dispersione delle 300 famiglie. In orizzontale `E − K`, con la cultura a sinistra e l'economia a destra. In verticale il volume V. Il giocatore ha un segno distinto, e la traiettoria è una linea.

**Cronaca.** Ogni variazione rilevante ha una causa leggibile. Esempio: «Le relazioni crescono: due delle tue abitudini sono ancora rare». Se la causa richiede lucidità non ancora ottenuta, la frase resta vaga: «Qualcosa nei tuoi gusti non fa più colpo».

**Altre schermate.** Inizio, nuova partita, evento (finestra di dialogo), passaggio di generazione, bilancio, glossario, informazioni.

**Stile.** Quello del sito: Carbon, IBM Plex Mono, sobrio, da rivista di sociologia più che da videogioco. Solo il tema chiaro, come nel resto del sito: niente tema scuro. Un colore stabile per ogni capitale, preso dai colori per la visualizzazione dei dati di Carbon e sempre accompagnato da etichetta o icona.

**Accessibilità.** Uso completo da tastiera, contrasto WCAG AA, nessuna informazione affidata solo al colore, alternativa testuale ai grafici, rispetto di `prefers-reduced-motion`. Funziona da 360 px di larghezza.

## 9. Architettura

### Contesto: una pagina del sito esistente

Il gioco non è un'applicazione a sé: è una pagina di `tonio.work`, cioè di questo repository (Vite, React 19, Carbon, IBM Plex Mono, SCSS, deploy su GitHub Pages con `.github/workflows/deploy.yml`).

- Indirizzo: `/posta`. Il router del sito (`src/router.js`) non cambia.
- Si aggiunge una voce a `PAGES` in `src/App.jsx` e una riga a `scripts/pages.js`, altrimenti il link diretto e il ricaricamento della pagina danno errore su GitHub Pages. Le due liste vanno tenute allineate, come dice il commento già presente nei file.
- La pagina si carica con `React.lazy` e `Suspense`: motore, grafici e testi finiscono in un blocco separato, e la home e le altre pagine non diventano più pesanti.
- Il sito e il gioco sono bilingui (italiano e inglese), con un prefisso di lingua nell'indirizzo: `/it/gioco`, `/en/game`. Il codice non contiene testi: stanno in `src/posta/testi/<lingua>/`.
- Le schermate del gioco sono uno stato dell'applicazione, non indirizzi. L'unico indirizzo nuovo è `/posta`.
- Il gioco non modifica gli stili globali del sito. I suoi stili stanno in `src/posta/posta.scss`, importato solo dalla pagina caricata in differita, con classi che iniziano per `posta-`.

### Dipendenze

Presenti nel progetto: `react` e `react-dom` 19.3, `@carbon/react`, `@carbon/icons-react`, `@ibm/plex-mono`, `sass`, `vite` 8, `@vitejs/plugin-react`.

Da aggiungere:

| Pacchetto | Uso |
|---|---|
| `@carbon/charts-react` (con `@carbon/charts` e `d3`, se richiesti come dipendenze) | Mappa sociale e andamenti |
| `zustand` | Stato dell'applicazione |
| `vitest` (sviluppo) | Test del motore e dello stato |

Le versioni non sono fissate in questo documento. Prima di installare, consultare la documentazione e npm, senza andare a memoria. Verifiche richieste nella tappa 1:

- `@carbon/charts-react` funziona con React 19 e con Vite 8, e non rompe il build del sito.
- Vitest richiede Node 22.12 o successivo. In locale c'è Node 24, mentre `deploy.yml` usa `node-version: 22`, che installa l'ultimo 22.x.
- ESLint e Prettier sono facoltativi (paragrafo 13).

Il progetto è JavaScript con commenti JSDoc, non TypeScript.

### Carbon in questo sito

- `src/index.scss` carica Carbon componente per componente, e il commento in cima dice di aggiungere lo stile di ogni componente nuovo. Per il gioco servono almeno: `button`, `tabs`, `modal`, `tile`, `data-table`, `structured-list`, `progress-bar`, `tag`, `notification`, `checkbox`, `radio-button`, `select`, `text-input`, `toggletip` (o `popover`) e `loading`. Si aggiungono solo quelli usati, e il loro stile va nel blocco che carica la pagina del gioco, non nella home.
- Il sito ha solo il tema chiaro (`white`), senza interruttore e senza tema scuro. Il gioco fa lo stesso, e i grafici usano lo stesso tema.
- L'unico carattere è IBM Plex Mono, già incluso nel progetto. Il gioco non carica altri caratteri.
- Layout: `Grid` e `Column` di Carbon, con le stesse breakpoint del sito.

Componenti:

| Esigenza | Componente |
|---|---|
| Schede Turno, Stile di vita, Società, Campi | `Tabs`, `TabList`, `TabPanels` |
| Su telefono, navigazione in basso | Barra propria in CSS, perché Carbon non ha un componente equivalente. Con `Tabs` per i contenuti. |
| Evento, passaggio di generazione | `Modal` |
| Avanzamento delle partite di controllo | `ProgressBar` |
| Alternativa testuale ai grafici | `DataTable` o `StructuredList` |
| Glossario, informazioni | `Accordion` |

### Mappa sociale e grafici

- Dispersione di 300 punti con `@carbon/charts-react`. Il giocatore ha un gruppo a sé con un simbolo diverso.
- La traiettoria è una linea che unisce le posizioni del giocatore turno per turno. Se il grafico non la disegna in modo leggibile, si usa un grafico SVG scritto a mano: sono 300 punti e una linea, quindi non è un costo alto. Il motore non cambia in nessun caso, perché fornisce solo i dati.
- I grafici sono sempre accompagnati da una tabella o da un riassunto in testo, come richiede il paragrafo 8.

### Cartelle

```text
src/
  posta/
    Posta.jsx         punto di ingresso della pagina, caricato con React.lazy
    posta.scss
    engine/           regole pure, senza React né accesso al DOM
      config.js       tutti i coefficienti
      rng.js          generatore casuale con seme
      init.js         creazione della società
      turno.js        ordine di risoluzione
      azioni.js  pratiche.js  campi.js  generazione.js  eventi.js
      bilancio.js
    data/             pratiche.js, eventi.js, origini.js, poste.js
    testi/            it.js, glossario.js
    store/            stato, salvataggio, migrazioni
    worker/           controllo.worker.js
    ui/               schermate/, componenti/
scripts/
  bilanciamento.mjs
  pages.js            esistente: aggiungere posta.html
```

I file di `engine/` sono moduli ES senza JSX né accesso al DOM, per poter essere eseguiti anche da Node (script di bilanciamento) e da Vitest.

### Regole del codice

1. Il motore è una funzione pura: `risolviTurno(stato, scelte) → { stato, cronaca }`. Non modifica gli argomenti e non usa `Math.random` o `Date`.
2. Lo stato è serializzabile in JSON.
3. La casualità deriva dal seme. Ogni famiglia ha un flusso proprio, ricavato da seme, turno e identificativo, così le scelte del giocatore non spostano i numeri estratti dalle altre.
4. Stesso seme e stesse scelte danno sempre lo stesso risultato.
5. Il motore decide che cosa è visibile. `vistaGiocatore(stato)` esclude le pratiche nascoste, e l'interfaccia legge solo da lì.
6. Nessun testo in italiano dentro `engine/`: la cronaca restituisce chiavi e parametri.
7. Il codice del gioco non importa nulla dalle pagine del sito e le pagine del sito non importano nulla dal gioco, tranne il punto di ingresso caricato in differita.

### Salvataggio

- Salvataggio automatico in `localStorage` dopo ogni turno, con un campo `versione` e funzioni di migrazione. Le chiavi iniziano per `posta:`, perché il dominio è condiviso con il resto del sito.
- Una partita in corso, più l'archivio delle ultime 10 concluse, ridotte ai dati necessari per il confronto.
- Esportazione e importazione come file JSON, con validazione. Un file non valido produce un messaggio e non altera i dati presenti.
- Se `localStorage` non è disponibile il gioco funziona e avvisa che la partita non verrà conservata.

### Pubblicazione

Nessun nuovo workflow e nessun `base` da impostare: il sito è già pubblicato alla radice di `tonio.work` e `deploy.yml` costruisce tutto. Si interviene così:

- `npm run build` esegue già `scripts/pages.js`: aggiungere `posta.html` all'elenco, con il titolo della pagina.
- Aggiungere a `package.json` gli script `test` (Vitest) e `bilanciamento`.
- Nel job `build` di `deploy.yml`, prima di `npm run build`, aggiungere `npm test -- --run`, così un motore che non passa i test non viene pubblicato.
- Se si introduce ESLint, aggiungere anche `npm run lint` nello stesso punto.

## 10. Bilanciamento

Le regole dei paragrafi 4.2-4.6 e 4.8-4.10 sono state provate con un prototipo usa e getta del motore. I valori sotto sono quelli ottenuti e servono da riferimento.

**Non sono stati provati:** eventi, Socioanalisi, tutte le riconversioni tranne «Scuole e lezioni private», e l'effetto del cambio di campo a partita avviata. I loro numeri sono un punto di partenza da tarare.

### Società con il solo pilota automatico

Medie su 20 società al turno 30.

| Origine | E | K | S | T | Rango iniziale | Rango finale | Pratiche nascoste all'inizio, su 30 |
|---|---|---|---|---|---|---|---|
| Operai | 21 | 24 | 28 | 1,1 | 0,22 | 0,26 | 12,4 |
| Impiegati | 30 | 45 | 26 | 2,2 | 0,59 | 0,64 | 10,6 |
| Commercianti | 37 | 28 | 37 | 1,5 | 0,74 | 0,57 | 11,1 |
| Insegnanti | 44 | 79 | 43 | 3,7 | 0,86 | 0,87 | 4,4 |
| Imprenditori | 78 | 42 | 57 | 2,7 | 0,95 | 0,88 | 1,5 |

- Correlazione tra rango iniziale e finale: 0,81.
- Valore finale dei titoli di livello 1-4: 5, 45, 77, 92. All'inizio il livello 1 valeva circa 45 e il livello 2 circa 82.
- La prima avanguardia passa dal 2,9% all'8,7% di diffusione tra il turno 5 e il 30, e il suo valore distintivo scende da 0,54 a 0,39.

### Strategie del giocatore

Rango finale medio su 40 società. Le strategie sono quelle di `src/posta/engine/strategie.js` e i valori sono quelli misurati dal motore (`npm run bilanciamento`). Nella tappa 2 la definizione delle strategie del prototipo non era disponibile, e le ho riscritte: i valori che questo paragrafo riportava prima non sono confrontabili e sono stati sostituiti.

| Origine | Pilota automatico | Equilibrio tra le quattro azioni | Tutto su cultura e figli | Inseguire la distinzione | Solo lavoro |
|---|---|---|---|---|---|
| Operai | 0,34 | 0,49 | 0,49 | 0,19 | 0,02 |
| Impiegati | 0,79 | 0,56 | 0,81 | 0,51 | 0,11 |
| Commercianti | 0,66 | 0,67 | 0,60 | 0,59 | 0,26 |
| Insegnanti | 0,89 | 0,88 | 0,88 | 0,87 | 0,43 |
| Imprenditori | 0,91 | 0,94 | 0,81 | 0,93 | 0,67 |

- **Pilota automatico:** la famiglia si comporta come una simulata.
- **Equilibrio:** il tempo si divide in parti uguali tra le quattro azioni di base.
- **Tutto su cultura e figli:** al primo turno passa al campo Scuola e istituzioni, poi tutto il tempo va a cultura e figli.
- **Inseguire la distinzione:** ogni turno adotta la pratica visibile con il valore distintivo più alto, se supera quella attuale di almeno 0,05, e divide il resto del tempo in parti uguali.
- **Solo lavoro:** tutto il tempo va al lavoro.

Nessuna di queste strategie è la migliore per tutte le origini, ed è una proprietà da conservare: la migliore è cultura e figli per operai e impiegati, l'equilibrio per commercianti e imprenditori, il pilota automatico per gli insegnanti. Gli insegnanti hanno poco margine, con tutte le strategie tra 0,87 e 0,89 salvo il solo lavoro: se nelle prove risultano noiosi, vanno ritoccati per primi.

### Script

`npm run bilanciamento` riproduce le due tabelle. Va rieseguito dopo ogni modifica a `src/posta/engine/config.js`, e le modifiche vanno annotate con il motivo.

## 11. Verifiche

### Test automatici del motore

1. Stesso seme e stesse scelte producono lo stesso stato finale.
2. Salvare e ricaricare a metà partita non cambia il risultato.
3. E, K, S, hE e hK restano sempre finiti e tra 0 e 100.
4. Aumentando la quota di famiglie con titolo pari o superiore a `t`, `valT(t)` cala.
5. Una pratica oltre il 25% di diffusione ha valore distintivo 0.
6. `vistaGiocatore` non contiene mai una pratica nascosta, né il suo nome o il suo numero, nella prima partita.
7. Nessuna catena di riconversioni, consulenze escluse, restituisce più capitale di quanto ne è stato speso.
8. Il tempo speso non supera mai quello disponibile.
9. Su 20 semi, con il solo pilota automatico: correlazione tra ranghi iniziali e finali tra 0,72 e 0,88; rango finale medio degli operai sotto 0,35 e degli imprenditori sopra 0,78.
10. Su 20 semi, il valore distintivo medio della prima avanguardia al turno 30 è inferiore a quello del turno 5.

### Criteri di accettazione

- Una partita completa si gioca dall'inizio al bilancio senza errori in console, per tutte e cinque le origini.
- Ricaricando la pagina si riprende dallo stesso turno.
- Rigiocando la stessa società da un'altra origine, il bilancio mostra il confronto.
- La risoluzione di un turno non blocca visibilmente l'interfaccia (obiettivo: sotto 100 ms). Nel prototipo 30 turni hanno richiesto circa 70 ms in Node.
- Dopo il caricamento non parte alcuna richiesta di rete oltre ai file del sito, compreso `/versione.json`, che serve a segnalare una nuova versione. In fondo alla pagina del gioco ci sono il numero di versione, senza data, e l'elenco delle novità. I caratteri tipografici sono quelli già inclusi.
- Aprendo direttamente `https://tonio.work/posta`, e ricaricando la pagina, si arriva al gioco.
- Home, Guida e Contact funzionano come prima, e il blocco di codice caricato dalla home non cresce in modo significativo: il gioco sta in un blocco separato.
- Il sito ha solo il tema chiaro, e il gioco lo usa.

## 12. Piano di sviluppo

Una tappa alla volta. Ognuna termina con test superati (e lint, se presente) e un commit.

| Tappa | Contenuto | Completa quando |
|---|---|---|
| 1. Base | Dipendenze, verifica di `@carbon/charts-react` con React 19, pagina `/posta` caricata in differita con titolo, voce di menu, `posta.html` in `scripts/pages.js`, Vitest, test nel workflow, `CLAUDE.md` con le regole dei paragrafi 2 e 9 | La pagina vuota con il titolo è raggiungibile in locale e dopo il build, e il resto del sito non è cambiato |
| 2. Motore | Società, turno, generazioni, pilota automatico, script di bilanciamento | I test 1-5, 9 e 10 passano e le tabelle del paragrafo 10 sono riprodotte con scarti piccoli |
| 3. Partita minima | Nuova partita, azioni di base, cambio di pratica e di campo, cronaca, salvataggio | Si giocano 30 turni dall'interfaccia |
| 4. Percezione | Etichette, pratiche nascoste, Socioanalisi, lucidità | Il test 6 passa |
| 5. Mappa e campi | Mappa sociale, scheda Campi, andamenti | I grafici hanno un'alternativa testuale |
| 6. Riconversioni ed eventi | Riconversioni, 16 eventi | Il test 7 passa |
| 7. Bilancio | Partite di controllo, poste, rivelazioni, confronto tra origini | Si confrontano due partite sulla stessa società |
| 8. Rifinitura | Glossario, informazioni, telefono, accessibilità, taratura | Tutti i criteri del paragrafo 11 sono soddisfatti |

La tappa 2 viene prima dell'interfaccia perché, se la società simulata non si comporta bene, il resto non serve.

### Come avviare Claude Code

Il file sta in `spec/SPEC-github-game1.md`. Scrivere:

> Leggi spec/SPEC-github-game1.md per intero. Realizza solo la tappa 1 del paragrafo 12, poi fermati e dimmi che cosa hai fatto e come verificarlo. Se una regola è ambigua o due parti si contraddicono, chiedi prima di scegliere.

## 13. Decisioni aperte

Nessuna blocca l'inizio dei lavori.

1. **Titolo e indirizzo.** Deciso: «La posta in gioco», indirizzo `/posta`, etichetta nel menu «Gioco».
2. **Ambientazione.** Deciso: Italia contemporanea.
3. **Licenza.** Aperta: il repository non ne ha una. Proposta in discussione (codice e contenuti con licenze diverse), da scegliere prima di rendere pubblico il codice del gioco.
4. **ESLint e Prettier.** Deciso: non servono, né ora né nella tappa 8.
5. **Lingua.** Deciso: sito e gioco in italiano e inglese, indirizzi `/it/…` e `/en/…`; la scelta si ricorda nel browser.
