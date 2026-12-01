import { useEffect } from 'react';

const SITE = 'AURELE';
const DEFAULT_TITLE = 'AURELE — Luxury Smart Hardware';

function setMeta(attr, key, value) {
  if (!value) return;
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', value);
}

/**
 * Sets the browser tab title (suffixed with the brand) and, when given, the
 * page description plus matching Open Graph / Twitter tags for link previews.
 * Defaults for the share image live in index.html.
 */
export default function usePageTitle(title, description) {
  useEffect(() => {
    const full = title ? `${title} | ${SITE}` : DEFAULT_TITLE;
    document.title = full;
    setMeta('property', 'og:title', full);
    setMeta('name', 'twitter:title', full);
    setMeta('property', 'og:url', window.location.href);
    if (description) {
      setMeta('name', 'description', description);
      setMeta('property', 'og:description', description);
      setMeta('name', 'twitter:description', description);
    }
  }, [title, description]);
}
