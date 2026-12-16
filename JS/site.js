/* ◆ Lunaric Visions — crafted with obsession by Ashraf Ajab */
(function () {
  const root = document.documentElement;

  /* ---------- tonight's moon ---------- */
  const SYNODIC = 29.530588853, REF = Date.UTC(2000, 0, 6, 18, 14);
  const moon = (() => {
    const d = (Date.now() - REF) / 86400000;
    const p = (((d % SYNODIC) + SYNODIC) % SYNODIC) / SYNODIC;
    const lit = (1 - Math.cos(2 * Math.PI * p)) / 2;
    const names = ['New Moon', 'Waxing Crescent', 'First Quarter', 'Waxing Gibbous', 'Full Moon', 'Waning Gibbous', 'Last Quarter', 'Waning Crescent'];
    return { p, lit, pct: Math.round(lit * 100), name: names[Math.floor((p * 8 + .5) % 8)] };
  })();

  function rng(s) { return () => (s = (s * 16807) % 2147483647) / 2147483647; }
  function surface(size) {
    const c = document.createElement('canvas'); c.width = c.height = size;
    const g = c.getContext('2d'), r = size / 2, rand = rng(4207);
    const base = g.createRadialGradient(r * .78, r * .7, r * .08, r, r, r);
    base.addColorStop(0, '#f6ecda'); base.addColorStop(.65, '#dcc7a4'); base.addColorStop(1, '#a98d66');
    g.fillStyle = base; g.beginPath(); g.arc(r, r, r, 0, Math.PI * 2); g.fill();
    [[.36,.34,.22],[.56,.46,.18],[.45,.62,.15],[.66,.3,.12],[.28,.56,.1],[.6,.68,.09]].forEach(([x, y, s]) => {
      const m = g.createRadialGradient(x * size, y * size, 0, x * size, y * size, s * size);
      m.addColorStop(0, 'rgba(110,92,66,.36)'); m.addColorStop(.6, 'rgba(110,92,66,.16)'); m.addColorStop(1, 'rgba(110,92,66,0)');
      g.fillStyle = m; g.beginPath(); g.arc(x * size, y * size, s * size, 0, Math.PI * 2); g.fill();
    });
    for (let i = 0; i < size * 9; i++) {
      const a = rand() * Math.PI * 2, d = Math.sqrt(rand()) * r;
      g.fillStyle = rand() > .5 ? 'rgba(255,250,238,.05)' : 'rgba(70,56,38,.06)';
      g.fillRect(r + Math.cos(a) * d, r + Math.sin(a) * d, 1.4, 1.4);
    }
    for (let i = 0; i < 26; i++) {
      const a = rand() * Math.PI * 2, d = Math.sqrt(rand()) * r * .88;
      const x = r + Math.cos(a) * d, y = r + Math.sin(a) * d, s = (rand() ** 2.2) * size * .04 + 1.5;
      const cg = g.createRadialGradient(x + s * .2, y + s * .2, 0, x, y, s);
      cg.addColorStop(0, 'rgba(90,72,50,.16)'); cg.addColorStop(1, 'rgba(90,72,50,0)');
      g.fillStyle = cg; g.beginPath(); g.arc(x, y, s, 0, Math.PI * 2); g.fill();
      g.strokeStyle = 'rgba(255,248,232,.12)'; g.lineWidth = Math.max(.5, s * .12);
      g.beginPath(); g.arc(x, y, s * .92, Math.PI, Math.PI * 1.6); g.stroke();
    }
    const limb = g.createRadialGradient(r, r, r * .55, r, r, r);
    limb.addColorStop(0, 'rgba(0,0,0,0)'); limb.addColorStop(1, 'rgba(40,30,18,.38)');
    g.fillStyle = limb; g.beginPath(); g.arc(r, r, r, 0, Math.PI * 2); g.fill();
    return c;
  }
  function drawMoon(canvas, scale, halo) {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const css = canvas.getBoundingClientRect().width || 400;
    const size = Math.max(2, Math.round(css * dpr));
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext('2d'), cx = size / 2, cy = size / 2, r = size * scale;
    if (halo) {
      const h = ctx.createRadialGradient(cx, cy, r * .85, cx, cy, size * .5);
      h.addColorStop(0, `rgba(230,207,168,${.06 + moon.lit * .1})`); h.addColorStop(1, 'rgba(230,207,168,0)');
      ctx.fillStyle = h; ctx.fillRect(0, 0, size, size);
    }
    const tex = surface(Math.round(r * 2));
    ctx.save(); ctx.globalAlpha = .14; ctx.drawImage(tex, cx - r, cy - r); ctx.restore();
    const k = Math.cos(2 * Math.PI * moon.p), waxing = moon.p < .5;
    ctx.save(); ctx.beginPath();
    ctx.arc(cx, cy, r, -Math.PI / 2, Math.PI / 2, !waxing);
    ctx.ellipse(cx, cy, Math.abs(k) * r, r, 0, Math.PI / 2, -Math.PI / 2, waxing ? k > 0 : k < 0);
    ctx.closePath(); ctx.clip(); ctx.drawImage(tex, cx - r, cy - r); ctx.restore();
  }
  const moons = [];
  document.querySelectorAll('.orb canvas').forEach(c => moons.push([c, .44, true]));
  document.querySelectorAll('.moon-reading canvas').forEach(c => moons.push([c, .46, false]));
  const paint = () => moons.forEach(([c, s, h]) => drawMoon(c, s, h));
  paint();
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(paint, 200); });
  document.querySelectorAll('[data-moon-name]').forEach(el => el.textContent = moon.name);
  document.querySelectorAll('[data-moon-pct]').forEach(el => el.textContent = moon.pct + '% lit');
  document.querySelectorAll('.orb canvas').forEach(c => c.setAttribute('aria-label', `Tonight's moon over Beirut: ${moon.name}, ${moon.pct} percent lit`));

  requestAnimationFrame(() => setTimeout(() => root.classList.add('ready'), 60));

  /* ---------- cursor ---------- */
  const dot = document.querySelector('.cursor-dot'), ring = document.querySelector('.cursor-ring');
  if (dot && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let x = 0, y = 0, rx = 0, ry = 0;
    addEventListener('mousemove', e => { x = e.clientX; y = e.clientY; root.classList.add('cursor-on'); dot.style.transform = `translate(${x}px,${y}px)`; });
    document.addEventListener('mouseleave', () => root.classList.remove('cursor-on'));
    (function loop() { rx += (x - rx) * .16; ry += (y - ry) * .16; ring.style.transform = `translate(${rx}px,${ry}px)`; requestAnimationFrame(loop); })();
    document.querySelectorAll('a, button, .project, summary, select, input, textarea').forEach(el => {
      el.addEventListener('mouseenter', () => root.classList.add('cursor-hover'));
      el.addEventListener('mouseleave', () => root.classList.remove('cursor-hover'));
    });
  }

  /* ---------- header, menu, progress ---------- */
  const header = document.querySelector('.site-header'), bar = document.querySelector('.progress');
  const onScroll = () => {
    header.classList.toggle('scrolled', scrollY > 30);
    const max = document.documentElement.scrollHeight - innerHeight;
    if (bar) bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  };
  onScroll(); addEventListener('scroll', onScroll, { passive: true });
  const toggle = document.querySelector('.menu-toggle');
  if (toggle) {
    toggle.addEventListener('click', () => {
      const open = root.classList.toggle('menu-open');
      toggle.setAttribute('aria-expanded', open);
      toggle.innerHTML = open ? '<i class="fas fa-xmark"></i>' : '<i class="fas fa-bars"></i>';
      document.body.style.overflow = open ? 'hidden' : '';
    });
    document.querySelectorAll('.nav a').forEach(a => a.addEventListener('click', () => { root.classList.remove('menu-open'); document.body.style.overflow = ''; }));
  }

  /* ---------- reveals, the lunar line, counters ---------- */
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in'); io.unobserve(e.target);
    if (e.target.matches('[data-count]')) count(e.target);
  }), { rootMargin: '0px 0px -10% 0px', threshold: .1 });
  document.querySelectorAll('.reveal, .acts, [data-count]').forEach(el => io.observe(el));
  function count(el) {
    const target = +el.dataset.count, suffix = el.dataset.suffix || '', t0 = performance.now(), dur = 1600;
    (function step(t) {
      const k = Math.min(1, (t - t0) / dur), v = Math.round(target * (1 - Math.pow(1 - k, 3)));
      el.textContent = v + (k === 1 ? suffix : '');
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  }

  /* ---------- footer: Beirut time ---------- */
  const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Beirut' });
  const clocks = document.querySelectorAll('[data-clock]');
  const tick = () => clocks.forEach(c => c.textContent = `Beirut ${fmt.format(new Date())} · ${moon.name}`);
  tick(); setInterval(tick, 30000);
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

  /* ---------- founder photo (falls back to the initials) ---------- */
  document.querySelectorAll('.portrait img').forEach(img => {
    const drop = () => img.remove();
    if (img.complete && img.naturalWidth === 0) drop(); else img.addEventListener('error', drop, { once: true });
  });

  /* ---------- portfolio filters ---------- */
  const filters = document.querySelectorAll('.filter');
  filters.forEach(b => b.addEventListener('click', () => {
    filters.forEach(x => { x.classList.remove('active'); x.setAttribute('aria-pressed', 'false'); });
    b.classList.add('active'); b.setAttribute('aria-pressed', 'true');
    const f = b.dataset.filter;
    document.querySelectorAll('.showcase .project').forEach(p => p.classList.toggle('hide', f !== 'all' && p.dataset.category !== f));
  }));

  /* ---------- contact form: validates, then opens the visitor's email app ---------- */
  const form = document.getElementById('contactForm');
  if (form) {
    const emailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    form.addEventListener('submit', e => {
      e.preventDefault();
      let first = null;
      ['name', 'email', 'projectType', 'budget', 'message'].forEach(id => {
        const el = form.querySelector('#' + id), v = el.value.trim();
        const bad = !v || (id === 'email' && !emailOk(v));
        el.closest('.field').classList.toggle('error', bad);
        if (bad && !first) first = el;
      });
      if (first) { first.focus(); return; }
      const val = id => form.querySelector('#' + id);
      const txt = id => { const el = val(id); return el.tagName === 'SELECT' ? el.options[el.selectedIndex].text : el.value.trim(); };
      const body = `Name: ${txt('name')}\nEmail: ${txt('email')}\nCompany: ${txt('company') || '-'}\nProject type: ${txt('projectType')}\nBudget: ${txt('budget')}\n\n${txt('message')}`;
      location.href = 'mailto:lunaricvisions@gmail.com?subject=' + encodeURIComponent('New project inquiry: ' + (txt('company') || txt('name'))) + '&body=' + encodeURIComponent(body);
      form.querySelector('.sent').classList.add('show');
    });
    form.querySelectorAll('input, select, textarea').forEach(el => el.addEventListener('input', () => el.closest('.field').classList.remove('error')));
  }
})();
