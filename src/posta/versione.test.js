import { describe, expect, test } from 'vitest';
import { BUNDLE } from './testi/index.js';
import { VERSIONE, piuRecente, versioneNuova } from './versione.js';

describe('version', () => {
  test('the list of changes starts with the current version, newest first, in both languages', () => {
    const versioni = Object.values(BUNDLE).map((t) => t.novita.versioni.map((v) => v.versione));
    expect(versioni[0]).toEqual(versioni[1]);
    expect(versioni[0][0]).toBe(VERSIONE);
    versioni[0].slice(1).forEach((v, i) => expect(piuRecente(versioni[0][i], v)).toBe(true));
    for (const t of Object.values(BUNDLE)) for (const v of t.novita.versioni) expect(v.voci.length).toBeGreaterThan(0);
  });

  test('versions are compared as numbers', () => {
    expect(piuRecente('1.10', '1.9')).toBe(true);
    expect(piuRecente('2.0', '1.9')).toBe(true);
    expect(piuRecente('1.9', '1.9')).toBe(false);
    expect(piuRecente('1.9', '1.9.1')).toBe(false);
  });

  test('only a newer version is reported, and errors are silent', async () => {
    const risponde = (corpo, ok = true) => async () => ({ ok, json: async () => corpo });
    expect(await versioneNuova(risponde({ versione: '99.0' }))).toBe('99.0');
    expect(await versioneNuova(risponde({ versione: VERSIONE }))).toBeNull();
    expect(await versioneNuova(risponde({ versione: '0.1' }))).toBeNull();
    expect(await versioneNuova(risponde({ versione: 'x' }))).toBeNull();
    expect(await versioneNuova(risponde({}, false))).toBeNull();
    expect(await versioneNuova(async () => { throw new Error('offline'); })).toBeNull();
  });
});
