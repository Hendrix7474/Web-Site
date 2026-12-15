// Reusable page sections. Each returns an HTML string; animations live in anim.js.
import { C } from './content.js';
import { esc, list } from './util.js';

const PH = ['sun', 'dusk', '', 'redph'];
const ROT = [-2, 1.5, -1];

export const paperFilter = `
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <filter id="paper" x="-2%" y="-2%" width="104%" height="104%" color-interpolation-filters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency="0.011 0.018" numOctaves="5" seed="11" result="noise"/>
    <feDiffuseLighting in="noise" lighting-color="#ffffff" surfaceScale="2.6" diffuseConstant="1.15" result="light">
      <feDistantLight azimuth="235" elevation="48"/>
    </feDiffuseLighting>
    <feComponentTransfer in="light" result="lightc"><feFuncR type="linear" slope="1.25" intercept="-.08"/><feFuncG type="linear" slope="1.25" intercept="-.08"/><feFuncB type="linear" slope="1.25" intercept="-.08"/></feComponentTransfer>
    <feBlend in="SourceGraphic" in2="lightc" mode="multiply" result="lit"/>
    <feComposite in="lit" in2="SourceAlpha" operator="in"/>
  </filter>
</svg>`;

const courtSvg = `<svg viewBox="0 0 1200 240" preserveAspectRatio="none" aria-hidden="true">
  <path d="M-20 230 L1220 230"/><path d="M140 240 Q600 30 1060 240"/><path d="M600 240 L600 110"/><path d="M-20 160 Q600 120 1220 160"/>
</svg>`;

// Words never break mid-word; each word masks its own letters for the rise-in.
const words = (t) => t.split(' ').map((w) => `<span class="w">${chars(w)}</span>`).join(' ');
// Hero: lettere separate per l'entrata; il testo intero resta leggibile dai lettori di schermo
const letters = (t) => `<span class="sr-only">${esc(t)}</span><span class="split" aria-hidden="true">${t.split(' ').map((w) => `<span class="lw">${list([...w], (ch) => `<span class="lt">${esc(ch)}</span>`)}</span>`).join(' ')}</span>`;
const chars = (w) => list([...w], (ch) => `<span class="ch">${ch === ' ' ? '&nbsp;' : esc(ch)}</span>`);

/* Home hero: background video; giant OTS wordmark on top (it docks into the header logo on scroll),
   centred copy and two buttons below. The wordmark is decorative: the header logo carries the name. */
export function homeHero() {
  const h = C.hero;
  return `
<section class="hero" id="top" aria-labelledby="hero-t">
  <div class="hero-media" aria-hidden="true">
    <picture class="hero-poster">
      <source media="(max-width: 768px)" srcset="${h.posterMobile}">
      <img src="${h.poster}" alt="" fetchpriority="high" decoding="async">
    </picture>
    <video class="hero-video" autoplay muted loop playsinline preload="none" disablepictureinpicture
      data-src="${h.video}" data-src-mobile="${h.videoMobile}" data-poster="${h.poster}" data-poster-mobile="${h.posterMobile}"></video>
    <div class="hero-veil"></div>
  </div>
  <div class="wrap hero-body">
    <div class="hero-mark" aria-hidden="true"><span class="hm-word">${list([...h.mark], (ch) => `<span class="hm-l"><i class="hm-dot"></i><span class="hm-g paper">${esc(ch)}</span></span>`)}</span></div>
    <div class="hero-copy">
      <p class="hero-label">${esc(h.label)}</p>
      <h1 id="hero-t" class="hero-title paper">${esc(h.title)}</h1>
      <p class="hero-text">${esc(h.text)}</p>
      <div class="hero-actions">
        <a href="${h.ctaHref}" class="hero-cta">${esc(h.cta)}</a>
        <a href="${h.cta2Href}" class="hero-cta hero-cta-line">${esc(h.cta2)}</a>
      </div>
    </div>
  </div>
</section>`;
}

/* Inner-page hero: slash label, giant crumpled title, tilted photo card. */
export function pageHero(key, photo = '[Foto]') {
  const p = C.pages[key];
  return `
<section class="phero">
  <div class="wrap phero-grid">
    <div class="phero-text">
      <nav class="crumbs" aria-label="Percorso"><a href="index.html">${esc(C.home)}</a><span aria-hidden="true">/</span><span aria-current="page">${esc(p.title)}</span></nav>
      <p class="slash">${esc(p.slash)}</p>
      <h1 class="display phero-title paper">${words(p.title)}</h1>
      <p class="lead soft reveal">${esc(p.text)}</p>
    </div>
    <div class="ph phero-photo sun grain" aria-hidden="true">${esc(photo)}</div>
  </div>
</section>`;
}

