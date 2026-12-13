// Shared page chrome: fixed header, mobile menu, footer.
import { animate, stagger } from 'motion';
import { C } from './content.js';
import { esc, list, $, $$, reduce, SPRING } from './util.js';

const current = (n, page) => (n.pages.includes(page) ? ' aria-current="page"' : '');

export function header(page) {
  return `
<a class="skip" href="#main">Vai al contenuto</a>
<header class="site-head">
  <div class="wrap">
    <div class="head-row">
      <a href="index.html" class="logo" aria-label="OTS, ${esc(C.home)}">OTS</a>
      <nav class="nav-center" aria-label="Principale">
        <ul class="nav-links">${list(C.nav, (n) => `<li><a href="${n.href}"${current(n, page)}>${esc(n.label)}</a></li>`)}</ul>
      </nav>
      <a href="${C.loginHref}" class="nav-login">${esc(C.navLogin)}</a>
      <button class="burger" aria-expanded="false" aria-controls="mnav" aria-label="${esc(C.menuOpen)}"><i></i><i></i><i></i></button>
    </div>
  </div>
</header>
<nav class="mnav" id="mnav" aria-label="Menu mobile" hidden>
  <ul>${list(C.nav, (n) => `<li><a href="${n.href}"${current(n, page)}>${esc(n.label)}</a></li>`)}</ul>
  <hr>
  <a href="${C.loginHref}" class="mnav-login">${esc(C.navLogin)}</a>
</nav>`;
}

export function footer() {
  const groups = C.menu.filter((g) => g.items);
  const singles = C.menu.filter((g) => !g.items);
  return `
<footer class="site-foot">
  <div class="wrap">
    <div class="foot-grid">
      <div class="foot-brand">
        <a href="index.html" class="logo">OTS</a>
        <p>${esc(C.heroKicker)}</p>
        <span>${esc(C.footContact)}</span>
      </div>
      ${list(groups, (g) => `
      <div class="foot-col">
        <a class="foot-h" href="${g.href}">${esc(g.label)}</a>
        ${list(g.items, (it) => `<a href="${it.href}">${esc(it.label)}</a>`)}
      </div>`)}
      <div class="foot-col">
        <span class="foot-h">OTS</span>
        ${list(singles, (g) => `<a href="${g.href}">${esc(g.label)}</a>`)}
        <a href="${C.loginHref}">${esc(C.navLogin)}</a>
      </div>
    </div>
    <div class="foot-base">
      <nav aria-label="Legale">${list(C.footLinks, (l) => `<a href="#">${esc(l)}</a>`)}</nav>
      <span>© ${new Date().getFullYear()} OTS. ${esc(C.rights)}</span>
    </div>
  </div>
</footer>`;
}

/*
  Header behaviour:
  - at the very top it is transparent over the hero (and stays so while scrolling down);
  - scrolling down past 100px hides it (translateY, 250ms ease in CSS);
  - scrolling up shows it at once with a solid dark background; back at the top it turns transparent again;
  - movements under 8px are ignored; it never hides while the mobile menu is open
    or while keyboard focus is inside it.
*/
export function setupHeader() {
  const head = $('.site-head');
  const burger = $('.burger');
  const menu = $('#mnav');
  const HIDE_AFTER = 100;
  const MIN_DELTA = 8;
  let lastY = window.scrollY;
  let ticking = false;
  let menuOpen = false;

  const setHidden = (on) => head.classList.toggle('is-hidden', on && !menuOpen);

  const update = () => {
    ticking = false;
    const y = Math.max(0, window.scrollY);
    // Back at the very top: transparent again over the hero.
    if (y === 0 && !menuOpen) { head.classList.remove('is-solid'); setHidden(false); lastY = 0; return; }
    const delta = y - lastY;
    if (Math.abs(delta) < MIN_DELTA) return; // keep lastY so slow scrolls still add up
    if (delta > 0 && y > HIDE_AFTER) setHidden(true);
    else if (delta < 0) { setHidden(false); head.classList.add('is-solid'); }
    lastY = y;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();

  head.addEventListener('focusin', () => setHidden(false));

  /* Mobile menu */
  const openMenu = () => {
    menuOpen = true;
    menu.hidden = false;
    burger.setAttribute('aria-expanded', 'true');
    burger.setAttribute('aria-label', C.menuClose);
    document.body.classList.add('menu-open');
    head.classList.remove('is-hidden');
    head.classList.add('is-solid');
    if (!reduce) {
      animate(menu, { opacity: [0, 1] }, { duration: 0.2, ease: 'easeOut' });
      animate($$('li, hr, .mnav-login', menu), { y: [24, 0], opacity: [0, 1] }, { delay: stagger(0.05, { startDelay: 0.05 }), ...SPRING });
    }
  };
  const closeMenu = (focusBurger = false) => {
    menuOpen = false;
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', C.menuOpen);
    document.body.classList.remove('menu-open');
    head.classList.toggle('is-solid', window.scrollY > 0);
    menu.hidden = true;
    if (focusBurger) burger.focus();
  };
  burger.addEventListener('click', () => (menuOpen ? closeMenu() : openMenu()));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menuOpen) closeMenu(true); });
  $$('a', menu).forEach((a) => a.addEventListener('click', () => closeMenu()));
  // Leaving the mobile layout with the menu open (rotation, resize): close it.
  window.matchMedia('(min-width: 761px)').addEventListener('change', (e) => { if (e.matches && menuOpen) closeMenu(); });
}
