/* ============================================================
   ChatLink — Feature Cards Module
   Tracks the mouse position over each feature card to drive
   the radial spotlight hover effect via CSS variables.
   ============================================================ */

export function initFeatureCards() {
  document.querySelectorAll('.feature-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });
}
