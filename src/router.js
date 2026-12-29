// Minimal client-side router: three pages do not need a library.
// Links change the URL with the History API, without reloading the page.
import { useEffect, useState } from 'react';

const NAVIGATE = 'navigate';

// '/posta/' and '/posta.html' (how GitHub Pages may serve it) both become '/posta'.
function normalize(pathname) {
  const path = pathname.replace(/\.html$/, '').replace(/\/+$/, '');
  if (path === '' || path === '/index') return '/';
  return path;
}

export function usePath() {
  const [path, setPath] = useState(() => normalize(window.location.pathname));

  useEffect(() => {
    const update = () => setPath(normalize(window.location.pathname));
    window.addEventListener('popstate', update);
    window.addEventListener(NAVIGATE, update);
    return () => {
      window.removeEventListener('popstate', update);
      window.removeEventListener(NAVIGATE, update);
    };
  }, []);

  return path;
}

export function navigate(to) {
  if (to !== window.location.pathname) {
    window.history.pushState(null, '', to);
    window.dispatchEvent(new Event(NAVIGATE));
  }
  window.scrollTo(0, 0);
}

// onClick for internal links: plain left clicks are handled here, while
// Ctrl/Cmd/Shift-click and middle click keep the browser's behaviour (new tab).
export function linkTo(to, after) {
  return (event) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    navigate(to);
    after?.();
  };
}
