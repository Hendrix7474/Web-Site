// Page behaviour and motion. Every setup returns early when its section isn't on the page.
import { animate, scroll, inView, hover, press, stagger } from 'motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { C } from './content.js';
import { esc, list, $, $$, reduce, finePointer, SPRING, SNAPPY, EASE } from './util.js';

gsap.registerPlugin(ScrollTrigger);
const ROT = [-7, 5, -4, 8];

/*
  Home hero video. The text and the poster render first; the video file is only
  requested after the page has loaded (and never with "reduce motion" or Data Saver).
  Phones get the lighter file. The video pauses while the hero is off screen.
*/
// METODO (stile pannello nero): un principio alla volta è attivo — rosso nell'elenco, sua carta in cima al mazzo,
// sua riga sotto le carte. Si cambia toccando/passando sui titoli e scorrendo la pagina.
// Su schermi larghi il blocco resta fermo al centro mentre scorrono i 4 principi (come la vecchia sezione).
export function setupMethod() {
  const sec = $('.method');
  if (!sec) return;
  const P = C.method.principles;
  const body = $('.m-body', sec);
  const cards = $$('.m-cards .ph', sec);
  const btns = $$('.m-list button', sec);
  const desc = $('.m-desc', sec);
  const count = $('.m-count', sec);
  const n = cards.length;
  const pad = (k) => String(k).padStart(2, '0');
  const E = { duration: 0.4, ease: [0.33, 1, 0.68, 1] };
  let active = -1;

  const show = (i, instant = false) => {
    if (i === active) return;
    const prev = active;
    active = i;
    btns.forEach((b, j) => { b.setAttribute('aria-pressed', String(j === i)); b.parentElement.classList.toggle('is-on', j === i); });
    count.textContent = `${pad(i + 1)} / ${pad(n)}`;
    const opts = instant || reduce ? { duration: 0 } : SPRING;
    cards.forEach((c, j) => {
      const d = (j - i + n) % n;
      c.style.zIndex = String(n - d);
      animate(c, { rotate: d === 0 ? ROT[j] / 2 : ROT[j] + d * 3, x: d * 18, y: d * -14, scale: 1 - d * 0.06, opacity: d > 2 ? 0 : 1 - d * 0.25 }, opts);
    });
    if (!instant && !reduce && prev !== -1) {
      animate(cards[i], { y: [-60, 0] }, { type: 'spring', bounce: 0.45, visualDuration: 0.5 });
      animate(btns[i], { x: [-14, 0] }, SNAPPY);
    }
    desc.innerHTML = `<b>${esc(P[i].title)}</b>${esc(P[i].text)}`;
    if (!instant && !reduce) animate(desc, { opacity: [0, 1], y: [10, 0] }, { duration: 0.35, ease: EASE });
  };
  show(0, true);
  // si cambia voce solo cliccando/toccando un titolo (passarci sopra col mouse non la cambia)
  btns.forEach((b) => b.addEventListener('click', () => show(Number(b.dataset.i))));

  if (reduce) return; // movimento ridotto: tutto fermo, si cambia solo toccando i titoli

  // entrata: i titoli dei principi uno dopo l'altro (80ms), poi il mazzo di carte
  const items = btns.map((b) => b.parentElement);
  const vis = $('.m-visual', sec);
  [...items, vis].forEach((el) => { el.style.opacity = '0'; });
  inView(body, () => {
    animate(items, { opacity: [0, 1], y: [24, 0] }, { ...E, delay: stagger(0.08) });
    animate(vis, { opacity: [0, 1], y: [32, 0] }, { ...E, duration: 0.5, delay: 0.12 });
  }, { amount: 0.25 });

  // nastro che scorre (solo quando è sullo schermo)
  const loop = animate($('.m-track', sec), { x: ['0%', '-50%'] }, { duration: 28, ease: 'linear', repeat: Infinity });
  inView($('.m-marquee', sec), () => { loop.play(); return () => loop.pause(); });

  // Scendendo la prima volta il blocco si ferma e, scorrendo, si passa da un principio al successivo (1 → 4).
  // Finito il giro (o appena si torna su) il blocco si sblocca per sempre: la pagina scorre normale in tutte
  // e due le direzioni e resta acceso il principio a cui si era arrivati (si cambia solo toccando i titoli).
  let done = false;
  const pick = (st) => show(Math.min(n - 1, Math.floor(st.progress * n)));
  // toglie il blocco tenendo ferma la pagina sullo schermo (lo spazio che il blocco occupava sparisce)
  const release = (st) => {
    if (done) return;
    done = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      const dist = st.pin ? st.end - st.start : 0;
      const target = y >= st.end ? y - dist : y > st.start && st.pin ? st.start : y;
      st.kill();
      if (target !== y) window.scrollTo({ top: target, behavior: 'instant' });
      ScrollTrigger.refresh();
    });
  };
  // il blocco fermo: passato il quarto principio si sblocca appena la pagina smette di scorrere
  // (così non si interrompe lo scorrimento), oppure subito se si torna su
  const pinOnce = (vars) => {
    let maxP = 0;
    let waiting = false;
    const st = ScrollTrigger.create({
      ...vars,
      onUpdate: (self) => {
        if (done) return;
        maxP = Math.max(maxP, self.progress);
        if (waiting || (self.direction < 0 && maxP > 0.03)) { release(self); return; }
        pick(self);
      },
      onLeave: (self) => {
        show(n - 1);
        waiting = true;
        const onEnd = () => { ScrollTrigger.removeEventListener('scrollEnd', onEnd); release(self); };
        ScrollTrigger.addEventListener('scrollEnd', onEnd);
        requestAnimationFrame(() => { if (!ScrollTrigger.isScrolling()) onEnd(); });
      },
    });
    return st;
  };
  const mm = gsap.matchMedia();
  mm.add('(min-width: 961px)', () => {
    if (done) return;
    pinOnce({ trigger: body, start: 'center center', end: `+=${n * 55}%`, pin: body });
  });
  // telefono e tablet: come su computer il blocco (carte + elenco) si ferma sotto la barra in alto.
  // Mentre è fermo si vede solo la riga del principio attivo (le altre si chiudono), così tutto sta nello schermo.
  // Se lo schermo è troppo basso anche così, niente blocco: scendendo vale l'ultimo titolo che ha superato
  // metà schermo, e anche qui dopo il primo giro (o tornando su) la voce non cambia più scorrendo.
  mm.add('(max-width: 960px)', () => {
    const list = $('.m-list', sec);
    const headH = () => $('.site-head')?.offsetHeight || 64;
    const measure = () => {
      const h = Math.max(...items.map((li) => $('.m-li-tx', li).scrollHeight));
      list.style.setProperty('--tx-h', `${h}px`);
    };
    sec.classList.add('m-pin');
    measure();
    ScrollTrigger.addEventListener('refreshInit', measure);
    const cleanup = () => { ScrollTrigger.removeEventListener('refreshInit', measure); sec.classList.remove('m-pin'); };
    if (done) return cleanup;
    if (body.offsetHeight <= window.innerHeight - headH() - 16) {
      pinOnce({
        trigger: body, pin: body, anticipatePin: 1, invalidateOnRefresh: true,
        start: () => `top ${Math.max(headH() + 8, (window.innerHeight - body.offsetHeight) / 2)}px`,
        end: `+=${n * 50}%`,
      });
      return cleanup;
    }
    // schermo basso: niente blocco, tutte le righe visibili
    cleanup();
    let maxK = 0;
    const pickMobile = (self) => {
      if (done) return;
      const line = window.innerHeight * 0.55;
      let k = 0;
      items.forEach((li, i) => { if (li.getBoundingClientRect().top <= line) k = i; });
      if (self && self.direction < 0 && maxK > 0) { release(self); return; }
      maxK = Math.max(maxK, k);
      show(k);
    };
    ScrollTrigger.create({
      trigger: list, start: 'top 55%', end: 'bottom 55%',
      onUpdate: pickMobile,
      onLeave: (self) => { show(n - 1); release(self); },
    });
  });

  // timeline: la linea si disegna da sinistra a destra (dall'alto in basso su mobile), poi le fasi
  const tl = $('.m-steps', sec);
  if (tl) {
    const line = $('.m-line', tl);
    const steps = $$('.m-step', tl);
    const vertical = () => window.matchMedia('(max-width: 768px)').matches;
    line.style.transform = vertical() ? 'scaleY(0)' : 'scaleX(0)';
    steps.forEach((s) => { s.style.opacity = '0'; });
    inView(tl, () => {
      const v = vertical();
      animate(line, v ? { scaleY: [0, 1] } : { scaleX: [0, 1] }, { duration: 0.9, ease: [0.65, 0, 0.35, 1] });
      animate(steps, { opacity: [0, 1], [v ? 'x' : 'y']: [v ? -8 : 10, 0] }, { ...E, delay: stagger(0.9 / steps.length, { startDelay: 0.1 }) });
    }, { amount: 0.5 });
  }
}

