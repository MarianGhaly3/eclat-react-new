/* ============================================================
   ÉCLAT — motion.js
   JS-driven motion (the CSS-driven effects are in motion.css).
   Zero dependencies. Respects prefers-reduced-motion.

     M-12  Scroll reveal   — elements with .rv fade/rise in, staggered 70ms
     M-11  Tilt + spotlight — .card / .cat follow the pointer in 3D
     M-06  Count-up         — [data-count] numbers animate when revealed
     M-21  Header border    — .topbar gets .scrolled after 8px

   Public API:  Motion.refresh(root)  → call after injecting new .rv nodes
                Motion.countUp(el)
   In React: reveal/tilt become small hooks (useReveal, useTilt).
   ============================================================ */
(function () {
  'use strict';
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasIO = 'IntersectionObserver' in window;

  /* ── M-06 count-up ── */
  function countUp(el) {
    if (el._done) return; el._done = true;
    const to = +el.dataset.count, pre = el.dataset.prefix || '', suf = el.dataset.suffix || '';
    if (reduce) { el.textContent = pre + to.toLocaleString('en-US') + suf; return; }
    const t0 = performance.now(), d = 1400;
    const step = t => {
      const k = Math.min(1, (t - t0) / d), v = Math.round(to * (1 - Math.pow(1 - k, 3)));
      el.textContent = pre + v.toLocaleString('en-US') + suf;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ── M-12 scroll reveal ── */
  let io = null;
  function reveal(el) {
    el.classList.add('in');
    $$('[data-count]', el).forEach(countUp);
    if (el.matches('[data-count]')) countUp(el);
    // drop the stagger delay once the entrance is over so hover/tilt feels instant
    setTimeout(() => { el.style.transitionDelay = ''; }, 1100);
  }
  function refresh(root) {
    root = root || document;
    const els = $$('.rv:not([data-rv])', root);
    if (root !== document && root.matches && root.matches('.rv:not([data-rv])')) els.push(root);
    if (reduce || !hasIO) { els.forEach(e => { e.dataset.rv = '1'; reveal(e); }); return; }
    document.body.classList.add('js-rv');
    if (!io) {
      io = new IntersectionObserver(entries => entries.forEach(en => {
        if (!en.isIntersecting) return;
        const el = en.target; io.unobserve(el);
        const sib = [...el.parentElement.children].filter(x => x.classList.contains('rv'));
        el.style.transitionDelay = Math.min(sib.indexOf(el), 6) * 70 + 'ms';
        reveal(el);
      }), { rootMargin: '0px 0px -8% 0px' });
    }
    els.forEach(e => { e.dataset.rv = '1'; io.observe(e); });
  }

  /* ── M-11 tilt + spotlight ── */
  if (!reduce && matchMedia('(hover: hover)').matches) {
    document.addEventListener('pointermove', e => {
      const c = e.target.closest && e.target.closest('.card, .cat');
      $$('.tilt-on').forEach(x => { if (x !== c) { x.classList.remove('tilt-on'); x.style.removeProperty('--rx'); x.style.removeProperty('--ry'); } });
      if (!c) return;
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      c.classList.add('tilt-on');
      c.style.setProperty('--rx', (-y * 6).toFixed(2) + 'deg');
      c.style.setProperty('--ry', (x * 8).toFixed(2) + 'deg');
      c.style.setProperty('--mx', (x + .5) * 100 + '%');
      c.style.setProperty('--my', (y + .5) * 100 + '%');
    }, { passive: true });
  }

  /* ── M-21 header border on scroll ── */
  const onScroll = () => { const t = document.getElementById('topbar'); if (t) t.classList.toggle('scrolled', window.scrollY > 8); };
  window.addEventListener('scroll', onScroll, { passive: true });

  window.Motion = { refresh, countUp, reduce };
  document.addEventListener('DOMContentLoaded', () => { refresh(); onScroll(); });
})();
