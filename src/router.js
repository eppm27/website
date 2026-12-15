import { useEffect, useState } from "react";

// A very small router: real paths via the History API, no library.
// Pages: "/" (home) and "/lab/<id>" (a lab report). Section links stay as "/#section".

const listeners = new Set();
const read = () => ({ path: window.location.pathname, hash: window.location.hash });

export const reportPath = (id) => `/lab/${id}`;

export const reportIdFrom = (path) => path.match(/^\/lab\/([\w-]+)\/?$/)?.[1] ?? null;

export function navigate(to, { replace = false } = {}) {
  window.history[replace ? "replaceState" : "pushState"]({}, "", to);
  listeners.forEach((listener) => listener());
}

export function useLocation() {
  const [location, setLocation] = useState(read);

  useEffect(() => {
    const update = () => setLocation(read());
    listeners.add(update);
    window.addEventListener("popstate", update);
    window.addEventListener("hashchange", update);
    return () => {
      listeners.delete(update);
      window.removeEventListener("popstate", update);
      window.removeEventListener("hashchange", update);
    };
  }, []);

  return location;
}

// Send clicks on links to another page of this site through navigate(), so the page doesn't reload.
// Same-page "#section" links are left to the browser.
export function onLinkClick(event) {
  if (event.defaultPrevented || event.button !== 0) return;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = event.target.closest?.("a[href]");
  if (!link || link.target || link.hasAttribute("download")) return;
  const url = new URL(link.href, window.location.href);
  if (url.origin !== window.location.origin) return;
  if (url.pathname === window.location.pathname) return;
  if (url.pathname !== "/" && !reportIdFrom(url.pathname)) return;
  event.preventDefault();
  navigate(url.pathname + url.hash);
}

// Old links used "#/lab/<id>"; move them to the real path.
export function upgradeOldHash() {
  const id = window.location.hash.match(/^#\/lab\/([\w-]+)/)?.[1];
  if (id) navigate(reportPath(id), { replace: true });
}
