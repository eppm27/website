import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

// jsdom has no layout engine, so give it quiet stand-ins for the browser features the site uses.
// Tests run as if the visitor prefers reduced motion: animations finish instantly.
window.matchMedia = (query) => ({
  matches: query.includes("prefers-reduced-motion"),
  media: query,
  onchange: null,
  addListener() {},
  removeListener() {},
  addEventListener() {},
  removeEventListener() {},
  dispatchEvent: () => false,
});

class Observer {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}
window.IntersectionObserver = Observer;
window.ResizeObserver = Observer;

window.scrollTo = () => {};
Element.prototype.scrollIntoView = function scrollIntoView() {};

// <dialog> methods jsdom doesn't implement.
HTMLDialogElement.prototype.showModal = vi.fn(function showModal() {
  this.setAttribute("open", "");
});
HTMLDialogElement.prototype.close = vi.fn(function close() {
  this.removeAttribute("open");
});

afterEach(() => {
  cleanup();
  localStorage.clear();
  sessionStorage.clear();
  window.history.replaceState({}, "", "/");
});