// Sezione METODO (home, sotto Problema), nello stile del pannello nero "Dalla base / Al campo":
// titolo diviso dalla barra → intro → nastro che scorre → carte inclinate + elenco grande dei principi → timeline (opzionale) → CTA outline
const ICONS = {
  phases: '<path d="M3 20h5v-5h5v-5h5V5h3"/><path d="M3 20h18"/>',
  ball: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3v18"/><path d="M5.6 5.6c3.2 3.2 3.2 9.6 0 12.8M18.4 5.6c-3.2 3.2-3.2 9.6 0 12.8"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M9 14.5l2 2 4-4"/>',
  chart: '<path d="M3 20h18"/><path d="M4 16l5-5 4 3 7-7"/><path d="M15 7h5v5"/>',
};
const mIcon = (k, cls = 'm-ico') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[k]}</svg>`;

export function methodTimeline(t) {
  if (!t) return '';
  return `
    <div class="m-time">
      <p class="m-time-label">${t.label.split(' · ').map((x) => `<span>${esc(x)}</span>`).join('<span class="m-sep" aria-hidden="true"> · </span>')}</p>
      <div class="m-steps" style="--n:${t.steps.length}">
        <span class="m-line" aria-hidden="true"></span>
        <ol class="m-ol">${list(t.steps, (s, i) => `<li class="m-step" style="--i:${i}"><span class="m-dot" aria-hidden="true"></span><strong>${esc(s.name)}</strong><span class="m-wk">${esc(s.weeks)}</span><span class="m-tx">${esc(s.text)}</span></li>`)}</ol>
      </div>
    </div>`;
}

export function method() {
  const m = C.method;
  const P = m.principles;
  const tape = list([0, 1], () => list(P, (p) => `<span>${esc(p.title)}</span>`));
  return `
<section class="method" id="metodo" aria-labelledby="method-t">
  <div class="m-panel">
    <h2 id="method-t" class="m-head"><span class="m-ha">${esc(m.titleParts[0])}</span> <span class="m-sl" aria-hidden="true">/</span> <span class="m-hb">${esc(m.titleParts[1])}</span></h2>
    <p class="method-intro">${esc(m.intro)}</p>
    <div class="m-marquee" aria-hidden="true"><div class="m-track">${tape}</div></div>
    <div class="m-body">
      <div class="m-visual">
        <div class="m-cards" aria-hidden="true">${list(P, (p, i) => `<div class="ph ${PH[i]} grain">${mIcon(p.icon, 'm-bigico')}</div>`)}</div>
        <p class="m-desc" aria-live="polite"><b>${esc(P[0].title)}</b>${esc(P[0].text)}</p>
        <span class="m-count" aria-hidden="true">01 / ${String(P.length).padStart(2, '0')}</span>
      </div>
      <ul class="m-list">${list(P, (p, i) => `<li><button type="button" data-i="${i}" aria-pressed="${i === 0}">${esc(p.title)}</button><p class="m-li-tx">${esc(p.text)}</p></li>`)}</ul>
    </div>
    ${methodTimeline(m.timeline)}
    <div class="m-cta"><a href="${m.ctaHref}" class="btn-outline">${esc(m.cta)}</a></div>
  </div>
</section>`;
}

// Sezione COSA RICEVI / COME FUNZIONA (home, sotto i Programmi). Pannello nero:
// titolo + lista a sinistra, telefono con l'anteprima gratuita a destra → 3 step (Scegli → Ricevi → Inizi) → CTA.
// Su mobile l'ordine è: titolo → telefono → lista → step → CTA (aree della griglia in style.css).
const rcCheck = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7"/></svg>`;
const rcPlay = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.2v13.6L19 12z"/></svg>`;
export function receive() {
  const r = C.receive; const a = r.app; const v = r.preview;
  const frame = v.video
    ? `<video controls playsinline preload="none" poster="${v.poster}" data-src="${v.video}"></video>`
    : `<div class="ph dusk grain">[Video dell’allenamento di anteprima]</div>`;
  return `
<section class="receive" id="cosa-ricevi" aria-labelledby="rc-t">
  <div class="rc-panel">
    <div class="rc-top">
      <h2 id="rc-t" class="rc-title paper">${letters(r.title)}</h2>
      <div class="rc-visual">
        <div class="ph sun grain rc-back" aria-hidden="true"></div>
        <div class="phone">
          <div class="phone-screen">
            <span class="phone-island" aria-hidden="true"></span>
            <div class="app-head" aria-hidden="true"><b>${esc(a.program)}</b><span>${esc(a.day)}</span></div>
            <button type="button" class="rc-play" aria-haspopup="dialog" aria-controls="rc-dialog">
              <img src="${v.poster}" alt="" loading="lazy" decoding="async">
              <span class="rc-tag">${esc(v.tag)}</span>
              <span class="rc-btn" aria-hidden="true">${rcPlay}</span>
              <span class="rc-cap">${esc(v.text)} <span class="rc-len">${esc(v.length)}</span></span>
            </button>
            <div class="app-day" aria-hidden="true">
              <p class="app-lbl">${esc(a.today)}</p>
              <ul>${list(a.items, (it, i) => `<li${i === 0 ? ' class="done"' : ''}><span class="ph ${PH[i]} app-th"></span><span class="app-n">${esc(it.name)}<small>${esc(it.sets)}</small></span><span class="app-ck">${i === 0 ? rcCheck : ''}</span></li>`)}</ul>
            </div>
            <div class="app-prog" aria-hidden="true"><span>${esc(a.progress)}</span><i><b style="width:${a.progressPct}%"></b></i></div>
          </div>
        </div>
      </div>
      <ul class="rc-list" aria-label="${esc(r.listLabel)}">${list(C.includes, (x) => `<li><span class="rc-ck">${rcCheck}</span><span>${esc(x)}</span></li>`)}</ul>
    </div>
    <div class="rc-how">
      <h3 class="rc-how-t">${esc(r.stepsTitle)}</h3>
      <ol class="rc-steps">${list(r.steps, (s, i) => `<li class="rc-step"><span class="rc-num">${String(i + 1).padStart(2, '0')}</span><strong class="rc-sn">${esc(s.name)}</strong><p>${esc(s.text)}</p></li>`)}</ol>
    </div>
    <div class="rc-cta"><a href="${r.ctaHref}" class="btn btn-red">${esc(r.cta)} <span class="arr" aria-hidden="true">→</span></a></div>
  </div>
  <dialog class="rc-dialog" id="rc-dialog" aria-labelledby="rc-dt">
    <div class="rc-dbox">
      <div class="rc-dhead">
        <p id="rc-dt"><span class="rc-tag">${esc(v.tag)}</span> ${esc(v.title)}</p>
        <button type="button" class="rc-close" aria-label="${esc(v.close)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
      </div>
      <div class="rc-frame">${frame}</div>
      <a href="${r.ctaHref}" class="btn btn-red">${esc(r.cta)} <span class="arr" aria-hidden="true">→</span></a>
    </div>
  </dialog>
</section>`;
}

