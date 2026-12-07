/* Paula Vargas Rincón — interacciones del portafolio (sin dependencias) */
(() => {
  const doc = document.documentElement;
  doc.classList.remove('no-js');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* ---------- Idioma ES / EN ---------- */
  const setLang = (lang) => {
    $$('[data-en]').forEach((el) => {
      if (el.dataset.es === undefined) el.dataset.es = el.innerHTML;
      el.innerHTML = lang === 'en' ? el.dataset.en : el.dataset.es;
    });
    $$('[data-en-attr]').forEach((el) => {
      // formato: "atributo|texto en inglés"
      const [attr, en] = el.dataset.enAttr.split('|');
      if (el.dataset.esAttr === undefined) el.dataset.esAttr = el.getAttribute(attr) || '';
      el.setAttribute(attr, lang === 'en' ? en : el.dataset.esAttr);
    });
    doc.lang = lang;
    doc.classList.toggle('lang-en', lang === 'en');
    $$('.lang button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    try { localStorage.setItem('pv-lang', lang); } catch (e) {}
    splitStatement();
  };
  $$('.lang button').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));
  let stored = 'es';
  try { stored = localStorage.getItem('pv-lang') || 'es'; } catch (e) {}
  if (stored === 'en') setLang('en');
  doc.classList.add('i18n-ready');

  /* ---------- Header: fondo al hacer scroll y se oculta al bajar ---------- */
  const header = $('.header');
  let lastY = scrollY;
  const onScroll = () => {
    const y = scrollY;
    header?.classList.toggle('is-scrolled', y > 24);
    header?.classList.toggle('is-hidden', y > 400 && y > lastY && !doc.classList.contains('menu-open'));
    lastY = y;
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Menú móvil ---------- */
  const menuBtn = $('.menu-btn');
  menuBtn?.addEventListener('click', () => {
    const open = !doc.classList.contains('menu-open');
    doc.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  $$('.mobile-menu a').forEach((a) => a.addEventListener('click', () => {
    doc.classList.remove('menu-open');
    menuBtn?.setAttribute('aria-expanded', 'false');
  }));

  /* ---------- Revelado al entrar en pantalla ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  $$('.reveal, .clip').forEach((el) => io.observe(el));

  /* ---------- Manifiesto: palabras que se encienden con el scroll ---------- */
  function splitStatement() {
    const st = $('.statement');
    if (!st || reduce) return;
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((part) => {
            if (!part.trim()) { frag.append(part); return; }
            const s = document.createElement('span');
            s.className = 'w'; s.textContent = part; frag.append(s);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && !n.classList.contains('w')) walk(n);
      });
    };
    walk(st);
    paintStatement();
  }
  function paintStatement() {
    const st = $('.statement');
    if (!st) return;
    const words = $$('.w', st);
    const r = st.getBoundingClientRect();
    const start = innerHeight * 0.85, end = innerHeight * 0.35;
    const p = Math.min(1, Math.max(0, (start - r.top) / (start - end + r.height * 0.6)));
    const n = Math.round(p * words.length);
    words.forEach((w, i) => w.classList.toggle('on', i < n));
  }
  splitStatement();
  addEventListener('scroll', () => requestAnimationFrame(paintStatement), { passive: true });

  /* ---------- Contadores ---------- */
  const countIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      countIO.unobserve(e.target);
      const el = e.target, to = +el.dataset.count, t0 = performance.now(), dur = 1600;
      if (reduce) { el.textContent = to; return; }
      const tick = (t) => {
        const k = Math.min(1, (t - t0) / dur), eased = 1 - Math.pow(1 - k, 4);
        el.textContent = Math.round(to * eased);
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.6 });
  $$('[data-count]').forEach((el) => countIO.observe(el));

  /* ---------- Collage del hero: leve paralaje con el puntero ---------- */
  const cards = $$('.hero__card');
  if (cards.length && finePointer && !reduce) {
    let mx = 0, my = 0, cx = 0, cy = 0, raf;
    addEventListener('pointermove', (e) => {
      mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5;
      if (!raf) raf = requestAnimationFrame(loop);
    });
    function loop() {
      cx += (mx - cx) * 0.07; cy += (my - cy) * 0.07;
      cards.forEach((c, i) => {
        const depth = [18, 30, 12][i] || 16;
        c.style.translate = `${(-cx * depth).toFixed(2)}px ${(-cy * depth).toFixed(2)}px`;
      });
      raf = Math.abs(mx - cx) + Math.abs(my - cy) > 0.001 ? requestAnimationFrame(loop) : null;
    }
  }

  /* ---------- Cursor "Ver caso" sobre proyectos ---------- */
  const cursor = $('.cursor');
  if (cursor && finePointer) {
    addEventListener('pointermove', (e) => {
      cursor.style.setProperty('--x', e.clientX + 'px');
      cursor.style.setProperty('--y', e.clientY + 'px');
    }, { passive: true });
    $$('[data-cursor]').forEach((el) => {
      el.addEventListener('pointerenter', () => cursor.classList.add('is-on'));
      el.addEventListener('pointerleave', () => cursor.classList.remove('is-on'));
    });
  }

  /* ---------- Filtro de proyectos ---------- */
  $$('.chip').forEach((chip) => chip.addEventListener('click', () => {
    const f = chip.dataset.filter;
    $$('.chip').forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
    $$('.work').forEach((w) => w.classList.toggle('is-dim', f !== 'all' && !w.dataset.cats.split(' ').includes(f)));
  }));

  /* ---------- Copiar correo ---------- */
  $$('.copy').forEach((btn) => btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      btn.dataset.done = 'true';
      const label = $('.copy__label', btn); const prev = label.innerHTML;
      label.textContent = doc.lang === 'en' ? 'Copied' : 'Copiado';
      setTimeout(() => { label.innerHTML = prev; btn.dataset.done = 'false'; }, 1800);
    } catch (e) { location.href = 'mailto:' + btn.dataset.copy; }
  }));

  /* ---------- Barra de progreso de lectura ---------- */
  const bar = $('.progress');
  if (bar) {
    const upd = () => {
      const h = doc.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
    };
    addEventListener('scroll', () => requestAnimationFrame(upd), { passive: true });
    upd();
  }

  /* ---------- Galería a pantalla completa ---------- */
  const lb = $('.lightbox');
  if (lb) {
    const shots = $$('.shot button');
    const img = $('.lightbox__stage img', lb);
    const count = $('.lightbox__count', lb);
    const cap = $('.lightbox__caption', lb);
    let i = 0, lastFocus;
    const show = (n, swap = true) => {
      i = (n + shots.length) % shots.length;
      const b = shots[i];
      const load = () => {
        img.src = b.dataset.full; img.alt = $('img', b).alt;
        count.textContent = `${String(i + 1).padStart(2, '0')} / ${String(shots.length).padStart(2, '0')}`;
        cap.textContent = $('figcaption span:last-child', b.parentElement)?.textContent || '';
        img.classList.remove('is-swap');
      };
      if (swap && !reduce) { img.classList.add('is-swap'); setTimeout(load, 180); } else load();
    };
    const open = (n) => {
      lastFocus = document.activeElement;
      show(n, false);
      lb.classList.add('is-open'); lb.setAttribute('aria-hidden', 'false');
      doc.style.overflow = 'hidden';
      $('[data-lb="close"]', lb).focus();
    };
    const close = () => {
      lb.classList.remove('is-open'); lb.setAttribute('aria-hidden', 'true');
      doc.style.overflow = ''; lastFocus?.focus();
    };
    shots.forEach((b, n) => b.addEventListener('click', () => open(n)));
    $('[data-lb="close"]', lb).addEventListener('click', close);
    $('[data-lb="prev"]', lb).addEventListener('click', () => show(i - 1));
    $('[data-lb="next"]', lb).addEventListener('click', () => show(i + 1));
    lb.addEventListener('click', (e) => { if (e.target.classList.contains('lightbox__stage')) close(); });
    addEventListener('keydown', (e) => {
      if (!lb.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') show(i + 1);
      if (e.key === 'ArrowLeft') show(i - 1);
      if (e.key === 'Tab') { // mantener el foco dentro
        const f = $$('button', lb); const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    let x0 = null;
    lb.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1));
      x0 = null;
    });
  }

  /* ---------- Año del pie ---------- */
  $$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
})();
