/* ============================================================
   ChatLink — Scroll Progress Bar Module
   A thin gradient bar fixed at the top of the page that fills
   as the user scrolls down. Uses requestAnimationFrame + a
   passive scroll listener for smooth 60fps performance.
   ============================================================ */

export function initScrollProgress() {
  const bar = document.getElementById('scrollProgress');
  if (!bar) return;

  // Accessibility: just fill the bar fully for reduced-motion users
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    bar.style.width = '100%';
    return;
  }

  let ticking = false;

  function update() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = `${progress}%`;
    ticking = false;
  }

  function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(update);
      ticking = true;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });

  // Set initial state
  update();
}