// PROOF (home, dopo Cosa ricevi): titolo col dato → card miste (video, chat, foto) → CTA.
// Desktop: card affiancate. Mobile: carosello orizzontale con un pezzo della card successiva visibile.
// Gerarchia nella card: contenuto visivo → numeri (prima → dopo) → nome e squadra → frase → programma.
const pfSound = `<svg viewBox="0 0 24 24" aria-hidden="true"><path class="spk" d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path class="on" d="M15.5 9a4 4 0 010 6M18 6.5a7.5 7.5 0 010 11"/><path class="off" d="M16 9.5l5 5M21 9.5l-5 5"/></svg>`;
// evidenzia la frase chiave dentro un messaggio
const pfMark = (t, m) => {
  const k = m ? t.indexOf(m) : -1;
  return k < 0 ? esc(t) : `${esc(t.slice(0, k))}<mark>${esc(m)}</mark>${esc(t.slice(k + m.length))}`;
};
function pfMedia(c) {
  const P = C.proof;
  if (c.type === 'video') {
    return `<div class="pf-media pf-video">
        <video muted loop playsinline preload="none" poster="${c.poster}" data-src="${c.video}" aria-label="Video di ${esc(c.name)}"></video>
        <span class="pf-badge">Video <span>${esc(c.length)}</span></span>
        <button type="button" class="pf-play" aria-label="${esc(P.play)}"><span class="pf-pbtn">${rcPlay}</span></button>
        <button type="button" class="pf-sound" aria-pressed="false" aria-label="${esc(P.sound)}">${pfSound}</button>
      </div>`;
  }
  if (c.type === 'chat') {
    const ch = c.chat;
    if (ch.image) return `<div class="pf-media"><img src="${ch.image}" alt="${esc(P.chatOf)} ${esc(c.name)}" loading="lazy" decoding="async"></div>`;
    // la chat è un "ritaglio" appoggiato su un fondo colorato: resta pieno con pochi o tanti messaggi
    return `<div class="pf-media pf-chatbox grain">
        <div class="pf-chat" role="group" aria-label="${esc(P.chatOf)} ${esc(c.name)}">
          <div class="pf-chat-head"><span class="ph pf-av" aria-hidden="true"></span><p><b>${esc(ch.title)}</b><span>${esc(ch.sub)}</span></p></div>
          <div class="pf-msgs">${list(ch.messages, (m) => `<p class="pf-msg${m.from === 'coach' ? ' me' : ''}${m.mark ? ' key' : ''}">${pfMark(m.text, m.mark)}</p>`)}</div>
        </div>
      </div>`;
  }
  return `<div class="pf-media">${c.photo
    ? `<img src="${c.photo}" alt="${esc(c.photoAlt)}" loading="lazy" decoding="async">`
    : `<div class="ph sun grain">${esc(c.photoLabel)}</div>`}</div>`;
}
export function proof() {
  const P = C.proof;
  return `
<section class="proof" id="risultati" aria-labelledby="pf-t">
  <div class="wrap pf-head">
    <h2 id="pf-t" class="pf-title paper">${letters(P.title)}</h2>
    ${P.source ? `<p class="pf-src">${esc(P.source)}</p>` : ''}
  </div>
  <ul class="pf-track" aria-label="${esc(P.listLabel)}">
    ${list(P.cards, (c) => `
    <li class="pf-card">
      ${pfMedia(c)}
      <div class="pf-body">
        <p class="pf-num"><span class="sr-only">${esc(c.metric)}: da ${esc(c.from)} a ${esc(c.to)} ${esc(c.unit)}</span><span class="pf-from" aria-hidden="true">${esc(c.from)}</span><span class="pf-arr" aria-hidden="true">→</span><span class="pf-to" aria-hidden="true">${esc(c.to)}<small>${esc(c.unit)}</small></span></p>
        <p class="pf-metric" aria-hidden="true">${esc(c.metric)}</p>
        <p class="pf-who"><b>${esc(c.name)}</b>, ${esc(c.age)} · ${esc(c.team)}</p>
        <blockquote class="pf-quote"><p>${esc(c.quote)}</p></blockquote>
        <p class="pf-prog">${clockIco}<span>${esc(P.progLabel)} <a href="${c.programHref}">${esc(c.program)}</a> · ${esc(c.duration)}</span></p>
      </div>
    </li>`)}
  </ul>
  <div class="pf-dots">${list(P.cards, (c, i) => `<button type="button" class="pf-dot" aria-label="${esc(P.dot)} ${i + 1} ${esc(C.quizOf)} ${P.cards.length}"></button>`)}</div>
  <div class="wrap pf-cta"><a href="${P.ctaHref}" class="btn btn-red">${esc(P.cta)} <span class="arr" aria-hidden="true">→</span></a></div>
</section>`;
}

