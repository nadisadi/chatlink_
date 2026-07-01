/* ============================================================
   ChatLink — Preloader Module
   Drives the 0–100% counter and loading bar, then fades out
   the overlay to reveal the website.
   ============================================================ */

export function initPreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;

  const counterEl = preloader.querySelector('[data-preloader-counter]');
  const barFill = preloader.querySelector('[data-preloader-bar]');

  let progress = 0;

  // Lock body scroll while loading
  document.body.classList.add('is-loading');

  const tick = setInterval(() => {
    // Increment by a random small step for a natural feel
    progress += Math.random() * 12 + 3;

    if (progress >= 100) {
      progress = 100;
      clearInterval(tick);
      finish();
    }

    const rounded = Math.floor(progress);
    if (counterEl) counterEl.textContent = rounded;

    if (barFill) barFill.style.width = rounded + '%';
  }, 130);

  function finish() {
    // Small pause at 100% before fading out
    setTimeout(() => {
      preloader.classList.add('is-hidden');
      document.body.classList.remove('is-loading');

      // Remove from DOM after the fade transition completes
      setTimeout(() => {
        preloader.remove();
      }, 700);
    }, 350);
  }
}
