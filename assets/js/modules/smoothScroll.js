/* ============================================================
   ChatLink — Smooth Scroll Module
   ------------------------------------------------------------
   Two layers of smooth scrolling:

   1. Momentum-based wheel scrolling (desktop / mouse)
      Intercepts wheel events and animates the scroll position
      with a lerp (linear-interpolation) loop for a buttery,
      premium feel — no external libraries required.

   2. Anchor-link smooth scrolling
      Clicking any in-page anchor (#features, #faq, etc.)
      smoothly scrolls to the target with an offset so the
      fixed navbar doesn't overlap the section heading.

   Touch devices keep their native momentum scrolling — the
   custom wheel handler only activates for fine pointers
   (mouse). Respects prefers-reduced-motion.
   ============================================================ */

const LERP = 0.1;          // 0 = instant, 1 = no movement. ~0.1 feels premium
const NAV_OFFSET = 72;     // px — height of the fixed navbar

export function initSmoothScroll() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  initAnchorLinks(reduceMotion);

  // Momentum scroll only for mouse / fine pointers (not touch)
  const isTouch = window.matchMedia('(pointer: coarse)').matches;
  if (!isTouch && !reduceMotion) {
    initMomentumScroll();
  }
}

/* ---------- Momentum (wheel) scrolling ---------- */
function initMomentumScroll() {
  let target = window.scrollY;
  let current = window.scrollY;
  let rafId = null;

  function onWheel(e) {
    // Let the browser handle Ctrl+zoom and horizontal scroll
    if (e.ctrlKey) return;

    e.preventDefault();
    // Accumulate delta so fast trackpad swipes build momentum
    target += e.deltaY;
    // Clamp to document bounds
    const max = document.documentElement.scrollHeight - window.innerHeight;
    target = Math.max(0, Math.min(target, max));

    if (rafId === null) {
      rafId = window.requestAnimationFrame(tick);
    }
  }

  function tick() {
    current += (target - current) * LERP;

    // Snap when close enough to avoid infinite micro-animations
    if (Math.abs(target - current) < 0.5) {
      current = target;
      window.scrollTo(0, current);
      rafId = null;
      return;
    }

    window.scrollTo(0, current);
    rafId = window.requestAnimationFrame(tick);
  }

  // Keep target in sync if scroll changes from other sources
  // (anchor clicks, keyboard, resize, etc.)
  function sync() {
    target = window.scrollY;
    current = window.scrollY;
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  window.addEventListener('wheel', onWheel, { passive: false });
  window.addEventListener('keydown', (e) => {
    // Space / PageUp / PageDown / arrows — let native scroll, then sync
    if ([' ', 'PageUp', 'PageDown', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(e.key)) {
      window.requestAnimationFrame(sync);
    }
  });
  window.addEventListener('resize', sync);
  // Sync after anchor-link programmatic scrolls finish
  window.addEventListener('scroll', () => {
    if (rafId === null) sync();
  }, { passive: true });
}

/* ---------- Anchor-link smooth scrolling ---------- */
function initAnchorLinks(reduceMotion) {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId.length < 2) return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;

      if (reduceMotion) {
        window.scrollTo(0, top);
      } else {
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}