// PROBLEMA: entra quando è sullo schermo. Titolo → tre punti (80ms l'uno dall'altro) → frase-ponte.
export function setupProblem() {
  const sec = $('.problem');
  if (!sec || reduce) return;
  const E = { duration: 0.45, ease: [0.33, 1, 0.68, 1] };
  const [w1, w2] = $$('.problem-title .pb-in', sec);
  const photo = $('.pb-photo', sec);
  const items = $$('.problem-list li', sec);
  const bridge = $('.problem-bridge', sec);
  [w1, w2, photo, ...items, bridge].forEach((el) => { el.style.opacity = '0'; });
  // entrata: "Ti alleni tanto." → la foto si inclina al suo posto → "Ma in campo…" sale → i tre punti (80ms) → frase-ponte
  inView(sec, () => {
    animate(w1, { opacity: [0, 1], x: [-40, 0] }, E);
    animate(photo, { opacity: [0, 1], y: [60, 0], rotate: [-8, 0] }, { type: 'spring', bounce: 0.3, visualDuration: 0.6, delay: 0.1 });
    animate(w2, { opacity: [0, 1], y: [40, 0] }, { ...E, delay: 0.25 });
    const t = 0.55;
    animate(items, { opacity: [0, 1], y: [16, 0] }, { ...E, duration: 0.4, delay: stagger(0.08, { startDelay: t }) });
    animate(bridge, { opacity: [0, 1], y: [16, 0] }, { ...E, duration: 0.4, delay: t + items.length * 0.08 + 0.12 });
  }, { amount: 0.3 });
  // mentre si scorre: le parole scivolano in direzioni opposte e la foto ruota appena (come la vecchia sezione)
  const st = { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: true };
  gsap.fromTo($('.pb-w1', sec), { xPercent: -5 }, { xPercent: 4, ease: 'none', scrollTrigger: st });
  gsap.fromTo($('.pb-w2', sec), { xPercent: 5 }, { xPercent: -3, ease: 'none', scrollTrigger: { ...st } });
  gsap.fromTo($('.pb-card', sec), { rotation: 4, y: 10 }, { rotation: 8, y: -10, ease: 'none', scrollTrigger: { ...st } });
}

