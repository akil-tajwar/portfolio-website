// Tiny, dependency-free bridge so the Navbar can scroll with Lenis
// (when active) or fall back to native smooth scrolling.
let lenis = null;
export const setLenis = (l) => { lenis = l; };

export function scrollToId(hash) {
  const id = (hash || "").replace(/^#/, "");
  const el = id ? document.getElementById(id) : null;
  if (lenis) {
    lenis.scrollTo(el || 0, { duration: 1.6, offset: 0 });
  } else if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

export function lockScroll(locked) {
  if (!lenis) return;
  locked ? lenis.stop() : lenis.start();
}