// CHI SIAMO (home, dopo Proof): titolo-identità ≈ foto → persona (ruolo, nome, credenziale) → storia → CTA.
// Una foto per persona, con le frecce sotto: cambiando foto cambia anche il testo della persona.
// Desktop: foto a sinistra, testo a destra. Mobile: in colonna (titolo → foto e frecce → persona → storia → CTA).
const arrowL = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>`;
const arrowR = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;
export function homeAbout() {
  const a = C.about;
  const T = C.team;
  const pad = (k) => String(k).padStart(2, '0');
  const off = (i) => (i ? ' aria-hidden="true"' : '');
  return `
<section class="about" id="chi-siamo" aria-labelledby="ab-t">
  <div class="ab-panel">
    <h2 id="ab-t" class="ab-title paper">${letters(a.title)}</h2>
    <div class="ab-visual" role="group" aria-roledescription="carosello" aria-label="${esc(a.credsLabel)}">
      <div class="ab-photos">
        ${list(T, (m, i) => (m.photo
          ? `<img class="ab-photo${i ? '' : ' is-on'}" src="${m.photo}" alt="${esc(m.photoAlt)}" loading="lazy" decoding="async"${off(i)}>`
          : `<div class="ab-photo ph ${PH[i % PH.length]} grain${i ? '' : ' is-on'}"${off(i)}>${esc(a.photoLabel)}</div>`))}
      </div>
      <div class="ab-nav">
        <button type="button" class="ab-arrow ab-prev" aria-label="${esc(a.prev)}" aria-controls="ab-people">${arrowL}</button>
        <p class="ab-count" aria-hidden="true"><b>01</b> / ${pad(T.length)}</p>
        <button type="button" class="ab-arrow ab-next" aria-label="${esc(a.next)}" aria-controls="ab-people">${arrowR}</button>
      </div>
    </div>
    <div class="ab-people" id="ab-people">
      ${list(T, (m, i) => `<div class="ab-person${i ? '' : ' is-on'}"${off(i)}><p class="ab-role">${esc(m.role)}</p><p class="ab-name">${esc(m.name)}</p><p class="ab-cred">${esc(m.cred)}</p></div>`)}
      <p class="sr-only ab-live" aria-live="polite"></p>
    </div>
    <p class="ab-story">${esc(a.story)}</p>
    <div class="ab-cta"><a href="${a.ctaHref}" class="btn ab-btn">${esc(a.cta)} <span class="arr" aria-hidden="true">→</span></a></div>
  </div>
</section>`;
}

// FAQ (home, dopo Chi siamo): titolo → domande a fisarmonica (tutta la riga si tocca) → risposte brevi → CTA.
// Una colonna centrata larga circa 700px; su mobile a tutta larghezza.
export function homeFaq() {
  return `
<section class="hfaq" id="domande" aria-labelledby="hf-t">
  <div class="wrap">
    <h2 id="hf-t" class="hf-title paper">${letters(C.faqTitle)}</h2>
    <div class="hf-list">
      ${list(C.faq, (f, i) => `
      <div class="hf-item">
        <h3 class="hf-h"><button type="button" class="hf-q" id="hf-q${i}" aria-expanded="false" aria-controls="hf-a${i}"><span>${esc(f.q)}</span><span class="hf-ico" aria-hidden="true"></span></button></h3>
        <div class="hf-a" id="hf-a${i}" role="region" aria-labelledby="hf-q${i}"><div class="hf-in"><p>${esc(f.a)}${f.link ? ` <a href="${f.link.href}">${esc(f.link.label)} →</a>` : ''}</p></div></div>
      </div>`)}
    </div>
    <div class="hf-cta"><a href="${C.homeFaqHref}" class="btn btn-red">${esc(C.homeFaqCta)} <span class="arr" aria-hidden="true">→</span></a></div>
  </div>
