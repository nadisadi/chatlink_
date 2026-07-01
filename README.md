# ChatLink Website

A secure messaging & calling app landing page — built with semantic HTML, modular CSS (design tokens), and ES module JavaScript. No build step required.

## Project Structure

```
Chatlink Website/
├── index.html                      # Single-page markup (references external CSS/JS)
├── README.md                       # This file
└── assets/
    ├── css/
    │   ├── main.css                # Entry point — @imports all modules in cascade order
    │   ├── styles.css              # (Legacy/original stylesheet — kept for reference)
    │   ├── variables/
    │   │   └── variables.css       # Design tokens: colors, typography, shadows, gradients, transitions
    │   ├── base/
    │   │   └── base.css            # Document resets & global element styling (html, body, .font-display)
    │   ├── components/
    │   │   ├── glass-buttons.css   # Glass surface, glow, gradient-text, primary & ghost buttons
    │   │   ├── phone-frame.css     # Device mockup styling for screenshot displays
    │   │   ├── cards.css           # Feature cards, pricing/testimonial cards, free-plan card
    │   │   └── faq-avatar.css       # FAQ accordion behavior & testimonial avatars
    │   ├── sections/
    │   │   └── sections.css        # Hero background, grid background, navbar active state
    │   └── utilities/
    │       └── utilities.css       # Scroll-reveal, float/pulse-ring/marquee animations, scrollbar
    └── js/
        ├── main.js                 # Orchestrator — imports & initializes all modules on DOM ready
        └── modules/
            ├── mobileMenu.js       # Toggles mobile nav open/closed; auto-closes on link tap
            ├── scrollReveal.js     # IntersectionObserver reveals `.reveal` elements in viewport
            ├── featureCards.js     # Tracks mouse position for radial spotlight hover effect
            ├── activeNav.js        # Highlights nav link matching the section in view on scroll
            └── smoothScroll.js      # Smooth in-page scrolling for anchor links
```

## How It Works

### CSS Architecture

[`main.css`](assets/css/main.css) is the single stylesheet linked from [`index.html`](index.html). It uses `@import` to pull in every module in the correct cascade order:

1. **Variables** — design tokens (`:root` custom properties) consumed by all other modules
2. **Base** — document-level resets
3. **Components** — reusable UI pieces
4. **Sections** — page-section styling
5. **Utilities** — animations, reveal states, scrollbar

All hardcoded values from the original inline `<style>` block have been extracted into reusable CSS custom properties (e.g. `--brand-500`, `--gradient-btn`, `--shadow-phone`), making the theme easy to adjust from one place.

### JavaScript Architecture

[`main.js`](assets/js/main.js) is loaded as an ES module (`<script type="module">`). It imports each feature module and runs them once the DOM is ready. Each module exports a single `init*()` function and is self-contained, so features can be added or removed independently.

## Running Locally

Because the project uses ES modules and CSS `@import`, it must be served over HTTP (not opened directly via `file://`). From the project root:

```bash
# Python 3
python3 -m http.server 8000

# or Node (if http-server is installed)
npx http-server -p 8000
```

Then visit `http://localhost:8000` in your browser.

## Tech Stack

- **HTML5** — semantic, single-page structure
- **CSS3** — custom properties, glassmorphism, modular `@import` cascade
- **Vanilla JS (ES Modules)** — no framework, no bundler
- **Tailwind CSS (CDN)** — utility classes used directly in markup
- **Fonts** — Inter & Space Grotesk via Fontsource CDN
