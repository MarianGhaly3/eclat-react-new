/* ============================================================
   ÉCLAT — category.js   (category.html?c=eyewear|earrings|necklaces|makeup|rings|hair)
   Sections:  Category-Hero · Category-Switch · Category-Guide · Category-Toolbar · Category-Grid · Category-CompleteLook
   ============================================================ */
(function () {
  'use strict';
  const { $, $$, P, C, catOf, card, I, toast } = window.UI;
  const S = window.Catalog.state;
  const c = catOf(new URLSearchParams(location.search).get('c')) || C[0];
  const base = P.filter(p => p.cat === c.id);
  const tryable = base.filter(p => p.tryon);

  document.title = c.name + ' — ÉCLAT';
  S.cats = new Set([c.id]); S.sub = '';

  /* ───── Category-Hero ───── */
  $('#catCrumb').textContent = c.name;
  $('#catImg').src = c.banner;
  $('#catTitle').textContent = c.name;
  $('#catBlurb').textContent = c.blurb;
  $('#catEyebrow').textContent = tryable.length ? tryable.length + ' try-on ready' : 'New season';
  const tryBtn = $('#catTry');
  if (tryable.length) { tryBtn.dataset.openTryon = c.id; tryBtn.innerHTML = I.cam + ' Try ' + c.short.toLowerCase() + ' live'; } else tryBtn.remove();

  /* ───── Category-Switch ───── */
  $('#catSwitch').innerHTML = C.map(x => '<a href="' + window.UI.url.category(x.id) + '" class="' + (x.id === c.id ? 'active' : '') + '"><img src="' + x.img + '" alt="" />' + x.name + '</a>').join('');
  const act = $('#catSwitch .active'); if (act && act.scrollIntoView && innerWidth < 901) { const bx = $('#catSwitch'); bx.scrollLeft = act.offsetLeft - 16; }

  /* ───── Category-Guide ───── */
  const SHAPES = {
    Oval: '<ellipse cx="20" cy="24" rx="13" ry="19"/>',
    Round: '<circle cx="20" cy="24" r="16"/>',
    Square: '<rect x="5" y="7" width="30" height="34" rx="6"/>',
    Heart: '<path d="M5 10q15-6 30 0q0 18-15 30Q5 28 5 10z"/>',
    Long: '<rect x="8" y="3" width="24" height="42" rx="12"/>',
  };
  const SHAPE_NOTE = ['Almost anything', 'Angular, cat-eye', 'Round, aviator', 'Cat-eye, round', 'Oversized'];
  const TONES = [['Cool', '#E8B5C0', 'Berry, mauve'], ['Neutral', '#D9A891', 'Rose, nude'], ['Warm', '#D59A6E', 'Coral, peach'], ['Olive', '#B39469', 'Brick, bronze'], ['Deep', '#7A4E3A', 'Plum, cherry']];
  const ai = '<span class="pill pill-ai"><i class="fa-solid fa-wand-magic-sparkles" style="font-size:11px"></i> ';
  $('#guideBox').innerHTML = c.id === 'makeup'
    ? '<div>' + ai + 'Undertone guide</span><h3 class="mt-3 text-[26px]">Pick your undertone</h3><p class="muted mt-2">Or let the camera detect it for you.</p></div>' +
      '<div class="shapes grid grid-cols-5 gap-2.5">' + TONES.map((t, i) => '<button class="shape' + (i === 1 ? ' on' : '') + '" data-shape="' + t[0] + '"><i style="width:36px;height:36px;border-radius:50%;background:' + t[1] + ';display:block"></i>' + t[0] + '<small>' + t[2] + '</small></button>').join('') + '</div>'
    : '<div>' + ai + 'Fit guide</span><h3 class="mt-3 text-[26px]">Shop by face shape</h3><p class="muted mt-2">Not sure? The camera measures it in seconds.</p></div>' +
      '<div class="shapes grid grid-cols-5 gap-2.5">' + Object.keys(SHAPES).map((n, i) => '<button class="shape' + (i === 0 ? ' on' : '') + '" data-shape="' + n + '"><svg viewBox="0 0 40 48">' + SHAPES[n] + '</svg>' + n + '<small>' + SHAPE_NOTE[i] + '</small></button>').join('') + '</div>';
  $('#guideBox').addEventListener('click', e => {
    const b = e.target.closest('[data-shape]'); if (!b) return;
    $$('#guideBox .shape').forEach(s => s.classList.toggle('on', s === b));
    toast(b.dataset.shape + (c.id === 'makeup' ? ' undertone' : ' face') + ' — picks highlighted for you');
  });

  /* ───── Category-Toolbar ───── */
  $('#subChips').innerHTML = '<button class="chip active" data-sub="">All ' + c.short.toLowerCase() + '</button>' +
    c.subs.map(s => '<button class="chip" data-sub="' + s + '">' + s + '</button>').join('');

  /* ───── Category-Grid ───── */
  function update() {
    const list = window.Catalog.render($('#results'), base, false);
    $('#resultCount').textContent = list.length + (list.length === 1 ? ' item' : ' items');
  }
  $('#subChips').addEventListener('click', e => {
    const b = e.target.closest('[data-sub]'); if (!b) return;
    S.sub = b.dataset.sub; $$('#subChips .chip').forEach(x => x.classList.toggle('active', x === b)); update();
  });
  $('#sortSel').addEventListener('change', e => { S.sort = e.target.value; update(); });
  document.addEventListener('click', e => { if (e.target.closest('[data-freset]')) { S.sub = ''; $$('#subChips .chip').forEach((x, i) => x.classList.toggle('active', i === 0)); update(); } });
  update();

  /* ───── Category-CompleteLook ───── */
  const pair = P.filter(p => p.cat !== c.id && p.tryon).slice(0, 4);
  $('#completeLook').innerHTML = pair.map(card).join('');
  window.Motion.refresh($('#completeLook'));
})();
