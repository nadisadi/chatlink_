/* ============================================================
   ChatLink — Count-Up Number Module
   Animates numeric statistics from 0 up to their target value
   when they scroll into view. Driven by data attributes:

     data-count="50"   data-suffix="K+"   →  0K+ … 50K+
     data-count="4.8"  data-suffix="★"    →  0.0★ … 4.8★
     data-count="99.9" data-suffix="%"    →  0.0% … 99.9%

   Uses requestAnimationFrame with an easeOutExpo curve for a
   smooth, decelerating finish. Respects prefers-reduced-motion.
   ============================================================ */

const DURATION = 1800; // ms

export function initCountUp() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  // Accessibility: jump straight to the final value
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    counters.forEach(el => {
      el.textContent = formatTarget(el) + (el.dataset.suffix || '');
    });
    return;
  }

  // Reset to zero immediately (counters are below the fold, so no flash)
  counters.forEach(el => {
    el.textContent = '0' + (el.dataset.suffix || '');
  });

  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateCount(e.target);
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => io.observe(el));
}

function animateCount(el) {
  const target = parseFloat(el.dataset.count);
  if (isNaN(target)) return;

  const suffix = el.dataset.suffix || '';
  const decimals = (el.dataset.count.split('.')[1] || '').length;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / DURATION, 1);
    // easeOutExpo — fast start, gentle deceleration
    const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
    const current = target * eased;
    el.textContent = formatNumber(current, decimals) + suffix;
    if (progress < 1) {
      window.requestAnimationFrame(tick);
    }
  }

  window.requestAnimationFrame(tick);
}

function formatTarget(el) {
  const raw = el.dataset.count;
  const decimals = (raw.split('.')[1] || '').length;
  return formatNumber(parseFloat(raw), decimals);
}

function formatNumber(num, decimals) {
  return num.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  });
}
