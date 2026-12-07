// Genera index.html y proyectos/*.html a partir de _src/content.mjs
// Uso: npm run build
import { writeFile, mkdir } from 'node:fs/promises';
import sharp from 'sharp';
import { site, home, filters, projects, hershey, experience, education, about, skills } from './content.mjs';

/* ---------------- utilidades ---------------- */
const attr = (s) => String(s).replace(/&(?!(#?\w+;))/g, '&amp;').replace(/"/g, '&quot;');
const strip = (s) => String(s).replace(/<[^>]+>/g, '');
// Texto bilingüe: devuelve el atributo data-en solo si difiere
const en = (o) => (o.en && o.en !== o.es ? ` data-en="${attr(o.en)}"` : '');
const T = (tag, o, cls = '', extra = '') => `<${tag}${cls ? ` class="${cls}"` : ''}${extra}${en(o)}>${o.es}</${tag}>`;

const dims = {};
async function size(name) {
  if (!dims[name]) {
    const m = await sharp(`assets/img/${name}.webp`).metadata();
    dims[name] = [m.width, m.height];
  }
  return dims[name];
}
// <img> responsivo con versión pequeña y grande
async function img(name, alt, { base = '', sizes = '100vw', eager = false, cls = '', style = '' } = {}) {
  const [w, h] = await size(name);
  const [sw] = await size(`${name}-sm`);
  return `<img src="${base}assets/img/${name}-sm.webp" srcset="${base}assets/img/${name}-sm.webp ${sw}w, ${base}assets/img/${name}.webp ${w}w" sizes="${sizes}" width="${w}" height="${h}" alt="${attr(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async"${cls ? ` class="${cls}"` : ''}${style ? ` style="${style}"` : ''}>`;
}

/* ---------------- piezas comunes ---------------- */
const head = ({ title, desc, base, path, image = 'assets/og.jpg', extra = '' }) => `<!DOCTYPE html>
<html lang="es" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'sha256-qUZuSTcTsQufd3WelEuR+ijPvcAGvYZR9VqzkD5TH/0='; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; media-src 'self'; object-src 'none'; frame-src 'none'; base-uri 'self'; form-action 'none'; upgrade-insecure-requests">
<meta name="referrer" content="strict-origin-when-cross-origin">
<title>${title}</title>
<meta name="description" content="${attr(desc)}">
<meta name="author" content="${site.name}">
<meta name="theme-color" content="#f7f3ee">
<link rel="canonical" href="${site.url}${path}">
<meta property="og:type" content="website">
<meta property="og:locale" content="es_CO">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:site_name" content="${site.name}">
<meta property="og:title" content="${attr(title)}">
<meta property="og:description" content="${attr(desc)}">
<meta property="og:url" content="${site.url}${path}">
<meta property="og:image" content="${site.url}${image}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${base}assets/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${base}assets/apple-touch-icon.png">
<link rel="preload" href="${base}assets/fonts/bodoni-moda.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${base}assets/fonts/hanken-grotesk.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${base}assets/css/main.css">
<script>try{if(localStorage.getItem('pv-lang')==='en')document.documentElement.classList.add('lang-en')}catch(e){}</script>
<script src="${base}assets/js/main.js" defer></script>
${extra}
</head>`;

const navItems = [
  { id: 'proyectos', t: { es: 'Proyectos', en: 'Work' } },
  { id: 'experiencia', t: { es: 'Experiencia', en: 'Experience' } },
  { id: 'sobre-mi', t: { es: 'Sobre mí', en: 'About' } },
  { id: 'contacto', t: { es: 'Contacto', en: 'Contact' } },
];

const header = (base, home = false) => {
  const href = (id) => (home ? `#${id}` : `${base}index.html#${id}`);
  return `<a class="skip" href="#main"${en({ es: 'Saltar al contenido', en: 'Skip to content' })}>Saltar al contenido</a>
<header class="header">
  <div class="wrap header__inner">
    <a class="brand" href="${home ? '#top' : `${base}index.html`}" aria-label="Paula Vargas Rincón — inicio"><b>Paula</b><i>Vargas</i></a>
    <nav class="nav" aria-label="Principal">
      ${navItems.map((n) => `<a class="link link-grow" href="${href(n.id)}"${en(n.t)}>${n.t.es}</a>`).join('\n      ')}
    </nav>
    <div class="header__tools">
      <div class="lang" role="group" aria-label="Idioma / Language">
        <button type="button" data-lang="es" aria-pressed="true">ES</button><span>/</span><button type="button" data-lang="en" aria-pressed="false">EN</button>
      </div>
      <a class="btn" href="${base}${site.cv}" download><span${en({ es: 'Descargar CV', en: 'Download CV' })}>Descargar CV</span><span class="arrow" aria-hidden="true">↓</span></a>
      <button class="menu-btn" type="button" aria-label="Menú" aria-expanded="false" aria-controls="mobile-menu"><span></span><span></span></button>
    </div>
  </div>
</header>
<div class="mobile-menu" id="mobile-menu">
  <nav aria-label="Móvil">
    ${navItems.map((n, i) => `<a href="${href(n.id)}"><span class="num">0${i + 1}</span><span${en(n.t)}>${n.t.es}</span></a>`).join('\n    ')}
  </nav>
  <div>
    <a class="btn btn--solid" href="${base}${site.cv}" download><span${en({ es: 'Descargar CV', en: 'Download CV' })}>Descargar CV</span><span class="arrow" aria-hidden="true">↓</span></a>
    <p class="label muted" style="margin-top:24px">${site.email}</p>
  </div>
</div>`;
};

const socials = () =>
  [
    site.linkedin && { href: site.linkedin, label: 'LinkedIn' },
    site.tiktok && { href: site.tiktok, label: 'TikTok' },
    site.instagram && { href: site.instagram, label: 'Instagram — NailsCareByPaula' },
    site.github && { href: site.github, label: 'GitHub' },
  ].filter(Boolean);

const footer = (base) => `<footer class="footer">
  <div class="wrap">
    <span>© <span data-year>2026</span> ${site.name}</span>
    <span${en({ es: 'Diseñado con intención en Bogotá', en: 'Designed with intention in Bogotá' })}>Diseñado con intención en Bogotá</span>
    <a class="link" href="${base}index.html#top"${en({ es: 'Volver arriba ↑', en: 'Back to top ↑' })}>Volver arriba ↑</a>
  </div>
</footer>`;

const personLd = () => `<script type="application/ld+json">${JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  jobTitle: 'Fashion Business Strategist',
  email: `mailto:${site.email}`,
  url: site.url,
  image: `${site.url}assets/img/paula-retrato.webp`,
  address: { '@type': 'PostalAddress', addressLocality: 'Bogotá', addressCountry: 'CO' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Universidad Sergio Arboleda' },
  knowsLanguage: ['es', 'en'],
  sameAs: socials().map((s) => s.href),
})}</script>`;

/* ---------------- INICIO ---------------- */
async function buildHome() {
  const base = '';
  const pos = { 'chicos-polo': 'object-position:50% 20%', dfzm: 'object-position:0% 50%', nailscarebypaula: 'object-position:20% 50%' };
  const cardSizes = ['(min-width:768px) 58vw, 100vw', '(min-width:768px) 34vw, 100vw', '(min-width:768px) 42vw, 100vw', '(min-width:768px) 50vw, 100vw', '(min-width:768px) 50vw, 100vw', '(min-width:768px) 34vw, 100vw'];

  const works = (
    await Promise.all(
      projects.map(async (p, i) => `
      <article class="work w${i + 1}" data-cats="${p.cats.join(' ')}">
        <a href="proyectos/${p.slug}.html" data-cursor aria-label="${attr(strip(p.title.es))} — ${attr(strip(p.category.es))}">
          <div class="work__media work__media--${p.coverRatio} clip">
            ${await img(p.cover, `${p.plain} — ${strip(p.category.es)}`, { base, sizes: cardSizes[i], style: pos[p.slug] || '' })}
            ${T('span', p.tag, 'work__tag')}
          </div>
          <div class="work__info reveal">
            <span class="num">0${i + 1}</span>
            <h3 class="work__title"><span${en(p.title)}>${p.title.es}</span></h3>
            ${T('p', p.category, 'work__cat')}
          </div>
        </a>
      </article>`)
    )
  ).join('');

  const marqueeGroup = (hidden) => `<div class="marquee__group"${hidden ? ' aria-hidden="true"' : ''}>${home.marquee.map((m) => `${T('span', m, 'marquee__item')}<i class="marquee__dot"></i>`).join('')}</div>`;

  const html = `${head({ title: home.title.es, desc: home.description.es, base, path: '', extra: personLd() })}
<body id="top">
${header(base, true)}
<div class="cursor" aria-hidden="true"><span${en({ es: 'Ver caso', en: 'View case' })}>Ver caso</span></div>
<main id="main">

  <!-- HERO -->
  <section class="hero wrap" aria-labelledby="hero-title">
    <div class="hero__meta label fade-in" style="--d:.2s">
      ${home.meta.map((m) => T('span', m)).join('\n      ')}
    </div>
    <div class="hero__stage">
      <h1 class="hero-name" id="hero-title" aria-label="Paula Vargas">
        <span class="line"><span>Paula</span></span>
        <span class="line"><span><em>Vargas</em></span></span>
      </h1>
      <div class="hero__collage" aria-hidden="true">
        <figure class="hero__card hero__card--1">${await img('diesel-03', '', { base, sizes: '22vw', eager: true })}<figcaption><span>Diesel</span><span>05</span></figcaption></figure>
        <figure class="hero__card hero__card--2">${await img('santisteban-01', '', { base, sizes: '18vw', eager: true })}<figcaption><span>Santisteban</span><span>02</span></figcaption></figure>
        <figure class="hero__card hero__card--3">${await img('undgld-01', '', { base, sizes: '15vw' })}<figcaption><span>UNDGLD®</span><span>03</span></figcaption></figure>
      </div>
    </div>
    <div class="hero__foot">
      <div class="fade-in" style="--d:1s">
        <p class="hero__role"${en(home.role)}>${home.role.es}</p>
      </div>
      <div class="fade-in" style="--d:1.15s">
        ${T('p', home.intro, 'hero__intro')}
        <div class="hero__cta" style="margin-top:22px">
          <a class="btn btn--solid" href="#proyectos"><span${en({ es: 'Ver proyectos', en: 'View work' })}>Ver proyectos</span><span class="arrow" aria-hidden="true">→</span></a>
          <a class="link label" href="#contacto"${en({ es: 'Contactar', en: 'Get in touch' })}>Contactar</a>
        </div>
      </div>
      <div class="hero__stat fade-in" style="--d:1.3s">
        <b>+180K</b>
        <span class="label muted"${en({ es: 'Comunidad<br>en TikTok', en: 'TikTok<br>community' })}>Comunidad<br>en TikTok</span>
      </div>
    </div>
  </section>

  <!-- MARQUEE -->
  <div class="marquee" aria-label="${attr(home.marquee.map((m) => m.es).join(', '))}">
    <div class="marquee__track">${marqueeGroup(false)}${marqueeGroup(true)}</div>
  </div>

  <!-- MANIFIESTO -->
  <section class="section wrap" id="perfil" aria-label="Perfil">
    <div class="sec-head__label label reveal" style="margin-bottom:36px"><span class="num">—</span><span${en({ es: 'Perfil', en: 'Profile' })}>Perfil</span></div>
    <p class="statement"${en(home.statement)}>${home.statement.es}</p>
    <div class="stats">
      ${home.stats
        .map(
          (s, i) => `<div class="stat reveal" style="--d:${i * 0.08}s">
        <span class="label muted">0${i + 1}</span>
        <b>${s.pre ? `<sup>${s.pre}</sup>` : ''}<span data-count="${s.n}">${s.n}</span>${s.suf ? `<sup>${s.suf}</sup>` : ''}</b>
        ${T('p', s.label, 'muted')}
      </div>`
        )
        .join('\n      ')}
    </div>
  </section>

  <!-- PROYECTOS -->
  <section class="section wrap" id="proyectos" aria-labelledby="work-title" style="padding-top:0">
    <hr class="rule" style="margin-bottom:var(--section)">
    <div class="sec-head">
      <div>
        <div class="sec-head__label label reveal"><span class="num">01</span><span${en({ es: 'Proyectos seleccionados', en: 'Selected work' })}>Proyectos seleccionados</span></div>
        <h2 class="h2 reveal" id="work-title" style="margin-top:18px"${en({ es: 'Marca, negocio<br>y <em>cultura</em> de moda', en: 'Brand, business<br>and fashion <em>culture</em>' })}>Marca, negocio<br>y <em>cultura</em> de moda</h2>
      </div>
      <div class="filters reveal" role="group" aria-label="Filtrar proyectos">
        ${filters.map((f, i) => `<button class="chip" type="button" data-filter="${f.id}" aria-pressed="${i === 0}"${en(f.label)}>${f.label.es}</button>`).join('')}
      </div>
    </div>
    <div class="works">${works}
    </div>
  </section>

  <!-- EXPERIENCIA -->
  <section class="section dark" id="experiencia" aria-labelledby="xp-title">
    <div class="wrap">
      <div class="sec-head">
        <div>
          <div class="sec-head__label label reveal"><span class="num">02</span><span${en({ es: 'Experiencia', en: 'Experience' })}>Experiencia</span></div>
          <h2 class="h2 reveal" id="xp-title" style="margin-top:18px"${en({ es: 'Liderar, vender,<br><em>investigar</em>', en: 'Leading, selling,<br><em>researching</em>' })}>Liderar, vender,<br><em>investigar</em></h2>
        </div>
      </div>

      <article class="xp-feature">
        <div>
          <span class="xp-feature__badge label reveal"><i></i><span${en(hershey.badge)}>${hershey.badge.es}</span></span>
          <h3 class="xp-feature__name reveal" style="margin-top:28px">Hershey<em>park</em></h3>
          <p class="xp-feature__role reveal" style="margin-top:14px">${hershey.role.es}</p>
          <div class="xp-photos">
            <figure class="reveal">${await img('paula-chicago', 'Paula en Chicago, Estados Unidos', { sizes: '(min-width:1024px) 18vw, 45vw' })}<figcaption class="label">Chicago, IL</figcaption></figure>
            <figure class="reveal" style="--d:.12s">${await img('paula-washington', 'Paula en Washington D. C., Estados Unidos', { sizes: '(min-width:1024px) 18vw, 45vw' })}<figcaption class="label">Washington, D.C.</figcaption></figure>
          </div>
        </div>
        <div class="reveal">
          <ul class="bullets">${hershey.bullets.map((b) => T('li', b)).join('')}</ul>
          <dl class="xp-feature__facts" style="margin-top:32px">
            ${hershey.facts.map((f) => `<div><dt class="label muted"${en(f.k)}>${f.k.es}</dt><dd${en(f.v)}>${f.v.es}</dd></div>`).join('')}
          </dl>
        </div>
      </article>

      ${experience
        .map(
          (x) => `<article class="xp reveal">
        <p class="xp__when label muted"${en(x.when)}>${x.when.es}</p>
        <div>${T('h3', x.title, 'xp__title')}${T('p', x.org, 'xp__org muted')}</div>
        ${T('p', x.text)}
      </article>`
        )
        .join('\n      ')}

      <div class="edu">
        <div class="sec-head__label label reveal"><span class="num">—</span><span${en({ es: 'Educación', en: 'Education' })}>Educación</span></div>
        ${education.map((e) => `<div class="edu__item reveal"><p class="label muted"${en(e.when)}>${e.when.es}</p>${T('h4', e.title)}${T('p', e.org, 'muted')}</div>`).join('')}
      </div>
    </div>
  </section>

  <!-- SOBRE MÍ -->
  <section class="section wrap" id="sobre-mi" aria-labelledby="about-title">
    <div class="sec-head__label label reveal" style="margin-bottom:36px"><span class="num">03</span><span id="about-title"${en({ es: 'Sobre mí', en: 'About me' })}>Sobre mí</span></div>
    <div class="about">
      <div class="about__text">
        <p class="h3 reveal" style="font-size:var(--fs-lead);line-height:1.2;margin-bottom:32px"${en(about.lead)}>${about.lead.es}</p>
        <div class="prose reveal">${about.body.map((b) => T('p', b)).join('')}</div>
        <dl class="facts reveal" style="margin-top:44px">
          ${about.facts.map((f) => `<div><dt class="label muted"${en(f.k)}>${f.k.es}</dt><dd${en(f.v)}>${f.v.es}</dd></div>`).join('')}
        </dl>
      </div>
      <aside class="about__aside reveal">
        <figure class="portrait clip">
          ${await img('paula-retrato', 'Retrato de Paula Vargas Rincón', { sizes: '(min-width:1024px) 34vw, 100vw' })}
        </figure>
        <div class="about__card">
          ${T('h3', about.card.title, 'h3')}
          <ul class="bullets">${about.card.items.map((b) => T('li', b)).join('')}</ul>
          <span class="about__mono" aria-hidden="true">PV</span>
        </div>
      </aside>
    </div>

    <div style="margin-top:var(--section)">
      <div class="sec-head__label label reveal" style="margin-bottom:28px"><span class="num">—</span><span${en({ es: 'Habilidades', en: 'Skills' })}>Habilidades</span></div>
      <div class="skills">
        ${skills.map((s, i) => `<div class="reveal" style="--d:${i * 0.08}s">${T('h3', s.title)}<ul>${s.items.map((it) => T('li', it)).join('')}</ul></div>`).join('\n        ')}
      </div>
    </div>
  </section>

  <!-- CONTACTO -->
  <section class="section contact" id="contacto" aria-labelledby="contact-title">
    <div class="wrap">
      <div class="sec-head__label label reveal" style="margin-bottom:28px"><span class="num">04</span><span${en({ es: 'Contacto', en: 'Contact' })}>Contacto</span></div>
      <h2 class="contact__big reveal" id="contact-title"${en({ es: 'Hablemos<em>.</em>', en: 'Let’s talk<em>.</em>' })}>Hablemos<em>.</em></h2>
      <div class="contact__row">
        <div class="reveal">
          <p class="label muted" style="margin-bottom:12px"${en({ es: 'Escríbeme', en: 'Write to me' })}>Escríbeme</p>
          <a class="contact__mail link" href="mailto:${site.email}">${site.email}</a><br>
          <button class="copy" type="button" data-copy="${site.email}"><span class="copy__label"${en({ es: 'Copiar correo', en: 'Copy email' })}>Copiar correo</span><span aria-hidden="true">⧉</span></button>
        </div>
        <div class="reveal">
          <div class="contact__links">
            <a class="btn btn--solid" href="${site.cv}" download><span${en({ es: 'Descargar CV (PDF)', en: 'Download CV (PDF)' })}>Descargar CV (PDF)</span><span class="arrow" aria-hidden="true">↓</span></a>
            ${socials().map((s) => `<a class="btn" href="${s.href}" target="_blank" rel="noopener noreferrer">${s.label}<span class="arrow arrow--ne" aria-hidden="true">↗</span></a>`).join('\n            ')}
          </div>
        </div>
      </div>
    </div>
  </section>
</main>
${footer(base)}
</body>
</html>
`;
  await writeFile('index.html', html);
}

/* ---------------- CASO DE ESTUDIO ---------------- */
async function buildCase(p, i) {
  const base = '../';
  const next = projects[(i + 1) % projects.length];
  const total = String(projects.length).padStart(2, '0');
  const n = String(i + 1).padStart(2, '0');
  const title = `${strip(p.title.es)} — ${strip(p.category.es)} | Paula Vargas Rincón`;

  const shotSizes = { wide: '(min-width:768px) 84vw, 100vw', left: '(min-width:768px) 66vw, 100vw', right: '(min-width:768px) 66vw, 100vw', half: '(min-width:768px) 50vw, 100vw', third: '(min-width:768px) 33vw, 100vw' };
  const gallery = (
    await Promise.all(
      p.gallery.map(async (g, k) => {
        const imgTag = await img(g.img, `${p.plain}: ${g.cap.es}`, { base, sizes: shotSizes[g.size] });
        const inner = g.browser
          ? `<div class="browser"><div class="browser__bar"><i></i><i></i><i></i><span>${g.browser}</span></div><div class="frame">${imgTag}</div></div>`
          : `<div class="frame">${imgTag}</div>`;
        return `<figure class="shot shot--${g.size} reveal" style="--d:${(k % 2) * 0.1}s">
        <button type="button" data-full="${base}assets/img/${g.img}.webp" aria-label="Ampliar: ${attr(g.cap.es)}">${inner}</button>
        <figcaption><span class="num">${String(k + 1).padStart(2, '0')}</span><span${en(g.cap)}>${g.cap.es}</span></figcaption>
      </figure>`;
      })
    )
  ).join('\n      ');

  const brandSys = p.brandSystem
    ? `<section class="wrap" style="padding-bottom:clamp(48px,7vw,96px)" aria-label="Sistema de marca">
    <div class="block__label label reveal" style="margin-bottom:28px"><span class="num">—</span><span${en({ es: 'Sistema de marca', en: 'Brand system' })}>Sistema de marca</span></div>
    <div class="brandsys">
      <div class="swatches reveal">
        ${[
          ['Blush', '#FFECF0', '#4e403d'], ['Lila', '#E3B6FB', '#4e403d'], ['Malva', '#925364', '#fff'],
          ['Crema', '#F3EFEC', '#4e403d'], ['Cacao', '#4E403D', '#fff'], ['Caramelo', '#BA7B58', '#fff'],
        ].map(([nm, hex, c]) => `<div class="swatch" style="background:${hex};color:${c}"><span>${nm}</span><span style="opacity:.75">${hex}</span></div>`).join('')}
      </div>
      <div class="specimen reveal" style="--d:.1s">
        <img src="${base}assets/img/nails-logo.webp" width="300" height="300" alt="Logotipo de Nails Care by Paula" loading="lazy" style="width:120px;margin-bottom:8px">
        <span class="label muted">Playfair Display — 600</span>
        <span class="pf">Nails Care</span>
        <span class="label muted" style="margin-top:12px">Poppins — 400</span>
        <span class="pp"${en({ es: 'Uñas sanas y bonitas, sin salir de casa.', en: 'Healthy, beautiful nails without leaving home.' })}>Uñas sanas y bonitas, sin salir de casa.</span>
      </div>
    </div>
  </section>`
    : '';

  const extraHead = p.brandSystem
    ? `<style>@font-face{font-family:"Playfair Display";src:url(../assets/fonts/playfair-600.woff2) format("woff2");font-weight:600;font-display:swap}@font-face{font-family:"Poppins";src:url(../assets/fonts/poppins-400.woff2) format("woff2");font-weight:400;font-display:swap}.specimen .pf{font-weight:600}</style>`
    : '';

  const html = `${head({ title, desc: strip(p.sub.es), base, path: `proyectos/${p.slug}.html`, extra: extraHead })}
<body>
<div class="progress" aria-hidden="true"></div>
${header(base)}
<main id="main">
  <section class="case-hero wrap">
    <div class="case-hero__top label">
      <a class="back link" href="${base}index.html#proyectos"><span aria-hidden="true">←</span><span${en({ es: 'Todos los proyectos', en: 'All work' })}>Todos los proyectos</span></a>
      <span><span class="num" style="font-size:1rem">${n}</span> / ${total}</span>
    </div>
    <p class="label muted fade-in" style="margin-top:clamp(36px,6vw,80px);--d:.1s"${en(p.category)}>${p.category.es}</p>
    <h1 class="case-title" style="margin-top:18px"><span class="line"><span${en(p.title)}>${p.title.es}</span></span></h1>
    <p class="case-sub fade-in" style="--d:.5s"${en(p.sub)}>${p.sub.es}</p>
    <dl class="case-meta fade-in" style="--d:.7s">
      ${p.meta.map((m) => `<div><dt class="label muted"${en(m.k)}>${m.k.es}</dt><dd${en(m.v)}>${m.v.es}</dd></div>`).join('\n      ')}
    </dl>
  </section>

  <figure class="case-cover wrap">
    ${
      p.gallery.every((g) => g.page)
        ? `<div class="frame pages clip">${(await Promise.all(p.gallery.map((g) => img(g.img, `${p.plain}: ${g.cap.es}`, { base, sizes: '30vw', eager: true })))).join('')}</div>`
        : `<div class="frame clip">${await img(p.cover, `${p.plain} — portada`, { base, sizes: '100vw', eager: true, style: '' })}</div>`
    }
  </figure>

  <section class="wrap">
    <div class="block">
      <div class="block__label label reveal"><span class="num">01</span><span${en({ es: 'El reto', en: 'The challenge' })}>El reto</span></div>
      <div class="block__body reveal">${T('p', p.challenge, 'lead serif')}</div>
    </div>
    <div class="block">
      <div class="block__label label reveal"><span class="num">02</span><span${en({ es: 'Qué hice', en: 'What I did' })}>Qué hice</span></div>
      <div class="block__body reveal"><ol class="steps">${p.did.map((d) => T('li', d)).join('')}</ol></div>
    </div>
    <div class="block">
      <div class="block__label label reveal"><span class="num">03</span><span${en({ es: 'Resultado', en: 'Outcome' })}>Resultado</span></div>
      <div class="block__body reveal">
        ${T('p', p.result, 'lead serif')}
        <div>
          <p class="label muted" style="margin-bottom:12px"${en({ es: 'Herramientas y métodos', en: 'Tools & methods' })}>Herramientas y métodos</p>
          <div class="tags">${p.tools.map((t) => `<span class="tag">${t}</span>`).join('')}</div>
        </div>
      </div>
    </div>
  </section>

  ${brandSys}

  ${p.quote ? `<section class="quote"><div class="wrap"><blockquote class="reveal"${en(p.quote)}>${p.quote.es}</blockquote><cite class="label muted reveal">— ${p.plain}</cite></div></section>` : ''}

  <section class="section wrap" aria-label="Galería">
    <div class="sec-head" style="margin-bottom:clamp(32px,5vw,64px)">
      <div class="sec-head__label label reveal"><span class="num">—</span><span${en({ es: 'Galería del proyecto', en: 'Project gallery' })}>Galería del proyecto</span></div>
      <p class="label muted reveal"${en({ es: 'Clic para ampliar', en: 'Click to enlarge' })}>Clic para ampliar</p>
    </div>
    <div class="gallery">
      ${gallery}
    </div>
    ${p.links.length ? `<div class="ext reveal">${p.links.map((l) => `<a class="btn btn--solid" href="${l.href}" target="_blank" rel="noopener noreferrer"><span${en(l.label)}>${l.label.es}</span><span class="arrow arrow--ne" aria-hidden="true">↗</span></a>`).join('')}</div>` : ''}
  </section>

  <a class="next" href="${next.slug}.html">
    <div class="next__bg" aria-hidden="true">${await img(next.cover, '', { base, sizes: '100vw' })}</div>
    <div class="wrap">
      <span class="label"${en({ es: 'Siguiente proyecto', en: 'Next project' })}>Siguiente proyecto</span>
      <span class="next__title"><span${en(next.title)}>${next.title.es}</span><span class="arrow" aria-hidden="true">→</span></span>
    </div>
  </a>
</main>
${footer(base)}

<div class="lightbox" role="dialog" aria-modal="true" aria-label="Galería" aria-hidden="true">
  <div class="lightbox__top">
    <span class="lightbox__count">01 / 01</span>
    <button class="lb-btn" type="button" data-lb="close" aria-label="Cerrar">✕</button>
  </div>
  <div class="lightbox__stage"><img src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" alt=""></div>
  <div class="lightbox__bottom">
    <span class="lightbox__caption"></span>
    <span style="display:flex;gap:8px"><button class="lb-btn" type="button" data-lb="prev" aria-label="Anterior">←</button><button class="lb-btn" type="button" data-lb="next" aria-label="Siguiente">→</button></span>
  </div>
</div>
</body>
</html>
`;
  await writeFile(`proyectos/${p.slug}.html`, html);
}

await mkdir('proyectos', { recursive: true });
await buildHome();
for (const [i, p] of projects.entries()) await buildCase(p, i);
console.log(`Listo: index.html + ${projects.length} casos`);
