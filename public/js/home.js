/* ============================================================
   ÉCLAT — home.js   (index.html)
   Sections:  Home-Band · Home-Categories · Home-Bestsellers · Home-Hero
   ============================================================ */
(function () {
  'use strict';
  const { $, $$, byId, C, catTile, renderGrid, I } = window.UI;

  /* ───── Home-Band ───── words repeated so the marquee loops seamlessly (motion M-07) */
  (function band() {
    const words = ['Try', 'Style', 'Glow', 'Discover', 'Match', 'Shine'];
    const one = words.map(w => '<span>' + w + '</span><i>✦</i>').join('');
    $('#bandTrack').innerHTML = one.repeat(4);
  })();

  /* ───── Home-Categories ───── */
  const cats = $('#homeCats');
  cats.innerHTML = C.map(catTile).join('');
  window.Motion.refresh(cats);

  /* ───── Home-Bestsellers ───── */
  const best = ['sol-aviator', 'lou-hoops', 'velvet-berry', 'fleur-pendant', 'mila-cateye', 'peach-blush', 'perla-drops', 'dusk-palette'].map(byId);
  renderGrid($('#homeBest'), best);

  /* ───── Home-Hero ───── 3-slide headline + photo crossfade, 6s autoplay (motion M-06) */
  const slides = [
    { img: 'img/hero.webp', t: 'Try, Style<br />&amp; <em>Discover</em>', s: 'Glasses, jewelry and makeup — all tried live on your face with AI, before you buy.' },
    { img: 'img/look1.webp', t: 'Your shade,<br /><em>matched</em> by AI', s: 'Our skin-tone scan suggests the lip and cheek shades that flatter you most.' },
    { img: 'img/look3.webp', t: 'Build the<br /><em>whole look</em>', s: 'Layer frames, hoops and a lip together, then save the look or shop it in one tap.' },
  ];
  const img = $('#heroImg'), title = $('#heroTitle'), sub = $('#heroSub'), dots = $$('#heroDots button');
  let i = 0, timer = null;
  slides.forEach(s => { const im = new Image(); im.src = s.img; });           // preload
  function go(n) {
    i = n; const s = slides[i];
    img.style.opacity = 0;
    setTimeout(() => { img.src = s.img; img.style.opacity = 1; }, 250);
    [title, sub].forEach(el => { el.style.transition = 'opacity .25s'; el.style.opacity = 0; });
    setTimeout(() => { title.innerHTML = s.t; sub.textContent = s.s; [title, sub].forEach(el => (el.style.opacity = 1)); }, 250);
    dots.forEach((b, k) => b.classList.toggle('on', k === i));
  }
  $('#heroDots').addEventListener('click', e => {
    const b = e.target.closest('[data-slide]'); if (!b) return;
    go(+b.dataset.slide); clearInterval(timer);
  });
  if (!window.Motion.reduce) timer = setInterval(() => go((i + 1) % slides.length), 6000);
})();
