// One sentence per practice and per label, in the voice of the family: how a
// practice feels from where the family stands. They describe distance, they do
// not judge: no taste and no class is ridiculed (spec 2, constraint 2).
// Order inside each area: types A, B, C, D, E, F (as in data/pratiche.js).
// n = naturale, u = non per noi (towards the top), s = sotto di noi.
import { AMBITI, NOMI } from '../data/pratiche.js';

const FRASI = {
  cibo: [
    { n: 'La domenica si mangia tutti insieme, da sempre.', u: 'Tanto tempo a tavola, per noi, sarebbe un lusso.', s: 'Ci siamo lasciati alle spalle quelle tavolate.' },
    { n: 'Comodo, veloce, e il sabato \u00e8 sacro.', u: 'Ci sembra una comodit\u00e0 che non fa per noi.', s: 'Non \u00e8 pi\u00f9 il nostro modo di mangiare.' },
    { n: 'Si invita mezzo quartiere, come sempre.', u: 'Una festa cos\u00ec grande ci metterebbe in soggezione.', s: 'Ormai riceviamo in un altro modo.' },
    { n: 'Provare sapori nuovi \u00e8 la nostra curiosit\u00e0.', u: 'Non sapremmo da dove cominciare con quegli ingredienti.', s: 'Ormai ci sembra una moda che non ci riguarda.' },
    { n: 'Ci andiamo da sempre.', u: 'Un posto cos\u00ec non sapremmo come affrontarlo.', s: 'Un conto salato per un piatto piccolo: non ci interessa pi\u00f9.' },
    { n: '\u00c8 l\u2019ultima nostra passione.', u: 'Un gusto che gli altri sembrano capire e noi no.', s: 'Ci sembra una complicazione inutile.' },
  ],
  musica: [
    { n: 'La radio accesa in cucina, tutto il giorno.', u: 'Non sappiamo che musica ci si aspetti da noi.', s: 'Ormai ascoltiamo altro.' },
    { n: 'La serata del festival la guardiamo tutti.', u: 'Ci piacerebbe, ma ci sentiremmo fuori posto.', s: 'Quelle canzoni non ci dicono pi\u00f9 niente.' },
    { n: 'Il concerto dell\u2019anno, con tutti gli amici.', u: 'Una folla cos\u00ec grande ci intimorisce.', s: 'Troppa folla e troppo rumore per i nostri gusti.' },
    { n: 'Ascoltare con attenzione \u00e8 un piacere per noi.', u: 'Bella, ma non sappiamo da che parte prenderla.', s: 'Non \u00e8 pi\u00f9 il genere che cerchiamo.' },
    { n: 'Ci andiamo da sempre.', u: 'Bella, ma non \u00e8 roba per gente come noi.', s: 'Un rito che non ci appartiene pi\u00f9.' },
    { n: '\u00c8 quello che ascoltiamo adesso.', u: 'Un suono che non capiamo ancora.', s: 'Una novit\u00e0 che ci ha gi\u00e0 stancato.' },
  ],
  sport: [
    { n: 'Il gioved\u00ec sera si gioca, e si ride.', u: 'Uno sport cos\u00ec organizzato non \u00e8 per noi.', s: 'Non ci riconosciamo pi\u00f9 nel calcetto.' },
    { n: 'Due ore alla settimana, vicino a casa.', u: 'Un club cos\u00ec serio non fa per noi.', s: 'Per noi \u00e8 un\u2019abitudine superata.' },
    { n: 'La passione di famiglia: il rombo e il sabato in officina.', u: 'Costa troppo e ci sembra un mondo chiuso.', s: 'Ormai il motore non ci interessa pi\u00f9.' },
    { n: 'Camminare in silenzio \u00e8 il nostro modo di riposare.', u: 'Servono abitudini che non abbiamo ancora.', s: 'Troppa fatica per quello che ci d\u00e0.' },
    { n: 'I circoli li frequentiamo da sempre.', u: 'Un ambiente dove non sapremmo come comportarci.', s: 'Non \u00e8 pi\u00f9 il nostro modo di passare il tempo.' },
    { n: '\u00c8 la sfida che ci appassiona adesso.', u: 'Un mondo con regole che non conosciamo.', s: 'Una moda sportiva che non ci riguarda.' },
  ],
  casa: [
    { n: 'Una casa fatta per durare.', u: 'Una casa cos\u00ec curata non fa per noi.', s: 'Non ci somiglia pi\u00f9.' },
    { n: 'Tutto coordinato, tutto a posto.', u: 'Un arredamento cos\u00ec ci sembra pretenzioso.', s: 'Ci sembra una casa senza carattere.' },
    { n: 'Il salotto buono, dove si riceve.', u: 'Ci sembra una casa troppo importante per noi.', s: 'Troppa esibizione per i nostri gusti.' },
    { n: 'I libri sono il nostro arredamento.', u: 'Non sapremmo come sceglierli e disporli.', s: 'Non \u00e8 pi\u00f9 la nostra idea di casa.' },
    { n: 'Una casa pensata, pezzo per pezzo.', u: 'Un progetto cos\u00ec ci sembra fuori portata.', s: 'Troppo studiata per la vita di ogni giorno.' },
    { n: 'Pochi oggetti, scelti con cura.', u: 'Una casa che non sapremmo come abitare.', s: 'Un gusto che abbiamo gi\u00e0 superato.' },
  ],
  vacanze: [
    { n: 'Le ferie sono ritrovarsi tutti.', u: 'Una vacanza lontano da casa ci mette a disagio.', s: 'Non \u00e8 pi\u00f9 il modo in cui vogliamo staccare.' },
    { n: 'Tenda, ombrellone e gli stessi vicini ogni anno.', u: 'Un viaggio vero ci sembra fuori portata.', s: 'Non \u00e8 pi\u00f9 la vacanza che cerchiamo.' },
    { n: 'Si paga una volta e non si pensa a niente.', u: 'Ci sembra una vacanza da altri.', s: 'Troppo organizzata per noi.' },
    { n: 'Viaggiare per vedere e per imparare.', u: 'Non sapremmo come muoverci in quelle citt\u00e0.', s: 'Non \u00e8 pi\u00f9 il viaggio che vogliamo.' },
    { n: 'La casa in montagna \u00e8 di famiglia.', u: 'Una seconda casa \u00e8 un mondo che non \u00e8 il nostro.', s: 'Troppo legati a un posto solo.' },
    { n: 'Ricominciare da un posto dimenticato.', u: 'Un\u2019avventura che non ci sentiamo di affrontare.', s: 'Un\u2019idea romantica che ci ha gi\u00e0 stancato.' },
  ],
  cultura: [
    { n: 'Il cruciverba \u00e8 il nostro rituale.', u: 'Quelle letture non ci appartengono.', s: 'Non sono pi\u00f9 le nostre letture.' },
    { n: 'Leggiamo quello che leggono tutti.', u: 'Libri cos\u00ec difficili non sono per noi.', s: 'Ormai non ci basta pi\u00f9.' },
    { n: 'Le giornate fuori, con i bambini.', u: 'Un\u2019uscita cos\u00ec costosa ci mette in soggezione.', s: 'Troppa fila e troppa folla.' },
    { n: 'Leggere e discutere \u00e8 il nostro tempo libero.', u: 'Non sapremmo da dove cominciare.', s: 'Non ci interessa pi\u00f9.' },
    { n: 'Ci invitano da sempre.', u: 'Un invito che non sapremmo come ricambiare.', s: 'Un ambiente che non ci riguarda pi\u00f9.' },
    { n: '\u00c8 il posto dove stiamo bene.', u: 'Non capiamo ancora che cosa si cerchi l\u00ec.', s: 'Una scena che ci ha gi\u00e0 stancato.' },
  ],
};

const CHIAVI = { naturale: 'n', nonPerNoi: 'u', sotto: 's' };

/** Sentence for a practice (by name) and a label, or null. */
export function fraseDi(nome, etichetta) {
  const chiave = CHIAVI[etichetta];
  if (!chiave) return null;
  for (const ambito of AMBITI) {
    const t = NOMI[ambito].indexOf(nome);
    if (t >= 0) return FRASI[ambito][t][chiave];
  }
  return null;
}