</section>`;
}

// FINALE (home, dopo le FAQ): pannello rosso, tutto centrato. Titolo → bottone → sintesi → rassicurazione.
// Sotto i testi gira il video della Hero tinto di rosso (parte solo quando si vede; con "riduci movimento" resta il fotogramma).
export function final() {
  const f = C.final;
  return `
<section class="final" aria-labelledby="fn-t">
  <div class="fn-panel">
    ${f.video ? `<video class="fn-video" muted loop playsinline preload="none" aria-hidden="true" data-src="${f.video}" data-src-mobile="${f.videoMobile}" data-poster="${f.poster}" data-poster-mobile="${f.posterMobile}"></video>` : ''}
    <div class="fn-body">
      <h2 id="fn-t" class="fn-title paper">${letters(f.title)}</h2>
      <p class="fn-proof">${esc(f.proof)}</p>
      <div class="fn-cta"><a href="${f.ctaHref}" class="btn fn-btn">${esc(f.cta)} <span class="arr" aria-hidden="true">→</span></a></div>
      <p class="fn-reassure">${list(f.reassure, (r) => `<span>${rcCheck}${esc(r)}</span>`)}</p>
    </div>
  </div>
</section>`;
}

// Sezione PROBLEMA (home, subito sotto la Hero): titolo → 3 situazioni → frase-ponte verso il Metodo
const xIcon = `<svg class="pb-ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.5"/><path d="M8.5 8.5l7 7M15.5 8.5l-7 7"/></svg>`;
export function problem() {
  const p = C.problem;
  const [t1, t2] = p.title.split(/(?<=\.)\s+/); // "Ti alleni tanto." / "Ma in campo non cambia niente."
  return `
<section class="problem" aria-labelledby="problem-t">
  <svg class="pb-ball" viewBox="0 0 600 600" aria-hidden="true"><circle cx="300" cy="300" r="270"/><path d="M30 300h540M300 30v540"/><path d="M110 110c100 100 100 280 0 380M490 110c-100 100-100 280 0 380"/></svg>
  <div class="wrap problem-in">
    <div class="pb-stage">
      <h2 id="problem-t" class="problem-title">
        <span class="pb-w1"><span class="pb-in">${esc(t1)}</span></span>
        <span class="pb-w2"><span class="pb-in paper">${esc(t2)}</span></span>
      </h2>
      <div class="pb-card" aria-hidden="true"><div class="ph grain pb-photo"><span>[Foto]</span></div></div>
    </div>
    <div class="pb-side">
      <ul class="problem-list">
        ${list(p.points, (t) => `<li>${xIcon}<span>${esc(t)}</span></li>`)}
      </ul>
      <p class="problem-bridge">${esc(p.bridge[0])} <strong>${esc(p.bridge[1])}</strong></p>
    </div>
  </div>
</section>`;
}

export function intro(withLink = false) {
  return `
<section class="intro" aria-labelledby="metodo-t">
  <svg class="ball-line" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <circle cx="760" cy="360" r="300" pathLength="1"/><path d="M460 360 Q760 520 1060 360" pathLength="1"/><path d="M760 60 Q600 360 760 660" pathLength="1"/>
  </svg>
  <div class="wrap intro-grid">
    <div class="stack">
      <h2 id="metodo-t" class="sr">${esc(C.methodTitle)}</h2>
      <span class="display w1" aria-hidden="true">${esc(C.methodWords[0])}</span>
      <div class="ph tilt grain" aria-hidden="true"><span>${esc(C.photoBand)}</span></div>
      <span class="display w2 paper" aria-hidden="true">${esc(C.methodWords[1])}</span>
    </div>
    <div class="manifesto">
      <p>${list(C.manifesto.split(' '), (w) => `<span class="wd${C.manifestoHot.includes(w) ? ' hot' : ''}">${esc(w)}</span> `)}</p>
      ${withLink ? `<a href="metodo.html" class="btn btn-line">${esc(C.homeMethodLink)} <span class="arr" aria-hidden="true">→</span></a>` : ''}
      <div class="float-card ph redph" aria-hidden="true">OTS</div>
    </div>
  </div>
</section>`;
}

export function pillars() {
  return `
