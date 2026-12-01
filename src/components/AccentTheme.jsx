import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getDemoFromPath } from '../data/demosData';

/**
 * Puts a `theme-<demo id>` class on <html> for the current product route,
 * so each product gets its own accent palette (see index.css).
 */
export default function AccentTheme() {
  const { pathname } = useLocation();
  useEffect(() => {
    const root = document.documentElement;
    const cls = `theme-${getDemoFromPath(pathname).id}`;
    [...root.classList].filter((c) => c.startsWith('theme-')).forEach((c) => root.classList.remove(c));
    root.classList.add(cls);
  }, [pathname]);
  return null;
}
