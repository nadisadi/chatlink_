/* ============================================================
   ChatLink — Navbar Scroll State Module
   Toggles a `scrolled` class on the navbar so it is fully
   transparent (no bg, no blur) at the top of the page and
   reveals the glass surface + blur only once the user scrolls.

   Uses a passive scroll listener + requestAnimationFrame for
   smooth, performant 60fps updates.
   ============================================================ */

const SCROLL_THRESHOLD = 24; // px — small tolerance so it doesn't flicker

export function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  let ticking = false;

  function update() {
    if (window.scrollY > SCROLL_THRESHOLD) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    ticking = false;
  }

  function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(update);
      ticking = true;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  update();
}
