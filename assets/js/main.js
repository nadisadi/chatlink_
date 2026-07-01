/* ============================================================
   ChatLink — Main JavaScript (Entry Point)
   ------------------------------------------------------------
   Imports and initializes all feature modules once the DOM
   is ready. Each module is self-contained and reusable.
   ============================================================ */

import { initPreloader } from './modules/preloader.js';
import { initMobileMenu } from './modules/mobileMenu.js';
import { initScrollReveal } from './modules/scrollReveal.js';
import { initFeatureCards } from './modules/featureCards.js';
import { initActiveNav } from './modules/activeNav.js';
import { initSmoothScroll } from './modules/smoothScroll.js';
import { initScrollProgress } from './modules/scrollProgress.js';
import { initCountUp } from './modules/countUp.js';
import { initNavbarScroll } from './modules/navbarScroll.js';
import { initOrbit } from './modules/orbit.js';

function init() {
  initPreloader();
  initMobileMenu();
  initScrollReveal();
  initFeatureCards();
  initActiveNav();
  initSmoothScroll();
  initScrollProgress();
  initCountUp();
  initNavbarScroll();
  initOrbit();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
