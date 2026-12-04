// Lumi · Sponsor Page sample by Rutorin
(() => {
  document.documentElement.classList.add('js');

  // One screen per section on large screens (see sponsorship.css).
  // Wheel, keys and menu links glide to the next screen with a long ease,
  // while the old screen drifts up and fades and the new one rises in.
  const html = document.documentElement;
  const snapQuery = window.matchMedia('(min-width: 1081px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)');
  const screens = Array.from(document.querySelectorAll('main > section'));
  const header = document.querySelector('.site-header');
  const footer = document.querySelector('.site-footer');
  const stops = footer ? screens.concat(footer) : screens.slice();
  let enabled = false, animating = false, current = 0, rafId = 0, idleTimer = 0;
  let wheelSum = 0, lastWheel = 0, needQuiet = false;

  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const maxScroll = () => document.documentElement.scrollHeight - window.innerHeight;
  const topOf = i => {
    if (i === 0) return 0;
    if (stops[i] === footer) return maxScroll();
    return Math.min(maxScroll(), Math.round(stops[i].getBoundingClientRect().top + window.scrollY - (header ? header.offsetHeight : 0)));
  };
  const nearest = () => {
    let best = 0, dist = Infinity;
    stops.forEach((s, i) => { const d = Math.abs(topOf(i) - window.scrollY); if (d < dist) { dist = d; best = i; } });
    return best;
  };
  const mark = i => { i = Math.min(i, screens.length - 1); screens.forEach((s, k) => {
    s.classList.toggle('is-above', k < i);
    s.classList.toggle('is-below', k > i);
    s.classList.toggle('is-active', k === i);
  }); };
  const goTo = i => {
    i = Math.max(0, Math.min(stops.length - 1, i));
    current = i;
    mark(i);
    const from = window.scrollY, to = topOf(i), dist = to - from;
    cancelAnimationFrame(rafId);
    if (Math.abs(dist) < 2) { animating = false; return; }
    const duration = Math.min(1400, 850 + Math.abs(dist) * 0.12);
    const start = performance.now();
    animating = true;
    needQuiet = true;
    const step = now => {
      const t = Math.min(1, (now - start) / duration);
      window.scrollTo(0, from + dist * ease(t));
      if (t < 1) rafId = requestAnimationFrame(step);
      else animating = false;
    };
    rafId = requestAnimationFrame(step);
  };

  const onWheel = e => {
    if (!enabled || e.ctrlKey) return;
    e.preventDefault();
    const now = performance.now();
    const gap = now - lastWheel;
    lastWheel = now;
    // One gesture moves one screen: ignore the rest of the gesture (and a
    // trackpad's momentum tail) until the wheel has been quiet for a moment.
    if (needQuiet && gap < 200) { wheelSum = 0; return; }
    needQuiet = false;
    if (animating) { wheelSum = 0; return; }
    if (gap > 220) wheelSum = 0;
    wheelSum += e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY;
    if (Math.abs(wheelSum) >= 30) { goTo(current + Math.sign(wheelSum)); wheelSum = 0; }
  };
  const onKey = e => {
    if (!enabled || e.defaultPrevented || e.altKey || e.metaKey || e.ctrlKey) return;
    if (e.target.closest && e.target.closest('input, textarea, select, button, [contenteditable]')) return;
    const keys = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1 };
    let move = keys[e.key];
    if (e.key === ' ') move = e.shiftKey ? -1 : 1;
    if (e.key === 'Home') { e.preventDefault(); goTo(0); return; }
    if (e.key === 'End') { e.preventDefault(); goTo(stops.length - 1); return; }
    if (move) { e.preventDefault(); if (!animating) goTo(current + move); }
  };
  const onLink = e => {
    if (!enabled) return;
    const link = e.target.closest && e.target.closest('a[href^="#"]');
    if (!link) return;
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    const i = target.id === 'main' ? 0 : screens.findIndex(s => s === target || s.contains(target));
    if (i < 0) return;
    e.preventDefault();
    goTo(i);
  };
  const onScroll = () => {
    if (!enabled || animating) return;
    // Scrollbar drags, find-in-page, tabbing: follow along, then settle softly.
    mark(nearest());
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => { if (!animating) goTo(nearest()); }, 180);
  };
  const onResize = () => { if (enabled && !animating) window.scrollTo(0, topOf(current)); };

  const applySnap = () => {
    enabled = snapQuery.matches;
    html.classList.toggle('snap', enabled);
    if (enabled) { current = nearest(); mark(current); }
    else screens.forEach(s => s.classList.remove('is-above', 'is-below', 'is-active'));
  };
  window.addEventListener('wheel', onWheel, { passive: false });
  window.addEventListener('keydown', onKey);
  document.addEventListener('click', onLink);
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize);
  applySnap();
  snapQuery.addEventListener('change', applySnap);

  // Reveal sections on scroll (phones and small screens)
  const targets = document.querySelectorAll('.section-head, .about-grid, .platform-grid, .split-grid, .clip-grid, .tier-grid, .addons, .case-grid, .schedule-grid, .kit-card, .contact-grid');
  if (!document.documentElement.classList.contains('snap') && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    targets.forEach(el => { el.setAttribute('data-reveal', ''); io.observe(el); });
  }

  // "Ask about…" buttons pick the format in the form
  const formatSelect = document.getElementById('format');
  document.querySelectorAll('[data-format]').forEach(link => {
    link.addEventListener('click', () => { if (formatSelect) formatSelect.value = link.dataset.format; });
  });

  // Schedule: show each slot in the visitor's own time zone too
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  if (tz && tz !== 'America/New_York') {
    const offsetET = date => {
      const et = new Date(date.toLocaleString('en-US', { timeZone: 'America/New_York' }));
      const utc = new Date(date.toLocaleString('en-US', { timeZone: 'UTC' }));
      return (utc - et) / 3600000; // hours behind UTC
    };
    document.querySelectorAll('.schedule-list li[data-et]').forEach(li => {
      const [h, m] = li.dataset.et.split(':').map(Number);
      const day = Number(li.dataset.day);
      const now = new Date();
      const base = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
      base.setUTCDate(base.getUTCDate() + ((day - base.getUTCDay() + 7) % 7));
      const slot = new Date(base.getTime() + (h + offsetET(base)) * 3600000 + m * 60000);
      const local = slot.toLocaleString(undefined, { weekday: 'short', hour: 'numeric', minute: '2-digit' });
      const out = li.querySelector('.local');
      if (out) out.textContent = local + ' your time';
    });
  }

  // Sample form: checks the answers, sends nothing
  const form = document.getElementById('partner-form');
  const status = document.getElementById('form-status');
  if (form && status) {
    form.addEventListener('submit', event => {
      event.preventDefault();
      let firstInvalid = null;
      form.querySelectorAll('input, select, textarea').forEach(field => {
        const ok = field.checkValidity();
        field.setAttribute('aria-invalid', ok ? 'false' : 'true');
        if (!ok && !firstInvalid) firstInvalid = field;
      });
      if (firstInvalid) {
        status.className = 'form-status is-error';
        status.textContent = 'Please fill in the highlighted fields.';
        firstInvalid.focus();
        return;
      }
      status.className = 'form-status is-ok';
      status.textContent = 'All set! On a real page, this inquiry would now be in Lumi’s inbox. This sample sent nothing.';
      form.reset();
      form.querySelectorAll('[aria-invalid]').forEach(f => f.removeAttribute('aria-invalid'));
    });
  }
})();
