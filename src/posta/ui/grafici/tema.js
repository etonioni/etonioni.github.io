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

/** Chart theme: the site has only the light one. */
export const useTemaGrafici = () => 'white';

/** True when the person asked for less motion. */
export const useMovimentoRidotto = () => usaMedia('(prefers-reduced-motion: reduce)');
