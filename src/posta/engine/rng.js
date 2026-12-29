// Seeded random numbers. Every family has its own stream, derived from the seed,
// the turn and its id, so what the player does never shifts the numbers drawn
// by the other families. No Math.random in the engine.

function xmur3(str) {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return () => {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return (h ^= h >>> 16) >>> 0;
  };
}

function sfc32(a, b, c, d) {
  return () => {
    a >>>= 0;
    b >>>= 0;
    c >>>= 0;
    d >>>= 0;
    let t = (a + b) | 0;
    a = b ^ (b >>> 9);
    b = (c + (c << 3)) | 0;
    c = (c << 21) | (c >>> 11);
    d = (d + 1) | 0;
    t = (t + d) | 0;
    c = (c + t) | 0;
    return (t >>> 0) / 4294967296;
  };
}

/**
 * @param {string} chiave any string: the same key always gives the same stream.
 */
export function creaRng(chiave) {
  const seed = xmur3(chiave);
  const next = sfc32(seed(), seed(), seed(), seed());
  for (let i = 0; i < 12; i++) next();
  return {
    /** Uniform in [0, 1). */
    u: next,
    /** Integer in [0, n). */
    int: (n) => Math.floor(next() * n),
    /** Approximately normal noise, (u1+u2+u3-1.5) * 4/3 (spec 4.2). */
    n: () => (next() + next() + next() - 1.5) * (4 / 3),
    /** Index drawn with probability proportional to `pesi`. */
    pesata(pesi) {
      let totale = 0;
      for (const p of pesi) totale += p;
      let r = next() * totale;
      for (let i = 0; i < pesi.length; i++) {
        r -= pesi[i];
        if (r < 0) return i;
      }
      return pesi.length - 1;
    },
  };
}
