/* ============================================================
   ÉCLAT — product.js   (single-product.html?id=sol-aviator)
   Sections:  Product-Breadcrumb · Product-Gallery · Product-Info · Product-Tabs ·
              Product-WearWith · Product-Related · Product-StickyBuy
   ============================================================ */
(function () {
  'use strict';
  const { $, $$, P, byId, catOf, money, esc, card, I, url, addToCart } = window.UI;
  const p = byId(new URLSearchParams(location.search).get('id')) || P[0];
  const c = catOf(p.cat);
  const fitPct = Math.round(88 + (p.rating - 4.4) * 20);
  let qty = 1, color = p.colors[0][0];

  document.title = p.name + ' — ÉCLAT';

  /* ───── Product-Breadcrumb ───── */
  $('#pCrumbCat').textContent = c.name; $('#pCrumbCat').href = url.category(c.id);
  $('#pCrumbName').textContent = p.name;

  /* ───── Product-Gallery ───── */
  const imgs = [[p.img, 'Product photo'], [p.model, 'On-model photo'], [c.banner, 'Lifestyle photo']];
  $('#pThumbs').innerHTML = imgs.map((x, i) => '<button class="' + (i ? '' : 'on') + '" data-img="' + x[0] + '" aria-label="' + x[1] + '"><img src="' + x[0] + '" alt="" /></button>').join('') +
    (p.tryon ? '<button class="live-thumb" data-try="' + p.id + '" aria-label="Try on live"><i class="fa-solid fa-camera"></i>LIVE</button>' : '');
  const stage = $('#stage'), stageImg = $('#stageImg');
  stageImg.src = p.img; stageImg.alt = p.name;
  if (p.tryon) {
    $('#pLiveTag').hidden = false; $('#pFitChip').hidden = false; $('#pFitChipPct').textContent = fitPct + '%';
    const b = $('#pStageTry'); b.hidden = false; b.dataset.try = p.id;
  }
  $('#pThumbs').addEventListener('click', e => {
    const b = e.target.closest('[data-img]'); if (!b) return;
    $$('#pThumbs button').forEach(x => x.classList.toggle('on', x === b));
    stageImg.src = b.dataset.img; stage.classList.remove('zoom');
  });
  stage.addEventListener('click', e => {      /* click-to-zoom, anchored on the click point */
    if (e.target.closest('button')) return;
    stage.classList.toggle('zoom');
    if (stage.classList.contains('zoom')) { const r = stage.getBoundingClientRect(); stageImg.style.transformOrigin = ((e.clientX - r.left) / r.width * 100) + '% ' + ((e.clientY - r.top) / r.height * 100) + '%'; }
  });

  /* ───── Product-Info ───── */
  $('#pPills').innerHTML = '<span class="pill pill-gold">' + c.name + ' · ' + p.sub + '</span>' +
    (p.isNew ? '<span class="pill pill-ai">New in</span>' : '') +
    (p.tag && p.tag !== 'New' ? '<span class="pill" style="background:var(--primary-50);color:var(--primary)">' + esc(p.tag) + '</span>' : '');
  $('#pTitle').textContent = p.name;
  $('#pRating').innerHTML = '<span class="stars">' + I.star + p.rating.toFixed(1) + ' <span class="muted" style="font-weight:400">(' + p.reviews + ')</span></span>' +
    '<a href="#pTabs" class="muted text-sm underline" data-tab-go="reviews">Read reviews</a>';
  $('#pPrice').innerHTML = money(p.price) + (p.old ? '<s class="text-lg font-normal text-muted">' + money(p.old) + '</s>' : '');
  $('#pColorLabel').firstChild.textContent = (p.cat === 'makeup' ? 'Shade' : 'Color') + ' ';
  $('#colorName').textContent = color;
  $('#pColors').innerHTML = p.colors.map((x, i) => '<button class="' + (i ? '' : 'on') + '" style="background:' + x[1] + '" data-color="' + esc(x[0]) + '" aria-label="' + esc(x[0]) + '"></button>').join('');
  $('#pColors').addEventListener('click', e => {
    const b = e.target.closest('[data-color]'); if (!b) return;
    $$('#pColors button').forEach(x => x.classList.toggle('on', x === b)); color = b.dataset.color; $('#colorName').textContent = color;
  });
  if (p.tryon) {
    $('#pFit').hidden = false; $('#pRing').style.setProperty('--p', fitPct); $('#pRingPct').textContent = fitPct + '%';
    $('#pFitText').textContent = 'Best for ' + p.fit.toLowerCase() + (p.cat === 'makeup' ? ' undertones' : '') + '. Try it live for your personal score.';
  }
  const addLabel = () => 'Add to bag · ' + money(p.price * qty);
  $('#addBtn').textContent = addLabel();
  $('#stickyAdd').textContent = 'Add · ' + money(p.price);
  const tryBtn = $('#pTryBtn');
  if (p.tryon) { tryBtn.dataset.try = p.id; tryBtn.innerHTML = I.cam + ' Try on live'; const st = $('#stickyTry'); st.hidden = false; st.dataset.try = p.id; st.innerHTML = I.cam + ' Try on'; }
  else { tryBtn.dataset.fav = p.id; tryBtn.innerHTML = I.heart(window.Store.wish.has(p.id)) + ' Save'; }
  $$('[data-q]').forEach(b => b.addEventListener('click', () => { qty = Math.max(1, Math.min(9, qty + +b.dataset.q)); $('#qty').textContent = qty; $('#addBtn').textContent = addLabel(); }));
  $('#addBtn').addEventListener('click', () => addToCart(p.id, color, qty));
  $('#stickyAdd').addEventListener('click', () => addToCart(p.id, color, qty));

  /* ───── Product-Tabs ───── */
  const tabs = {
    details: '<ul><li>' + (p.cat === 'eyewear' ? 'Lightweight frame with spring hinges; 100% UV400 lenses' : p.cat === 'makeup' ? 'Long-wear, transfer-resistant formula; vegan &amp; cruelty-free' : 'Recycled 18k gold vermeil over sterling silver; hypoallergenic') +
      '</li><li>Best for: ' + p.fit + '</li><li>Includes ÉCLAT pouch and care card</li><li>Virtual try-on: ' + (p.tryon ? 'Available — tracks live on camera' : 'Coming soon') + '</li></ul>',
    fit: p.cat === 'makeup'
      ? '<p style="margin:0 0 10px">Shades ranked by our AI for each undertone.</p><div class="shade-row flex gap-3">' + p.colors.map((x, i) => '<div class="shade' + (i ? '' : ' best') + '"><i style="background:' + x[1] + ';width:44px;height:44px"></i>' + esc(x[0]) + '</div>').join('') + '</div>'
      : '<ul><li>Recommended face shapes: ' + p.fit + '</li>' + (p.cat === 'eyewear' ? '<li>Lens width 56mm · Bridge 17mm · Temple 145mm</li><li>Frame width 140mm — medium fit</li>' : '<li>Drop length 28mm · Weight 4.2g per piece</li>') + '<li>Use the live try-on to get your personal fit score.</li></ul>',
    reviews: '<div style="display:grid;grid-template-columns:auto 1fr;gap:20px;align-items:center;margin-bottom:14px"><div><div style="font-family:var(--font-display);font-size:44px;line-height:1;color:var(--ink)">' + p.rating.toFixed(1) + '</div><div class="stars">' + I.star.repeat(5) + '</div></div>' +
      '<div class="bars">' + [5, 4, 3, 2, 1].map((s, i) => { const v = [78, 15, 5, 1, 1][i]; return '<div><span>' + s + '★</span><i><b style="width:' + v + '%"></b></i><span>' + v + '%</span></div>'; }).join('') + '</div></div>' +
      window.REVIEWS.slice(0, 2).map(r => '<p style="margin:0 0 10px"><strong>' + esc(r.name) + '</strong> · <span class="muted">verified try-on</span><br>“' + esc(r.text) + '”</p>').join(''),
  };
  $('#pTabBtns').innerHTML = '<button class="on" data-tab="details" role="tab">Details</button><button data-tab="fit" role="tab">' + (p.cat === 'makeup' ? 'Shade guide' : 'Fit') + '</button><button data-tab="reviews" role="tab">Reviews (' + p.reviews + ')</button>';
  const setTab = k => { $$('#pTabBtns [data-tab]').forEach(b => b.classList.toggle('on', b.dataset.tab === k)); $('#tabBody').innerHTML = tabs[k]; };
  setTab('details');
  $('#pTabBtns').addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if (b) setTab(b.dataset.tab); });
  document.addEventListener('click', e => { const g = e.target.closest('[data-tab-go]'); if (g) { e.preventDefault(); setTab(g.dataset.tabGo); $('#pTabs').scrollIntoView({ behavior: 'smooth', block: 'center' }); } });

  /* ───── Product-WearWith ───── */
  const pairs = P.filter(x => x.cat !== p.cat && x.tryon).slice(0, 3);
  if (pairs.length) {
    $('#pWear').hidden = false;
    $('#pWearList').innerHTML = pairs.map(x => '<a class="wear-row flex items-center gap-3.5" href="' + url.product(x.id) + '"><img class="h-[72px] w-[72px] rounded-[14px] object-cover" src="' + x.img + '" alt="" />' +
      '<div class="min-w-0 flex-1"><strong class="block text-base font-semibold">' + esc(x.name) + '</strong><small class="text-sm text-muted">' + money(x.price) + ' · ' + catOf(x.cat).short + '</small></div>' +
      '<span class="link-more pr-3 text-sm">View ' + I.arrow + '</span></a>').join('');
  }

  /* ───── Product-Related ───── */
  const rel = P.filter(x => x.id !== p.id && (x.cat === p.cat || x.tryon)).slice(0, 4);
  $('#pAllLink').href = url.category(c.id); $('#pAllLink').innerHTML = 'All ' + c.name.toLowerCase() + ' ' + I.arrow;
  window.UI.renderGrid($('#pRelated'), rel);

  /* ───── Product-StickyBuy ───── (mobile bar shows once the main Add button has scrolled above the viewport) */
  const sb = $('#stickyBuy');
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([en]) => sb.classList.toggle('on', !en.isIntersecting && en.boundingClientRect.top < 0)).observe($('#addBtn'));
  }
})();
