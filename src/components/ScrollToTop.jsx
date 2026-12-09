import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Scroll to the hash target if present, otherwise to the top, on every navigation.
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) { el.scrollIntoView(); el.focus?.({ preventScroll: true }); return; }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}