<section class="pillars" id="basi" aria-labelledby="pillars-t">
  <div class="wrap">
    <div class="panel">
      <div class="panel-head">
        <h2 id="pillars-t" class="display">${esc(C.methodHead[0])}</h2>
        <span class="sl" aria-hidden="true">/</span>
        <span class="display" aria-hidden="true">${esc(C.methodHead[1])}</span>
      </div>
      <div class="marquee" aria-hidden="true"><div class="track">${list([0, 1], () => list(C.marquee, (m) => `<span>${esc(m)}</span>`) + `<span>${esc(C.methodText)}</span>`)}</div></div>
      <div class="p-body">
        <div class="p-visual">
          <div class="p-cards">${list(C.pillars, (p, i) => `<div class="ph ${PH[i]} grain" aria-hidden="true">[Foto: ${esc(p.detail.toLowerCase())}]</div>`)}</div>
          <p class="p-desc" aria-live="polite"><b>${esc(C.pillars[0].detail)}</b>${esc(C.pillars[0].text)}</p>
        </div>
        <ul class="p-list">${list(C.pillars, (p, i) => `<li><button data-i="${i}" aria-current="${i === 0}">${esc(p.name)}</button></li>`)}</ul>
      </div>
      <span class="p-count" aria-hidden="true">01 / 0${C.pillars.length}</span>
    </div>
  </div>
</section>`;
}

export function progCard(p, i) {
  return `
<article class="prog${p.featured ? ' featured' : ''}" data-goal="${esc(p.goal)}" data-rot="${ROT[i % 3]}">
  <div class="top"><span>${esc(p.level)} · ${esc(p.goal)}</span>${p.featured ? `<span class="badge">${esc(C.featured)}</span>` : ''}</div>
  <h3 class="display d3"><a href="${p.slug}.html" class="card-link">${esc(p.name)}</a></h3>
  <p class="soft" style="margin:0;">${esc(p.desc)}</p>
  <ul>${list(p.features, (f) => `<li>${esc(f)}</li>`)}</ul>
  <div class="price">${esc(p.price)}</div>
  <div class="prog-actions">
    <a href="${p.slug}.html" class="btn ${p.featured ? 'btn-ink' : 'btn-red'}">${esc(C.details)}</a>
  </div>
</article>`;
}

// Sezione PROGRAMMI della home (stile carte già esistente): titolo → bottoni "Tutti i programmi" / "Fai il quiz"
// → interruttore One Time / Monthly → 3 card (quella evidenziata al centro) → garanzia → "Vedi tutti i programmi"
const clockIco = '<svg class="dur-ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
const shieldIco = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l8 3v6c0 4.6-3.4 8.3-8 9-4.6-.7-8-4.4-8-9V6l8-3z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg>';
function homeProgCard(p, i) {
  const b = C.billing;
  return `
<article class="prog${p.featured ? ' featured' : ''}" data-goal="${esc(p.goal)}" data-rot="${ROT[i % 3]}">
  <div class="top"><span>${esc(p.level)} · ${esc(p.goal)}</span>${p.featured ? `<span class="badge">${esc(C.featured)}</span>` : ''}</div>
  <h3 class="display d3"><a href="${p.slug}.html" class="card-link">${esc(p.name)}</a></h3>
  <p class="aim">${esc(p.aim)}</p>
  <p class="dur">${clockIco}<span>${esc(p.weeks)}</span></p>
  <ul>${list(p.results, (r) => `<li>${esc(r)}</li>`)}</ul>
  <div class="price"><span class="pv" data-once="${esc(p.price)}" data-monthly="${esc(p.priceMonthly)}">${esc(p.price)}</span><small class="per" hidden>${esc(b.perMonth)}</small></div>
  <div class="prog-actions">
    <a href="${p.slug}.html" class="btn ${p.featured ? 'btn-ink' : 'btn-red'}">${esc(C.details)}</a>
  </div>
</article>`;
}

export function homePrograms() {
  const b = C.billing;
  return `
<section id="programmi" class="programs hp" aria-labelledby="prog-t">
  <div class="wrap">
    <div class="prog-head">
      <div class="ph peek sun grain" aria-hidden="true"></div>
      <h2 id="prog-t" class="display big paper">${list(C.homeProgTitle.split(' '), (w) => `<span class="ln"><span>${esc(w)}</span></span>`)}</h2>
      <div class="reveal">
        <p class="lead soft">${esc(C.homeProgText)}</p>
        <div class="hp-actions">
          <a href="programmi.html" class="btn btn-line">${esc(C.homeAll)} <span class="arr" aria-hidden="true">→</span></a>
          <a href="${C.homeQuizHref}" class="btn btn-line">${esc(C.homeQuiz)} <span class="arr" aria-hidden="true">→</span></a>
        </div>
      </div>
    </div>
    <div class="billing">
      <div class="bill-toggle" role="radiogroup" aria-label="${esc(b.label)}" data-mode="once">
        <span class="bill-thumb" aria-hidden="true"></span>
        <button type="button" role="radio" aria-checked="true" data-mode="once">${esc(b.once)}</button>
        <button type="button" role="radio" aria-checked="false" tabindex="-1" data-mode="monthly">${esc(b.monthly)}</button>
      </div>
    </div>
    <div class="cards">${list(C.programs, homeProgCard)}</div>
    <div class="guarantee">
      <span class="g-ico">${shieldIco}</span>
      <p><b>${esc(C.guarantee.title)}</b> ${esc(C.guarantee.text)}</p>
    </div>
    <div class="hp-end"><a href="programmi.html" class="btn btn-line">${esc(C.homeAllEnd)} <span class="arr" aria-hidden="true">→</span></a></div>
  </div>
