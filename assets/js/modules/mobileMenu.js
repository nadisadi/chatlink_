/* ============================================================
   ChatLink — Mobile Menu Module
   Controls the full-screen overlay menu: opens with a smooth
   slide-down animation, closes on CLOSE button / link tap / ESC,
   and locks body scroll while open.
   ============================================================ */

export function initMobileMenu() {
  const menuBtn = document.getElementById('menuBtn');
  const menuClose = document.getElementById('menuClose');
  const mobileMenu = document.getElementById('mobileMenu');

  if (!menuBtn || !mobileMenu) return;

  const links = mobileMenu.querySelectorAll('a');

  /** Open the fullscreen overlay */
  function openMenu() {
    mobileMenu.classList.add('is-open');
    document.body.classList.add('menu-open');
  }

  /** Close the fullscreen overlay */
  function closeMenu() {
    mobileMenu.classList.remove('is-open');
    document.body.classList.remove('menu-open');
  }

  /** Toggle based on current state */
  function toggleMenu() {
    if (mobileMenu.classList.contains('is-open')) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  // Open via the navbar MENU button
  menuBtn.addEventListener('click', toggleMenu);

  // Close via the CLOSE button
  if (menuClose) {
    menuClose.addEventListener('click', closeMenu);
  }

  // Close when any link inside the menu is tapped
  links.forEach(link => link.addEventListener('click', closeMenu));

  // Close on ESC key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
      closeMenu();
    }
  });
}
