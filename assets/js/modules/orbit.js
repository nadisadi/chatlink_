/* ============================================================
   Hero Orbit System — JS controller
   ------------------------------------------------------------
   • Pauses/resumes the CSS motion-path animation when the
     hero leaves/enters the viewport (performance + battery).
   • Adds a subtle 3D pointer parallax tilt to the orbit stage
     for a premium Apple-style depth feel.
   • Respects prefers-reduced-motion (no parallax, no playback
     toggling — CSS already disables the motion).
   ============================================================ */

export function initOrbit() {
  const stage = document.querySelector('[data-orbit-tilt]');
  if (!stage) return;

  const nodes = stage.querySelectorAll('.orbit-node');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. Viewport playback control ---------- */
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const playState = entry.isIntersecting ? 'running' : 'paused';
          nodes.forEach((n) => {
            n.style.animationPlayState = playState;
          });
        });
      },
      { threshold: 0.05 }
    );
    io.observe(stage);
  }

  /* ---------- 2. Pointer parallax tilt ---------- */
  if (reduceMotion || window.matchMedia('(pointer: coarse)').matches) return;

  const hero = stage.closest('section') || stage.parentElement;
  if (!hero) return;

  const MAX_TILT = 6; // degrees
  let rafId = null;
  let targetRx = 0;
  let targetRy = 0;
  let currentRx = 0;
  let currentRy = 0;

  const render = () => {
    // Smooth easing toward the target tilt
    currentRx += (targetRx - currentRx) * 0.08;
    currentRy += (targetRy - currentRy) * 0.08;
    stage.style.setProperty('--rx', `${currentRx.toFixed(2)}deg`);
    stage.style.setProperty('--ry', `${currentRy.toFixed(2)}deg`);

    if (Math.abs(targetRx - currentRx) > 0.01 || Math.abs(targetRy - currentRy) > 0.01) {
      rafId = requestAnimationFrame(render);
    } else {
      rafId = null;
    }
  };

  const onMove = (e) => {
    const rect = hero.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    // Normalised -1..1 from centre
    const nx = (e.clientX - cx) / (rect.width / 2);
    const ny = (e.clientY - cy) / (rect.height / 2);
    targetRy = nx * MAX_TILT;
    targetRx = -ny * MAX_TILT;
    if (rafId === null) rafId = requestAnimationFrame(render);
  };

  const onLeave = () => {
    targetRx = 0;
    targetRy = 0;
    if (rafId === null) rafId = requestAnimationFrame(render);
  };

  hero.addEventListener('mousemove', onMove, { passive: true });
  hero.addEventListener('mouseleave', onLeave, { passive: true });
}
