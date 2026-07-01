/* ============================================================
   ChatLink — Scroll Reveal Module
   Reveals elements with the `.reveal` class as they enter
   the viewport using IntersectionObserver.

   Features:
   - Auto-staggered delays for sibling reveal elements (80ms)
   - Direction variants: reveal-left / -right / -scale / -blur
   - prefers-reduced-motion support (shows everything instantly)
   ============================================================ */

const STAGGER_MS = 80;

export function initScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal');
  if (!revealEls.length) return;

  // Accessibility: skip animations entirely for reduced-motion users
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    revealEls.forEach(el => el.classList.add('visible'));
    return;
  }

  // Auto-stagger: group reveal elements by their parent container,
  // then assign an incremental transition-delay to each sibling so
  // they cascade in one-by-one instead of all at once.
  const groups = new Map();
  revealEls.forEach(el => {
    const parent = el.parentElement;
    if (!parent) return;
    if (!groups.has(parent)) groups.set(parent, []);
    groups.get(parent).push(el);
  });
  groups.forEach(group => {
    group.forEach((el, i) => {
      el.style.setProperty('--reveal-delay', `${i * STAGGER_MS}ms`);
    });
  });

  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

  revealEls.forEach(el => io.observe(el));
}
