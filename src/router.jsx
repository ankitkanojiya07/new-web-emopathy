// A small, dependency-free client-side router.
// Supports clean URLs (/about/), back/forward buttons and in-page anchors (/#guides).
import { createContext, useCallback, useContext, useEffect, useState } from 'react';

const RouterContext = createContext({ path: '/', navigate: () => {} });

export function normalizePath(path) {
  if (!path) return '/';
  let p = path.split('#')[0].split('?')[0];
  if (!p.startsWith('/')) p = '/' + p;
  if (p.length > 1 && !p.endsWith('/')) p += '/';
  return p;
}

function scrollToHash(hash, smooth = true) {
  if (!hash) return false;
  const el = document.getElementById(hash);
  if (!el) return false;
  el.scrollIntoView({ behavior: smooth ? 'smooth' : 'instant', block: 'start' });
  return true;
}

export function RouterProvider({ children }) {
  const [path, setPath] = useState(() => normalizePath(window.location.pathname));

  useEffect(() => {
    const onPop = () => setPath(normalizePath(window.location.pathname));
    const onHash = () => scrollToHash(window.location.hash.slice(1));
    window.addEventListener('popstate', onPop);
    window.addEventListener('hashchange', onHash);
    return () => {
      window.removeEventListener('popstate', onPop);
      window.removeEventListener('hashchange', onHash);
    };
  }, []);

  // On first load with a hash (e.g. shared link to /#faq), scroll to it once rendered.
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (!hash) return;
    requestAnimationFrame(() => scrollToHash(hash, false));
    // Scroll again once images and fonts have loaded and the page height is final.
    const onLoad = () => scrollToHash(hash, false);
    if (document.readyState === 'complete') setTimeout(onLoad, 150);
    else window.addEventListener('load', onLoad, { once: true });
    return () => window.removeEventListener('load', onLoad);
  }, []);

  const navigate = useCallback((to) => {
    const [rawPath, hash] = to.split('#');
    const nextPath = normalizePath(rawPath || window.location.pathname);
    const samePage = nextPath === normalizePath(window.location.pathname);
    const url = nextPath + (hash ? '#' + hash : '');

    if (samePage) {
      if (hash) {
        window.history.pushState({}, '', url);
        scrollToHash(hash);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    window.history.pushState({}, '', url);
    setPath(nextPath);
    // Wait for the new page to render, then scroll.
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (!scrollToHash(hash, false)) window.scrollTo({ top: 0, behavior: 'instant' });
      });
    });
  }, []);

  return <RouterContext.Provider value={{ path, navigate }}>{children}</RouterContext.Provider>;
}

export function useRouter() {
  return useContext(RouterContext);
}

/** Internal link. Use for any path on this site; external URLs should use <a>. */
export function Link({ to, onClick, children, ...rest }) {
  const { navigate } = useRouter();
  const handleClick = (e) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(to);
  };
  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
