import { useEffect, useState } from 'react';

function usaMedia(query) {
  const [vale, setVale] = useState(() => globalThis.matchMedia?.(query).matches ?? false);
  useEffect(() => {
    const m = globalThis.matchMedia?.(query);
    if (!m) return undefined;
    const aggiorna = (e) => setVale(e.matches);
    m.addEventListener('change', aggiorna);
    return () => m.removeEventListener('change', aggiorna);
  }, [query]);
  return vale;
}

/** Chart theme that follows the system, like the rest of the site. */
export const useTemaGrafici = () => (usaMedia('(prefers-color-scheme: dark)') ? 'g100' : 'white');

/** True when the person asked for less motion. */
export const useMovimentoRidotto = () => usaMedia('(prefers-reduced-motion: reduce)');