</section>`;
}

export function programsBlock({ home = false } = {}) {
  const listing = !home;
  return `
<section id="programmi" class="programs" aria-labelledby="prog-t">
  <div class="wrap">
    ${listing ? `<h2 id="prog-t" class="sr">${esc(C.progTitle)}</h2>` : `<div class="prog-head">
      <div class="ph peek sun grain" aria-hidden="true"></div>
      <h2 id="prog-t" class="display big paper">${list((home ? C.homeProgTitle : C.progTitle).split(' '), (w) => `<span class="ln"><span>${esc(w)}</span></span>`)}</h2>
      <div class="reveal">
        <p class="lead soft">${esc(home ? C.homeProgText : C.progText)}</p>
        ${home ? `<a href="programmi.html" class="btn btn-line" style="margin-top:20px;">${esc(C.homeAll)} <span class="arr" aria-hidden="true">→</span></a>` : ''}
      </div>
    </div>`}
    ${home ? '' : `
    <div class="filters" role="group" aria-label="${esc(C.filterLabel)}">
      ${list([C.filterAll, ...C.goals], (g, i) => `<button class="chip" aria-pressed="${i === 0}" data-goal="${i === 0 ? '' : esc(g)}">${esc(g)}</button>`)}
    </div>`}
    <div class="cards">${list(C.programs, progCard)}</div>
    <p class="note soft">${esc(C.progNote)}</p>
  </div>
</section>`;
}

export function quiz() {
  return `
<section id="quiz" class="quiz" aria-labelledby="quiz-t">
  <div class="wrap">
    <div class="quiz-card">
      <span class="quiz-word" aria-hidden="true">Quiz</span>
      <div style="position:relative;z-index:1;">
        <h2 id="quiz-t" class="display">${esc(C.quizTitle)}</h2>
        <p class="lead">${esc(C.quizText)}</p>
      </div>
      <div class="qbox">
        <div class="qmeta"><span class="qcount"></span><span class="qdots">${list(C.quiz, () => '<i></i>')}</span></div>
        <div class="qstage" aria-live="polite"></div>
      </div>
    </div>
  </div>
</section>`;
}

export function team(withHead = true) {
  const words = C.teamTitle.split(' ');
  if (!withHead) return team.body(`<h2 id="team-t" class="sr">${esc(C.teamTitle)}</h2>`);
  return `
<section id="team" class="team" aria-labelledby="team-t">
  <div class="wrap">
    ${'<!--head-->'}<div class="sec-head">
      <h2 id="team-t" class="display d2"><span class="ln"><span>${esc(words.slice(0, -1).join(' '))} <em class="red" style="font-style:normal">${esc(words.at(-1))}</em></span></span></h2>
      <p class="lead soft reveal">${esc(C.teamText)}</p>
    </div>${'<!--/head-->'}
    <div class="members">
      ${list(C.team, (m, i) => `
      <div class="member">
        <div class="ph ${PH[i]} grain">${esc(C.photo)}</div>
        <div class="name">${esc(m.name)}</div>
        <div class="soft">${esc(m.role)}</div>
      </div>`)}
    </div>
  </div>
</section>`;
}

// Team section without its big heading (the page hero already says it).
team.body = (head) => team().replace(/<!--head-->[\s\S]*<!--\/head-->/, head);

export function quotes(link = false) {
  return `
<section id="testimonianze" class="quotes" aria-labelledby="quotes-t">
  <div class="wrap">
    <div class="quotes-head">
      <h2 id="quotes-t" class="display d2" style="max-width:12ch;">${esc(C.quotesTitle)}</h2>
      ${link ? `<a href="chi-siamo.html" class="btn btn-line">${esc(C.homeTeamLink)} <span class="arr" aria-hidden="true">→</span></a>` : ''}
    </div>
    <div class="qcards">
      ${list(C.quotes, (q) => `<figure class="qcard"><blockquote>${esc(q.text)}</blockquote><figcaption>${esc(q.who)}</figcaption></figure>`)}
    </div>
  </div>
</section>`;
}

export function pro() {
  return `
<section id="pro" class="pro" aria-labelledby="pro-t">
  <div class="wrap">
    <div class="pro-card">
      <div>
        <span class="tag">${esc(C.proTag)}</span>
        <h2 id="pro-t" class="display d2">${esc(C.proTitle)}</h2>
        <p class="lead soft" style="margin-top:20px;">${esc(C.proText)}</p>
      </div>
      <form class="waitlist" novalidate>
        <label class="lbl" for="waitlist-email">${esc(C.proLabel)}</label>
        <div class="field-row">
          <input id="waitlist-email" class="field" type="email" required autocomplete="email" placeholder="nome@email.it" aria-describedby="waitlist-msg">
          <button class="btn btn-red" type="submit"><span class="btn-label">${esc(C.proBtn)}</span></button>
        </div>
        <p id="waitlist-msg" class="form-msg soft" aria-live="polite"></p>
      </form>
    </div>
  </div>
</section>`;
}

export function faq(items = C.faq, title = C.faqTitle, extra = '') {
  return `
