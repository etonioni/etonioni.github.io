// Practices: six areas, six types each (spec 4.5 and 6). Names are provisional.
// Practice index = area * 6 + type (types A..E active from the start, F is the
// avant-garde that appears later).

export const AMBITI = ['cibo', 'musica', 'sport', 'casa', 'vacanze', 'cultura'];

/** Position (pE, pK) and cost c of each type. */
export const TIPI = [
  { id: 'A', pE: 12, pK: 10, c: 0.2 },
  { id: 'B', pE: 30, pK: 25, c: 0.5 },
  { id: 'C', pE: 50, pK: 20, c: 1.0 },
  { id: 'D', pE: 48, pK: 75, c: 0.8 },
  { id: 'E', pE: 82, pK: 48, c: 2.0 },
  { id: 'F', pE: 68, pK: 72, c: 1.2 },
];

export const NOMI = {
  cibo: [
    'Pranzo abbondante in famiglia', 'Piatti pronti e pizza del sabato', 'Grigliata con molti invitati',
    'Cucina etnica fatta in casa', 'Ristorante rinomato', 'Fermentazioni e vini naturali',
  ],
  musica: [
    'Canzoni alla radio', 'Festival in televisione', 'Grandi concerti negli stadi',
    'Jazz e musica da camera', 'Prima all\u2019opera', 'Elettronica sperimentale',
  ],
  sport: [
    'Calcetto con gli amici', 'Palestra di zona', 'Moto e motori',
    'Escursionismo', 'Vela e golf', 'Arrampicata su vie remote',
  ],
  casa: [
    'Mobili solidi e pratici', 'Arredo in serie coordinato', 'Salotto importante e grande schermo',
    'Libri ovunque e mobili usati', 'Antiquariato e architetto', 'Spazi quasi vuoti, pezzi d\u2019autore',
  ],
  vacanze: [
    'Dai parenti', 'Campeggio al mare', 'Villaggio tutto incluso',
    'Citt\u00e0 d\u2019arte in treno', 'Casa di propriet\u00e0 in montagna', 'Residenza in un borgo abbandonato',
  ],
  cultura: [
    'Settimanali e cruciverba', 'Bestseller', 'Parchi a tema e grandi eventi',
    'Saggi e cinema d\u2019autore', 'Mostre su invito', 'Performance in spazi occupati',
  ],
};
