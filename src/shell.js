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

// FOOTER: logo e riga → gruppi di link (titoli, poi link) → contatti → linea sottile → social e parte legale.
// Su telefono i gruppi di link sono a fisarmonica: il titolo diventa un bottone (Programmi ▾, OTS ▾); i contatti restano aperti.
const SOCIAL = {
  instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle class="dot" cx="17.2" cy="6.8" r="1.1"/>',
  tiktok: '<path d="M14 3.5v11a3.6 3.6 0 1 1-3.6-3.6"/><path d="M14 3.5c.5 2.6 2.3 4.3 5 4.6"/>'
};
const ext = (href) => (/^https?:/.test(href) ? ' target="_blank" rel="noopener"' : '');
export function footer() {
  const F = C.foot;
  const mail = C.contactMail;
  const groupLinks = (g) => [
    ...(g.programs ? C.programs.map((p) => ({ label: p.name, href: `${p.slug}.html` })) : []),
    ...g.links
  ];
  return `
<footer class="site-foot">
  <div class="wrap">
    <div class="ft-top">
      <div class="ft-brand">
        <a href="index.html" class="logo ft-logo" aria-label="OTS, ${esc(C.home)}">OTS</a>
        <p>${esc(F.tagline)}</p>
      </div>
      ${list(F.groups, (g, i) => `
      <div class="ft-group ft-acc">
        <h2 class="ft-h"><span class="ft-h-txt">${esc(g.title)}</span><button type="button" class="ft-toggle" aria-expanded="false" aria-controls="ft-g${i}">${esc(g.title)}<span class="ft-chev" aria-hidden="true"></span></button></h2>
        <div class="ft-panel" id="ft-g${i}"><ul class="ft-links">${list(groupLinks(g), (l) => `<li><a href="${l.href}">${esc(l.label)}</a></li>`)}</ul></div>
      </div>`)}
      <div class="ft-group ft-contact">
        <h2 class="ft-h">${esc(F.contactTitle)}</h2>
        <ul class="ft-links"><li><a href="${mail.includes('@') ? `mailto:${mail}` : '#'}">${esc(mail)}</a></li></ul>
        <p class="ft-note">${esc(F.contactNote)}</p>
      </div>
    </div>
    <div class="ft-base">
      <ul class="ft-social" aria-label="${esc(F.socialLabel)}">${list(F.social, (x) => `<li><a href="${x.href || '#'}"${ext(x.href)} aria-label="${esc(F.socialOn)} ${esc(x.name)}"><svg viewBox="0 0 24 24" aria-hidden="true">${SOCIAL[x.icon] || ''}</svg></a></li>`)}</ul>
      <div class="ft-legal">
        <p>© ${new Date().getFullYear()} OTS · ${esc(F.company)}</p>
        <nav aria-label="${esc(F.legalLabel)}">${list(F.legal, (l) => `<a href="${l.href}">${esc(l.label)}</a>`)}</nav>
      </div>
    </div>
  </div>
</footer>`;
}

// Fisarmonica del footer (si vede solo su telefono; su schermi più larghi i gruppi sono sempre aperti).
export function setupFooter() {
  $$('.ft-toggle').forEach((b) => b.addEventListener('click', () => {
    const on = b.getAttribute('aria-expanded') !== 'true';
    b.setAttribute('aria-expanded', String(on));
    b.closest('.ft-group').classList.toggle('is-open', on);
  }));
}

/*
  Header behaviour:
  - at the very top it is transparent over the hero (and stays so while scrolling down);
  - scrolling down past 100px hides it (translateY, 250ms ease in CSS);
  - scrolling up shows it at once with a solid dark background; back at the top it turns transparent again;
  - movements under 8px are ignored; it never hides while the mobile menu is open
    or while keyboard focus is inside it;
  - home: while the giant OTS docks into the logo (the first data-dock pixels, set by anim.js)
    it stays visible and transparent, then behaves as above.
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
    const dock = Number(head.dataset.dock) || 0;
    const delta = y - lastY;
    if (Math.abs(delta) < MIN_DELTA) return; // keep lastY so slow scrolls still add up
    if (delta > 0 && y > Math.max(HIDE_AFTER, dock)) setHidden(true);
    else if (delta < 0) { setHidden(false); head.classList.toggle('is-solid', y > dock); }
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