<section id="faq" class="faq" aria-labelledby="faq-t">
  <div class="wrap faq-grid">
    <div><h2 id="faq-t" class="display d2">${esc(title)}</h2>${extra}</div>
    <div class="faq-list">
      ${list(items, (f, i) => `
      <div class="faq-item">
        <button class="faqbtn" id="faq-q${i}" aria-expanded="false" aria-controls="faq-a${i}" data-faq="${i}"><span>${esc(f.q)}</span><span class="plus" aria-hidden="true">+</span></button>
        <div class="faq-a" id="faq-a${i}" role="region" aria-labelledby="faq-q${i}" aria-hidden="true"><p>${esc(f.a)}</p></div>
      </div>`)}
    </div>
  </div>
</section>`;
}

export function contactBox() {
  return `
<div class="contact-box">
  <h3>${esc(C.contactTitle)}</h3>
  <p class="soft">${esc(C.contactText)}</p>
  <p class="mail">${esc(C.contactMail)}</p>
</div>`;
}

export function cta() {
  return `
<section class="cta" aria-labelledby="cta-t">
  <span class="cta-word paper" aria-hidden="true">${esc(C.marquee.slice(0, 3).join(' · '))}</span>
  <div class="wrap cta-mid">
    <h2 id="cta-t">${esc(C.ctaTitle)}</h2>
    <a href="programmi.html" class="btn btn-red">${esc(C.ctaBtn)} <span class="arr" aria-hidden="true">→</span></a>
  </div>
  <span class="cta-word k" aria-hidden="true">${esc(C.heroTitle.join(' '))}</span>
</section>`;
}

/* Single program page. */
export function programPage(p) {
  const others = C.programs.filter((o) => o.slug !== p.slug);
  return `
<section class="phero prog-hero">
  <div class="wrap phero-grid">
    <div class="phero-text">
      <nav class="crumbs" aria-label="Percorso"><a href="index.html">${esc(C.home)}</a><span aria-hidden="true">/</span><a href="programmi.html">${esc(C.homeProgTitle)}</a><span aria-hidden="true">/</span><span aria-current="page">${esc(p.name)}</span></nav>
      <p class="slash">/ ${esc(p.goal)} · ${esc(p.level)}</p>
      <h1 class="display phero-title paper">${words(p.name)}</h1>
      <p class="lead soft reveal">${esc(p.desc)}</p>
      <div class="buy reveal" id="buy">
        <div><div class="price">${esc(p.price)}</div><div class="soft small">${esc(C.onetime)}</div></div>
        <a href="#checkout" class="btn btn-red">${esc(C.buy)} <span class="arr" aria-hidden="true">→</span></a>
      </div>
    </div>
    <div class="ph phero-photo dusk grain" aria-hidden="true">[Foto: ${esc(p.name)}]</div>
  </div>
</section>

<section class="incl" aria-labelledby="incl-t">
  <div class="wrap">
    <div class="panel incl-panel">
      <h2 id="incl-t" class="display d3">${esc(C.includesTitle)}</h2>
      <ul class="incl-list">${list(C.includes, (x, i) => `<li><span class="n" aria-hidden="true">${['✶', '▶', '◉', '↗'][i]}</span>${esc(x)}</li>`)}</ul>
      <div class="incl-meta"><span>${esc(p.weeks)}</span>${list(p.features, (f) => `<span>${esc(f)}</span>`)}</div>
    </div>
  </div>
</section>

<section class="phases" aria-labelledby="ph-t">
  <div class="wrap phases-grid">
    <h2 id="ph-t" class="display d2">${esc(C.weeksTitle)}</h2>
    <ol class="phase-list">
      <span class="phase-line" aria-hidden="true"><i></i></span>
      ${list(C.phases, (f) => `<li><b class="display">${esc(f.name)}</b><span class="wk">${esc(f.weeks)}</span><p class="soft">${esc(f.text)}</p></li>`)}
    </ol>
  </div>
</section>

<section class="forwho" aria-labelledby="fw-t">
  <div class="wrap forwho-grid">
    <h2 id="fw-t" class="display d2 red paper">${esc(C.forWhoTitle)}</h2>
    <ul>${list(C.forWho, (x) => `<li>${esc(x)}</li>`)}</ul>
  </div>
</section>

${faq(C.faq.slice(0, 3))}

<section class="programs others" aria-labelledby="oth-t">
  <div class="wrap">
    <div class="quotes-head"><h2 id="oth-t" class="display d2">${esc(C.otherProgs)}</h2><a href="programmi.html" class="btn btn-line">${esc(C.homeAll)} <span class="arr" aria-hidden="true">→</span></a></div>
    <div class="cards cards-2">${list(others, progCard)}</div>
  </div>
</section>

<div class="buybar" hidden>
  <div class="wrap buybar-row">
    <div><b>${esc(p.name)}</b><span>${esc(p.price)}</span></div>
    <a href="#checkout" class="btn btn-red btn-sm">${esc(C.buy)}</a>
  </div>
</div>`;
}