/*
  HERO (home), sullo schema di remote.com.
  Entrata: ogni lettera del nome gigante nasce da una pallina rossa che rimbalza e si apre nella lettera,
  una dopo l'altra; intanto etichetta, titolo, frase e bottoni salgono in sequenza.
  Scorrendo: il nome resta fermo in alto, si rimpicciolisce e scivola fino al logo del menu, dove si scambia con lui.
  Con "riduci movimento" niente di tutto questo: nome e logo restano fermi e visibili.
*/
export function setupHeroMark() {
  const hero = $('.hero');
  const word = hero && $('.hm-word', hero);
  if (!word || reduce) return;
  const head = $('.site-head');
  const logo = $('.logo', head);
  const EASE_OUT = [0.22, 1, 0.36, 1];

  hero.classList.add('is-pending');
  const intro = () => {
    const seq = [];
    $$('.hm-l', word).forEach((l, i) => {
      const dot = $('.hm-dot', l);
      const glyph = $('.hm-g', l);
      const at = 0.05 + i * 0.13;
      seq.push([dot, { scale: [0, 1], opacity: [1, 1] }, { at, duration: 0.34, ease: [0.34, 1.56, 0.64, 1] }]);
      seq.push([glyph, { clipPath: ['circle(0% at 50% 56%)', 'circle(110% at 50% 56%)'] }, { at: at + 0.16, duration: 0.7, ease: EASE_OUT }]);
      seq.push([dot, { scale: 1.8, opacity: 0 }, { at: at + 0.24, duration: 0.32, ease: 'easeOut' }]);
    });
    animate(seq);
    animate($$('.hero-copy > *', hero), { opacity: [0, 1], y: [22, 0] }, { delay: stagger(0.08, { startDelay: 0.3 }), duration: 0.7, ease: EASE_OUT });
    hero.classList.remove('is-pending');
  };

  // Aggancio al logo. m = misure prese col nome al suo posto naturale (pagina in cima).
  let m = null;
  let ticking = false;
  const measure = () => {
    word.style.transform = '';
    const r = word.getBoundingClientRect();
    const dock = Math.round(Math.min(Math.max(window.innerHeight * 0.42, 220), 420)); // pixel di scorrimento per arrivare al logo
    m = { x: r.left, y: r.top + window.scrollY, w: r.width, lx: logo.offsetLeft, ly: logo.offsetTop, lw: logo.offsetWidth, dock };
    head.dataset.dock = String(dock);
  };
  const render = () => {
    ticking = false;
    const s = Math.max(0, window.scrollY);
    const p = Math.min(s / m.dock, 1);
    const k = 1 + (m.lw / m.w - 1) * p;
    const tx = (m.lx - m.x) * p;
    const ty = s + (m.ly - m.y) * p; // "+ s" lo tiene fermo mentre la pagina scorre
    word.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${k})`;
    word.style.opacity = p < 0.92 ? '1' : String(Math.max(0, (1 - p) / 0.08));
    word.style.visibility = p >= 1 ? 'hidden' : '';
    logo.style.opacity = p > 0.9 ? String(Math.min(1, (p - 0.9) / 0.1)) : '0';
  };
  const onScroll = () => {
    if (!ticking && m) { ticking = true; requestAnimationFrame(render); }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => { measure(); render(); });
  logo.style.opacity = window.scrollY > 0 ? '' : '0';

  const fontsReady = document.fonts ? Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 800))]) : Promise.resolve();
  fontsReady.then(() => requestAnimationFrame(() => {
    measure();
    render();
    intro();
  }));
}

// COSA RICEVI: il riquadro dell'anteprima apre una finestra con il video (si chiude con ×, Esc o toccando fuori).
// Entrata: titolo lettera per lettera dal basso, telefono che arriva ruotando, lista e step in sequenza.
export function setupReceive() {
  const sec = $('.receive');
  if (!sec) return;
  const dlg = $('.rc-dialog', sec);
  const open = $('.rc-play', sec);
  const video = dlg && $('video', dlg);
  if (dlg && open && typeof dlg.showModal === 'function') {
    open.addEventListener('click', () => {
      dlg.showModal();
      document.documentElement.classList.add('has-dialog');
      if (video) {
        if (!video.getAttribute('src')) video.src = video.dataset.src; // il video si scarica solo quando serve
        video.play().catch(() => {});
      }
      if (!reduce) animate($('.rc-dbox', dlg), { opacity: [0, 1], scale: [0.96, 1] }, { duration: 0.25, ease: [0.23, 1, 0.32, 1] });
    });
    $('.rc-close', dlg).addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); }); // tocco sullo sfondo scuro
    dlg.addEventListener('close', () => {
      if (video) video.pause();
      document.documentElement.classList.remove('has-dialog');
      open.focus();
    });
  }
  if (reduce) return;

  const EASE_OUT = [0.22, 1, 0.36, 1];
  const lts = $$('.rc-title .lt', sec);
  const phone = $('.phone', sec);
  const items = $$('.rc-list li', sec);
  const steps = $$('.rc-step', sec);
  lts.forEach((l) => { l.style.opacity = '0'; l.style.transform = 'translateY(105%)'; });
  [phone, ...items, ...steps].forEach((el) => { el.style.opacity = '0'; });
  inView($('.rc-top', sec), () => {
    animate(lts, { opacity: [0, 1], y: ['105%', '0%'] }, { duration: 0.5, delay: stagger(0.035, { startDelay: 0.05 }), ease: EASE_OUT });
    animate(phone, { opacity: [0, 1], y: [90, 0], rotate: [12, 3] }, { delay: 0.15, type: 'spring', bounce: 0.3, visualDuration: 0.8 });
    animate(items, { opacity: [0, 1], y: [22, 0] }, { delay: stagger(0.08, { startDelay: 0.35 }), ...SPRING });
  }, { amount: 0.25 });
  inView($('.rc-steps', sec), () => {
    animate(steps, { opacity: [0, 1], y: [40, 0] }, { delay: stagger(0.12), ...SPRING });
  }, { amount: 0.3 });
  // la carta calda dietro al telefono ruota piano mentre scorri
  gsap.fromTo($('.rc-back', sec), { rotation: -15, yPercent: 6 }, { rotation: -4, yPercent: -6, ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: true } });
}

/*
  PROOF: carosello con i pallini su mobile, video delle card, entrata.
  Video: parte da solo senza audio e in loop quando la card è visibile (si ferma quando esce).
  Con "riduci movimento" o Data Saver resta il fotogramma con ▶ e parte solo al tocco.
*/
export function setupProof() {
  const sec = $('.proof');
  if (!sec) return;
  const P = C.proof;
  const track = $('.pf-track', sec);
  const cards = $$('.pf-card', sec);
  const dots = $$('.pf-dot', sec);

  // pallini: seguono lo scorrimento e portano alla card toccata
  let cur = -1;
  const setDot = (i) => {
    if (i === cur) return;
    cur = i;
    dots.forEach((d, k) => d.setAttribute('aria-current', k === i ? 'true' : 'false'));
  };
  const step = () => (cards[1] ? cards[1].offsetLeft - cards[0].offsetLeft : 1);
  let raf = 0;
  track.addEventListener('scroll', () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const end = track.scrollLeft >= track.scrollWidth - track.clientWidth - 4;
      setDot(end ? cards.length - 1 : Math.round(track.scrollLeft / step()));
    });
  }, { passive: true });
  dots.forEach((d, i) => d.addEventListener('click', () => {
    track.scrollTo({ left: cards[i].offsetLeft - cards[0].offsetLeft, behavior: reduce ? 'auto' : 'smooth' });
  }));
  setDot(0);

  // chat lunga: si vede la parte finale e i messaggi più vecchi sfumano in alto
  const cut = () => $$('.pf-chat', sec).forEach((ch) => {
    const m = $('.pf-msgs', ch);
    ch.classList.toggle('is-cut', !!m.firstElementChild && m.firstElementChild.getBoundingClientRect().top < m.getBoundingClientRect().top);
  });
  cut();
  if (document.fonts) document.fonts.ready.then(cut);
  window.addEventListener('resize', () => { cancelAnimationFrame(cut.raf); cut.raf = requestAnimationFrame(cut); });

  // video
  const auto = !reduce && !(navigator.connection && navigator.connection.saveData);
  sec.classList.toggle('is-auto', auto);
  const boxes = $$('.pf-video', sec);
  boxes.forEach((box) => {
    const v = $('video', box);
    const load = () => { if (!v.getAttribute('src')) v.src = v.dataset.src; }; // il file si scarica solo quando serve
    v.addEventListener('play', () => box.classList.add('is-playing'));
    v.addEventListener('pause', () => box.classList.remove('is-playing'));
    if (auto) {
      inView(box, () => {
        load();
        v.play().catch(() => {});
        return () => v.pause();
      }, { amount: 0.6 });
      const snd = $('.pf-sound', box);
      snd.addEventListener('click', () => {
        const on = v.muted; // true = sto accendendo l'audio
        boxes.forEach((b) => { $('video', b).muted = true; $('.pf-sound', b).setAttribute('aria-pressed', 'false'); });
        v.muted = !on;
        snd.setAttribute('aria-pressed', String(on));
        if (on) v.play().catch(() => {});
      });
    } else {
      const btn = $('.pf-play', box);
      btn.addEventListener('click', () => {
        load();
        if (v.paused) {
          boxes.forEach((b) => { const o = $('video', b); if (o !== v) o.pause(); });
          v.muted = false;
          v.play().catch(() => {});
        } else v.pause();
      });
      v.addEventListener('play', () => btn.setAttribute('aria-label', P.pause));
      v.addEventListener('pause', () => btn.setAttribute('aria-label', P.play));
      inView(box, () => () => v.pause());
    }
  });
  if (reduce) return;

  // entrata: lettere del titolo in ordine → card che salgono → il numero "dopo" arriva con un rimbalzo
  const EASE_OUT = [0.22, 1, 0.36, 1];
  const lts = $$('.pf-title .lt', sec);
  lts.forEach((l) => { l.style.opacity = '0'; l.style.transform = 'translateY(105%)'; });
  inView($('.pf-head', sec), () => {
    animate(lts, { opacity: [0, 1], y: ['105%', '0%'] }, { duration: 0.5, delay: stagger(0.03, { startDelay: 0.05 }), ease: EASE_OUT });
  }, { amount: 0.4 });
  cards.forEach((c) => { c.style.opacity = '0'; });
  inView(track, () => {
    animate(cards, { opacity: [0, 1], y: [70, 0] }, { delay: stagger(0.12, { startDelay: 0.1 }), ...SPRING });
  }, { amount: 0.15 });
  cards.forEach((c, i) => {
    const arr = $('.pf-arr', c);
    const to = $('.pf-to', c);
    arr.style.opacity = '0';
    to.style.opacity = '0';
    inView(c, () => {
      const d = 0.45 + i * 0.1;
      animate(arr, { opacity: [0, 1], x: [-14, 0] }, { duration: 0.35, delay: d, ease: EASE_OUT });
      animate(to, { opacity: [0, 1], scale: [0.55, 1] }, { delay: d + 0.15, type: 'spring', bounce: 0.45, visualDuration: 0.45 });
    }, { amount: 0.5 });
  });
}

/*
  CHI SIAMO (home): una foto per persona. Le frecce (e lo scorrimento col dito sulla foto) cambiano persona;
  foto e testo cambiano insieme con una dissolvenza in CSS. I lettori di schermo sentono nome e credenziale nuovi.
  Entrata: titolo lettera per lettera, foto che sale, poi frecce, persona, storia e bottone.
*/
export function setupAbout() {
  const sec = $('.about');
  if (!sec) return;
  const photos = $$('.ab-photo', sec);
  const people = $$('.ab-person', sec);
  const count = $('.ab-count b', sec);
  const live = $('.ab-live', sec);
  const n = photos.length;
  let cur = 0;
  const show = (i) => {
    i = (i + n) % n;
    if (i === cur) return;
    [photos[cur], people[cur]].forEach((el) => { el.classList.remove('is-on'); el.setAttribute('aria-hidden', 'true'); });
    [photos[i], people[i]].forEach((el) => { el.classList.add('is-on'); el.removeAttribute('aria-hidden'); });
    cur = i;
    count.textContent = String(i + 1).padStart(2, '0');
    const m = C.team[i];
    live.textContent = `${m.name}, ${m.role}. ${m.cred}`;
  };
  $('.ab-prev', sec).addEventListener('click', () => show(cur - 1));
  $('.ab-next', sec).addEventListener('click', () => show(cur + 1));
  // scorrimento col dito sulla foto (in verticale la pagina scorre normalmente)
  const box = $('.ab-photos', sec);
  let x0 = null;
  box.addEventListener('pointerdown', (e) => { x0 = e.clientX; });
  box.addEventListener('pointerup', (e) => {
    if (x0 === null) return;
    const dx = e.clientX - x0;
    x0 = null;
    if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1));
  });
  box.addEventListener('pointercancel', () => { x0 = null; });
  if (reduce) return;

  const EASE_OUT = [0.22, 1, 0.36, 1];
  const lts = $$('.ab-title .lt', sec);
  const rest = [$('.ab-nav', sec), $('.ab-people', sec), $('.ab-story', sec), $('.ab-cta', sec)];
  lts.forEach((l) => { l.style.opacity = '0'; l.style.transform = 'translateY(105%)'; });
  [box, ...rest].forEach((el) => { el.style.opacity = '0'; });
  inView($('.ab-panel', sec), () => {
    animate(lts, { opacity: [0, 1], y: ['105%', '0%'] }, { duration: 0.5, delay: stagger(0.03, { startDelay: 0.05 }), ease: EASE_OUT });
    animate(box, { opacity: [0, 1], y: [40, 0] }, { delay: 0.1, ...SPRING });
    animate(rest, { opacity: [0, 1], y: [16, 0] }, { duration: 0.5, delay: stagger(0.1, { startDelay: 0.4 }), ease: EASE_OUT });
  }, { amount: 0.25 });
}

/*
  FAQ (home): ogni domanda apre e chiude la sua risposta (se ne possono aprire più di una).
  L'apertura è una transizione CSS dell'altezza; con "riduci movimento" è immediata.
  Entrata: lettere del titolo in ordine, poi le domande una dopo l'altra e il bottone.
*/
export function setupHomeFaq() {
  const sec = $('.hfaq');
  if (!sec) return;
  $$('.hf-q', sec).forEach((q) => q.addEventListener('click', () => {
    const item = q.closest('.hf-item');
    const on = !item.classList.contains('is-open');
    item.classList.toggle('is-open', on);
    q.setAttribute('aria-expanded', String(on));
  }));
  if (reduce) return;

  const EASE_OUT = [0.22, 1, 0.36, 1];
  const lts = $$('.hf-title .lt', sec);
  const items = [...$$('.hf-item', sec), $('.hf-cta', sec)];
  lts.forEach((l) => { l.style.opacity = '0'; l.style.transform = 'translateY(105%)'; });
  items.forEach((el) => { el.style.opacity = '0'; });
  inView($('.hf-title', sec), () => {
    animate(lts, { opacity: [0, 1], y: ['105%', '0%'] }, { duration: 0.5, delay: stagger(0.035, { startDelay: 0.05 }), ease: EASE_OUT });
  }, { amount: 0.5 });
  inView($('.hf-list', sec), () => {
    animate(items, { opacity: [0, 1], y: [18, 0] }, { duration: 0.45, delay: stagger(0.05, { startDelay: 0.15 }), ease: EASE_OUT });
  }, { amount: 0.15 });
}

/*
  FINALE (home): il video della Hero, tinto di rosso, si scarica e parte solo vicino allo schermo e si ferma quando esce;
  mentre arrivi in fondo si avvicina piano (da 1.15 a 1). Con "riduci movimento" o Data Saver resta il fotogramma fermo.
  Entrata: lettere del titolo in ordine → sintesi → bottone che arriva con un piccolo rimbalzo → rassicurazione.
*/
export function setupFinal() {
  const sec = $('.final');
  if (!sec) return;
  const v = $('.fn-video', sec);
  if (v) {
    const small = window.matchMedia('(max-width: 768px)').matches;
    const auto = !reduce && !(navigator.connection && navigator.connection.saveData);
    inView(sec, () => {
      if (!v.getAttribute('poster')) v.poster = small ? v.dataset.posterMobile : v.dataset.poster;
      if (!auto) return undefined;
      if (!v.getAttribute('src')) v.src = small ? v.dataset.srcMobile : v.dataset.src;
      v.play().catch(() => {});
      return () => v.pause();
    }, { margin: '200px 0px 200px 0px' });
    if (auto) gsap.fromTo(v, { scale: 1.15 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom bottom', scrub: true } });
  }
  if (reduce) return;

  const EASE_OUT = [0.22, 1, 0.36, 1];
  const lts = $$('.fn-title .lt', sec);
  const proof = $('.fn-proof', sec);
  const cta = $('.fn-cta', sec);
  const note = $('.fn-reassure', sec);
  lts.forEach((l) => { l.style.opacity = '0'; l.style.transform = 'translateY(105%)'; });
  [proof, cta, note].forEach((el) => { el.style.opacity = '0'; });
  inView($('.fn-body', sec), () => {
    animate(lts, { opacity: [0, 1], y: ['105%', '0%'] }, { duration: 0.5, delay: stagger(0.03, { startDelay: 0.05 }), ease: EASE_OUT });
    const t = 0.05 + lts.length * 0.03;
    animate(proof, { opacity: [0, 1], y: [14, 0] }, { duration: 0.5, delay: t, ease: EASE_OUT });
    animate(cta, { opacity: [0, 1], scale: [0.85, 1] }, { delay: t + 0.15, type: 'spring', bounce: 0.4, visualDuration: 0.5 });
    animate(note, { opacity: [0, 1] }, { duration: 0.5, delay: t + 0.35 });
  }, { amount: 0.35 });
}

export function setupHomeHero() {
  const video = $('.hero-video');
  if (!video || reduce) return;
  if (navigator.connection && navigator.connection.saveData) return;
  const small = window.matchMedia('(max-width: 768px)').matches;

  const start = () => {
    video.poster = small ? video.dataset.posterMobile : video.dataset.poster;
    video.src = small ? video.dataset.srcMobile : video.dataset.src;
    video.addEventListener('playing', () => video.classList.add('is-playing'), { once: true });
    video.play().catch(() => {}); // autoplay refused: the poster simply stays
    inView(video.closest('.hero'), () => {
      video.play().catch(() => {});
      return () => video.pause();
    });
  };
  const later = () => ('requestIdleCallback' in window ? requestIdleCallback(start, { timeout: 1500 }) : setTimeout(start, 200));
  if (document.readyState === 'complete') later();
  else window.addEventListener('load', later, { once: true });
}

function springyLetters(chars) {
  if (!finePointer) return;
  chars.forEach((ch) => hover(ch, () => {
    animate(ch, { y: -24, rotate: -4 }, SNAPPY);
    return () => animate(ch, { y: 0, rotate: 0 }, { type: 'spring', bounce: 0.55, visualDuration: 0.45 });
  }));
}

/* Inner-page hero: letters rise, photo card swings in and drifts on scroll. */
export function setupPageHero() {
  const hero = $('.phero');
  if (!hero || reduce) return;
  const chars = $$('.phero-title .ch', hero);
  animate(chars, { y: ['110%', '0%'], rotate: [6, 0] }, { delay: stagger(0.03, { startDelay: 0.1 }), type: 'spring', bounce: 0.35, visualDuration: 0.6 });
  animate($$('.slash, .crumbs', hero), { opacity: [0, 1], x: [-14, 0] }, { duration: 0.5, ease: EASE });
  animate($$('.reveal', hero), { opacity: [0, 1], y: [20, 0] }, { delay: stagger(0.1, { startDelay: 0.45 }), ...SPRING });
  const photo = $('.phero-photo', hero);
  animate(photo, { rotate: [16, 4], y: [80, 0], opacity: [0, 1] }, { delay: 0.2, type: 'spring', bounce: 0.3, visualDuration: 0.8 });
  scroll(animate(photo, { y: [0, 80], rotate: [4, -3] }, { ease: 'linear' }), { target: hero, offset: ['start start', 'end start'] });
  springyLetters(chars);
}

export function setupReveals() {
  if (reduce) return;
  const heads = $$('.sec-head, .prog-head');
  heads.forEach((el) => $$('.ln > span', el).forEach((s) => { s.style.transform = 'translateY(110%)'; }));
  heads.forEach((el) => inView(el, () => {
    animate($$('.ln > span', el), { y: ['110%', '0%'] }, { delay: stagger(0.08), ...SPRING });
    animate($$('.reveal', el), { opacity: [0, 1], y: [24, 0] }, { delay: 0.2, ...SPRING });
  }, { amount: 0.4 }));

  $$('main .d2, .quiz-card .display, .panel-head .display, .incl-panel .d3').forEach((h) => {
    if (h.closest('.sec-head, .prog-head, .phero')) return;
    inView(h, () => { animate(h, { opacity: [0, 1], y: [50, 0], rotate: [-2, 0] }, SPRING); }, { amount: 0.3 });
  });
  $$('.qcards').forEach((el) => inView(el, () => {
    $$('.qcard', el).forEach((q, i) => animate(q, { y: [60, 0], opacity: [0, 1], rotate: [[-4, 2, -3][i], 0] }, { delay: i * 0.1, ...SPRING }));
  }, { amount: 0.2 }));
  $$('.faq-list').forEach((el) => inView(el, () => { animate($$('.faq-item', el), { opacity: [0, 1], x: [30, 0] }, { delay: stagger(0.07), ...SPRING }); }, { amount: 0.2 }));
  $$('.incl-list, .forwho ul').forEach((el) => inView(el, () => { animate($$('li', el), { opacity: [0, 1], y: [24, 0] }, { delay: stagger(0.08), ...SPRING }); }, { amount: 0.3 }));
}

export function setupIntro() {
  if (!$('.intro')) return;
  if (reduce) return;
  const st = (trigger) => ({ trigger, start: 'top bottom', end: 'bottom top', scrub: true });
  gsap.fromTo('.stack .tilt', { rotation: -10, y: 80 }, { rotation: 5, y: -40, ease: 'none', scrollTrigger: st('.intro') });
  gsap.fromTo('.stack .w1', { xPercent: -18 }, { xPercent: 6, ease: 'none', scrollTrigger: st('.intro') });
  gsap.fromTo('.stack .w2', { xPercent: 22 }, { xPercent: -4, ease: 'none', scrollTrigger: st('.intro') });
  gsap.fromTo('.float-card', { y: 120, rotation: 14 }, { y: -120, rotation: -10, ease: 'none', scrollTrigger: st('.intro') });

  const words = $$('.manifesto .wd');
  gsap.fromTo(words, { color: '#A3A08C' }, {
    color: (i, el) => (el.classList.contains('hot') ? '#C42E16' : '#111111'),
    stagger: 0.05, ease: 'none',
    scrollTrigger: { trigger: '.manifesto', start: 'top 80%', end: 'bottom 45%', scrub: true }
  });
  const paths = $$('.ball-line circle, .ball-line path');
  paths.forEach((p) => { p.style.strokeDasharray = '1'; p.style.strokeDashoffset = '1'; });
  gsap.to(paths, { strokeDashoffset: 0, stagger: 0.15, ease: 'none', scrollTrigger: { trigger: '.intro', start: 'top 70%', end: 'center center', scrub: true } });
}

export function setupPillars() {
  if (!$('.pillars')) return;
  const cards = $$('.p-cards .ph');
  const btns = $$('.p-list button');
  const desc = $('.p-desc');
  const count = $('.p-count');
  let active = -1;

  const show = (i, instant = false) => {
    if (i === active) return;
    const prev = active;
    active = i;
    btns.forEach((b, j) => b.setAttribute('aria-current', String(j === i)));
    count.textContent = `0${i + 1} / 0${cards.length}`;
    const opts = instant || reduce ? { duration: 0 } : SPRING;
    cards.forEach((c, j) => {
      const d = (j - i + cards.length) % cards.length;
      c.style.zIndex = String(cards.length - d);
      animate(c, { rotate: d === 0 ? ROT[j] / 2 : ROT[j] + d * 3, x: d * 18, y: d * -14, scale: 1 - d * 0.06, opacity: d > 2 ? 0 : 1 - d * 0.25 }, opts);
    });
    if (!instant && !reduce && prev !== -1) {
      animate(cards[i], { y: [-60, 0] }, { type: 'spring', bounce: 0.45, visualDuration: 0.5 });
      animate(btns[i], { x: [-14, 0] }, SNAPPY);
    }
    const p = C.pillars[i];
    desc.innerHTML = `<b>${esc(p.detail)}</b>${esc(p.text)}`;
    if (!instant && !reduce) animate(desc, { opacity: [0, 1], y: [10, 0] }, { duration: 0.35, ease: EASE });
  };
  show(0, true);
  btns.forEach((b) => b.addEventListener('click', () => show(Number(b.dataset.i)))); // solo al clic, non al passaggio del mouse

  if (reduce) return;
  const loop = animate($('.marquee .track'), { x: ['0%', '-50%'] }, { duration: 28, ease: 'linear', repeat: Infinity });
  inView('.marquee', () => { loop.play(); return () => loop.pause(); });

  gsap.matchMedia().add('(min-width: 961px)', () => {
    ScrollTrigger.create({
      trigger: '.pillars .panel', start: 'center center', end: `+=${cards.length * 70}%`, pin: '.pillars',
      onUpdate: (st) => show(Math.min(cards.length - 1, Math.floor(st.progress * cards.length)))
    });
  });
  gsap.fromTo('.pillars .panel', { scale: 0.92, borderRadius: 48 }, { scale: 1, borderRadius: 24, ease: 'none', scrollTrigger: { trigger: '.pillars', start: 'top bottom', end: 'top 30%', scrub: true } });
}

/* Interruttore One Time / Monthly: cambia i prezzi di tutte le card (frecce sinistra/destra da tastiera). */
export function setupBilling() {
  const t = $('.bill-toggle');
  if (!t) return;
  const btns = $$('button', t);
  const set = (mode, focus = false) => {
    if (t.dataset.mode === mode) return;
    t.dataset.mode = mode;
    btns.forEach((b) => { const on = b.dataset.mode === mode; b.setAttribute('aria-checked', String(on)); b.tabIndex = on ? 0 : -1; if (on && focus) b.focus(); });
    $$('.hp .price').forEach((pr) => {
      const v = $('.pv', pr);
      v.textContent = v.dataset[mode];
      $('.per', pr).hidden = mode !== 'monthly';
      if (!reduce) animate(pr, { opacity: [0, 1], y: [10, 0] }, { duration: 0.28, ease: EASE });
    });
  };
  btns.forEach((b) => b.addEventListener('click', () => set(b.dataset.mode)));
  t.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    set(t.dataset.mode === 'monthly' ? 'once' : 'monthly', true);
  });
}

/* Program cards: deal in, straighten on hover. Optional goal filter on the listing page. */
export function setupPrograms() {
  $$('.cards').forEach((wrap) => {
    const cards = $$('.prog', wrap);
    cards.forEach((c) => { c.style.transform = `rotate(${c.dataset.rot}deg)`; });
    if (!reduce) {
      cards.forEach((c) => { c.style.opacity = '0'; });
      inView(wrap, () => {
        cards.forEach((c, i) => animate(c, { opacity: [0, 1], y: [120, 0], rotate: [[-12, 6, 12][i % 3], Number(c.dataset.rot)] }, { delay: i * 0.09, type: 'spring', bounce: 0.3, visualDuration: 0.7 }));
      }, { amount: 0.15 });
    }
    if (finePointer && !reduce) cards.forEach((c) => hover(c, () => {
      animate(c, { rotate: 0, y: -12, scale: 1.02 }, SNAPPY);
      return () => animate(c, { rotate: Number(c.dataset.rot), y: 0, scale: 1 }, SPRING);
    }));
    // The title link covers the whole card, so the card is one big click target.
  });
  if ($('.prog-head .peek') && !reduce) {
    gsap.fromTo('.prog-head .peek', { rotation: -14, y: 60 }, { rotation: 10, y: -40, ease: 'none', scrollTrigger: { trigger: '.programs', start: 'top bottom', end: 'center top', scrub: true } });
  }

  const chips = $$('.filters .chip');
  if (!chips.length) return;
  chips.forEach((chip) => chip.addEventListener('click', () => {
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
    const goal = chip.dataset.goal;
    $$('.programs .prog').forEach((card) => {
      const on = !goal || card.dataset.goal === goal;
      if (on === !card.hidden) return;
      if (on) {
        card.hidden = false;
        if (!reduce) animate(card, { opacity: [0, 1], scale: [0.9, 1], y: [30, 0] }, SPRING);
      } else if (reduce) {
        card.hidden = true;
      } else {
        animate(card, { opacity: 0, scale: 0.92 }, { duration: 0.18, ease: 'easeIn' }).then(() => { card.hidden = true; card.style.opacity = ''; });
      }
    });
    if (!reduce) animate(chip, { scale: [0.9, 1] }, SNAPPY);
  }));
}

export function setupTeam() {
  if (!$('.members') || reduce) return;
  $$('.member .ph').forEach((ph, i) => {
    const r = [-9, 7, -6][i];
    gsap.fromTo(ph, { rotation: r, y: 24 + i * 12 }, { rotation: r / 3, y: 0, ease: 'none', scrollTrigger: { trigger: '.members', start: 'top bottom', end: 'center 55%', scrub: true } });
  });
}

export function setupCta() {
  const cta = $('.cta');
  if (!cta || reduce) return;
  const [a, b] = $$('.cta-word', cta);
  scroll(animate(a, { x: ['20%', '-30%'] }, { ease: 'linear' }), { target: cta, offset: ['start end', 'end start'] });
  scroll(animate(b, { x: ['-40%', '5%'] }, { ease: 'linear' }), { target: cta, offset: ['start end', 'end start'] });
}

/* Program page: phase line draws with scroll; buy bar slides in once the hero's buy box leaves view. */
export function setupProgramPage() {
  const list_ = $('.phase-list');
  if (!list_) return;
  if (!reduce) {
    scroll(animate('.phase-line i', { scaleY: [0, 1] }, { ease: 'linear' }), { target: list_, offset: ['start 75%', 'end 60%'] });
    $$('li', list_).forEach((li) => inView(li, () => { animate(li, { opacity: [0.25, 1], x: [24, 0] }, SPRING); }, { amount: 0.6 }));
  }
  const bar = $('.buybar');
  inView('#buy', () => {
    hideBar();
    return () => showBar();
  }, { amount: 0 });
  function showBar() {
    bar.hidden = false;
    if (!reduce) animate(bar, { y: ['100%', '0%'] }, SPRING);
  }
  function hideBar() {
    if (bar.hidden) return;
    if (reduce) { bar.hidden = true; return; }
    animate(bar, { y: '100%' }, { duration: 0.2, ease: 'easeIn' }).then(() => { bar.hidden = true; });
  }
}

export function setupPress() {
  if (reduce) return;
  press('.btn, .qopt, .chip', (el) => {
    animate(el, { scale: 0.95 }, SNAPPY);
    return () => animate(el, { scale: 1 }, { type: 'spring', bounce: 0.5, visualDuration: 0.3 });
  });
}

export function setupQuiz() {
  const stageEl = $('.qstage');
  if (!stageEl) return;
  const count = $('.qcount');
  const dots = $$('.qdots i');
  const answers = [];
  let step = 0;

  const view = () => {
    dots.forEach((d, i) => d.classList.toggle('on', i <= step));
    if (step < C.quiz.length) {
      const q = C.quiz[step];
      count.textContent = `${C.quizStep} ${step + 1} ${C.quizOf} ${C.quiz.length}`;
      return `<h3 tabindex="-1">${esc(q.q)}</h3>
        <div class="qopts">${list(q.options, (o, i) => `<button class="qopt" data-i="${i}" aria-pressed="${answers[step] === i}"><span>${esc(o)}</span></button>`)}</div>
        ${step > 0 ? `<button class="qback">${esc(C.quizBack)}</button>` : ''}`;
    }
    count.textContent = C.quizResult;
    const prog = C.programs[answers[1]];
    return `<div class="qresult"><h3 tabindex="-1" class="qpick">${esc(C.quizPick)}</h3>
      <div class="big">${esc(prog.name)}</div>
      <p>${esc(C.quiz[1].options[answers[1]])} anni, priorità ${esc(C.quiz[2].options[answers[2]].toLowerCase())}. ${esc(C.quizNote)}</p>
      <div class="row"><a href="${prog.slug}.html" class="btn btn-red">${esc(C.details)}</a><button class="btn btn-line qrestart">${esc(C.quizRestart)}</button></div></div>`;
  };

  const go = async (next, dir, focus) => {
    if (!reduce) await animate(stageEl, { opacity: 0, x: -24 * dir }, { duration: 0.18, ease: 'easeIn' });
    step = next;
    stageEl.innerHTML = view();
    if (!reduce) {
      animate(stageEl, { opacity: [0, 1], x: [24 * dir, 0] }, SPRING);
      animate($$('.qopt, .big', stageEl), { y: [14, 0], opacity: [0, 1] }, { delay: stagger(0.05), ...SPRING });
      if (step >= C.quiz.length) animate('.quiz-word', { rotate: [-8, 0], scale: [1.15, 1] }, { type: 'spring', bounce: 0.5, visualDuration: 0.6 });
    }
    if (focus) $('h3', stageEl).focus({ preventScroll: true });
  };

  stageEl.addEventListener('click', (e) => {
    const opt = e.target.closest('.qopt');
    if (opt) {
      answers[step] = Number(opt.dataset.i);
      $$('.qopt', stageEl).forEach((b) => b.setAttribute('aria-pressed', String(b === opt)));
      setTimeout(() => go(step + 1, 1, true), reduce ? 0 : 160);
      return;
    }
    if (e.target.closest('.qback')) go(step - 1, -1, true);
    if (e.target.closest('.qrestart')) { answers.length = 0; go(0, -1, true); }
  });
  stageEl.innerHTML = view();
  if (!reduce) scroll(animate('.quiz-word', { x: ['10%', '-10%'] }, { ease: 'linear' }), { target: $('.quiz-card'), offset: ['start end', 'end start'] });
}

export function setupFaq() {
  const btns = $$('.faqbtn');
  if (!btns.length) return;
  let open = -1;
  const set = (i, on) => {
    const btn = $(`#faq-q${i}`);
    const panel = $(`#faq-a${i}`);
    btn.setAttribute('aria-expanded', String(on));
    panel.setAttribute('aria-hidden', String(!on));
    const opts = reduce ? { duration: 0 } : { type: 'spring', bounce: 0, visualDuration: 0.35 };
    animate(panel, { height: [`${panel.offsetHeight}px`, on ? `${panel.scrollHeight}px` : '0px'] }, opts).then(() => {
      if (on && open === i) panel.style.height = 'auto';
    });
    animate($('.plus', btn), { rotate: on ? 135 : 0, backgroundColor: on ? '#C42E16' : '#111111' }, reduce ? { duration: 0 } : SPRING);
  };
  btns.forEach((btn) => btn.addEventListener('click', () => {
    const i = Number(btn.dataset.faq);
    const prev = open;
    open = prev === i ? -1 : i;
    if (prev !== -1) set(prev, false);
    if (open !== -1) set(open, true);
  }));
}

export function setupWaitlist() {
  const form = $('.waitlist');
  if (!form) return;
  const input = $('#waitlist-email');
  const msg = $('#waitlist-msg');
  const label = $('.btn-label', form);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const ok = input.value.trim() !== '' && input.checkValidity();
    input.setAttribute('aria-invalid', String(!ok));
    msg.textContent = ok ? C.proDone : C.proError;
    if (!ok) {
      if (!reduce) animate(input, { x: [0, -8, 8, -5, 5, 0] }, { duration: 0.4 });
      input.focus();
      return;
    }
    label.textContent = `✓ ${C.proSent}`;
    if (!reduce) animate(label, { y: [10, 0], opacity: [0, 1] }, SPRING);
  });
}

export function refreshOnLoad() {
  window.addEventListener('load', () => ScrollTrigger.refresh());
  if (document.fonts) document.fonts.ready.then(() => ScrollTrigger.refresh());
}
