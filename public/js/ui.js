/* ============================================================
   ÉCLAT — ui.js
   Shared UI used on every page:
     Global-Header      badges, search, mobile menu
     Global-ProductCard card() / catTile() templates
     Global-Overlays    scrim + drawer + toast (injected)
     Global-CartDrawer  mini bag
     Global-TryOnStudio live try-on modal (UI shell: camera or demo model)
   Exposes window.UI. In React each of these becomes a component.
   ============================================================ */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const P = window.PRODUCTS, C = window.CATEGORIES;
  const byId = id => P.find(p => p.id === id);
  const catOf = id => C.find(c => c.id === id);
  const money = n => '$' + (Number.isInteger(n) ? n : n.toFixed(2));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const url = {
    product: id => 'single-product.html?id=' + id,
    category: id => 'category.html?c=' + id,
    shop: (qs) => 'shop.html' + (qs || ''),
  };

  /* FontAwesome icon helpers */
  const I = {
    cam: '<i class="fa-solid fa-camera"></i>',
    arrow: '<i class="fa-solid fa-arrow-right"></i>',
    heart: on => '<i class="fa-' + (on ? 'solid' : 'regular') + ' fa-heart"></i>',
    star: '<i class="fa-solid fa-star"></i>',
    sparkle: '<i class="fa-solid fa-wand-magic-sparkles"></i>',
    x: '<i class="fa-solid fa-xmark"></i>',
    bag: '<i class="fa-solid fa-bag-shopping"></i>',
    check: '<i class="fa-solid fa-check"></i>',
    trash: '<i class="fa-regular fa-trash-can"></i>',
    filter: '<i class="fa-solid fa-sliders"></i>',
    lock: '<i class="fa-solid fa-lock"></i>',
    truck: '<i class="fa-solid fa-truck"></i>',
  };

  /* ───────── Toast ───────── */
  function toast(msg) {
    const t = $('#toast'); if (!t) return;
    t.textContent = msg; t.classList.add('on');
    clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('on'), 2600);
  }

  /* ───────── Global-ProductCard ───────── */
  const stars = p => '<span class="stars">' + I.star + p.rating.toFixed(1) + '</span>';
  function card(p) {
    const sale = p.old ? '<span class="pill sale">-' + Math.round((1 - p.price / p.old) * 100) + '%</span>' : '';
    const tag = p.tag ? '<span class="pill">' + (p.tag === 'AI Match' ? I.sparkle : '') + p.tag + '</span>' : '';
    const on = window.Store.wish.has(p.id);
    return '<article class="card rv" data-testid="card-product-' + p.id + '">' +
      '<a class="media" href="' + url.product(p.id) + '" aria-label="' + esc(p.name) + '">' +
        '<img class="main" src="' + p.img + '" alt="' + esc(p.name) + '" loading="lazy" />' +
        '<img class="alt" src="' + p.model + '" alt="" loading="lazy" />' +
      '</a>' +
      '<div class="tags">' + sale + tag + '</div>' +
      '<button class="fav ' + (on ? 'on' : '') + '" data-fav="' + p.id + '" aria-label="Save ' + esc(p.name) + '">' + I.heart(on) + '</button>' +
      (p.tryon ? '<button class="try" data-try="' + p.id + '">' + I.cam + ' Try it on live</button>' : '') +
      '<div class="body">' +
        '<div class="meta"><span>' + catOf(p.cat).short + ' · ' + p.sub + '</span>' + stars(p) + '</div>' +
        '<h3><a href="' + url.product(p.id) + '">' + esc(p.name) + '</a></h3>' +
        '<div class="swatches">' + p.colors.map(c => '<i style="background:' + c[1] + '" title="' + esc(c[0]) + '"></i>').join('') + '</div>' +
        '<div class="price"><b>' + money(p.price) + '</b>' + (p.old ? '<s>' + money(p.old) + '</s>' : '') + '</div>' +
      '</div></article>';
  }
  function catTile(c) {
    return '<a class="cat rv" href="' + url.category(c.id) + '">' +
      '<div class="img"><img src="' + c.img + '" alt="' + esc(c.name) + '" loading="lazy" /></div>' +
      '<span class="cam" aria-hidden="true">' + I.cam + '</span>' +
      '<div class="lbl"><strong>' + c.short + '</strong><small>' + P.filter(p => p.cat === c.id).length + ' items</small></div></a>';
  }
  function renderGrid(el, list) {
    el.innerHTML = list.map(card).join('');
    if (window.Motion) window.Motion.refresh(el);
  }

  /* ───────── Badges / wishlist ───────── */
  function syncBadges() {
    const n = window.Store.cart.count(), w = window.Store.wish.all().length;
    const cc = $('#cartCount'); if (cc) { const prev = cc.textContent; cc.textContent = n; cc.hidden = !n; if (prev !== String(n) && n) { cc.classList.remove('bump'); void cc.offsetWidth; cc.classList.add('bump'); } }
    const wc = $('#wishCount'); if (wc) { wc.textContent = w; wc.hidden = !w; }
  }
  function toggleWish(id) {
    const on = window.Store.wish.toggle(id);
    $$('[data-fav="' + id + '"]').forEach(b => { b.classList.toggle('on', on); const i = $('i', b); if (i) i.className = 'fa-' + (on ? 'solid' : 'regular') + ' fa-heart'; });
    toast(on ? 'Saved to My Looks' : 'Removed from My Looks');
  }
  function addToCart(id, color, qty) {
    const p = byId(id); if (!p) return;
    window.Store.cart.add(id, color, qty);
    toast(p.name + ' added to your bag');
  }

  /* ───────── Global-Overlays (injected once) ───────── */
  function injectOverlays() {
    if ($('#drawer')) return;
    const wrap = document.createElement('div');
    wrap.innerHTML =
      '<!-- Global-Overlays: scrim · drawer · toast (injected by ui.js) -->' +
      '<div class="scrim" id="scrim"></div>' +
      '<aside class="drawer" id="drawer" aria-hidden="true"></aside>' +
      '<div class="toast" id="toast" role="status" aria-live="polite"></div>';
    while (wrap.firstChild) document.body.appendChild(wrap.firstChild);
  }
  function openDrawer(html, side) {
    const d = $('#drawer'); d.className = 'drawer' + (side === 'left' ? ' left' : ''); d.innerHTML = html;
    requestAnimationFrame(() => { d.classList.add('on'); $('#scrim').classList.add('on'); });
    d.setAttribute('aria-hidden', 'false');
  }
  function closeDrawer() { const d = $('#drawer'); if (!d) return; d.classList.remove('on'); $('#scrim').classList.remove('on'); d.setAttribute('aria-hidden', 'true'); }
  const drawerHead = t => '<div class="drawer-head"><h3>' + t + '</h3><button class="icon-btn" data-close-drawer aria-label="Close">' + I.x + '</button></div>';

  /* ───────── Global-CartDrawer ───────── */
  function cartHTML() {
    const items = window.Store.cart.items(), t = window.Store.totals();
    const body = items.length ? items.map((l, i) => {
      const p = byId(l.id);
      return '<div class="line-item"><img src="' + p.img + '" alt=""/><div><strong>' + esc(p.name) + '</strong><small>' + esc(l.color) + '</small>' +
        '<div class="qty"><button data-cq="' + i + ':-1" aria-label="Decrease">−</button><span>' + l.qty + '</span><button data-cq="' + i + ':1" aria-label="Increase">+</button></div></div><b>' + money(p.price * l.qty) + '</b></div>';
    }).join('')
      : '<div class="empty" style="margin-top:20px"><h3>Your bag is empty</h3><p>Try something on — you’ll know when it’s the one.</p><button class="btn btn-primary" data-open-tryon>' + I.cam + ' Open live try-on</button></div>';
    const progress = !t.subtotal ? '' : t.remaining > 0
      ? '<div class="pill pill-gold" style="justify-content:center;padding:8px">Add ' + money(t.remaining) + ' more for free shipping</div>'
      : '<div class="pill" style="justify-content:center;padding:8px;background:#E4F3EC;color:var(--success)">You’ve unlocked free shipping</div>';
    return drawerHead('Your bag (' + t.count + ')') + '<div class="drawer-body">' + body + '</div>' +
      (items.length ? '<div class="drawer-foot">' + progress +
        '<div class="sum"><span>Subtotal</span><span>' + money(t.subtotal) + '</span></div>' +
        '<div class="sum"><span>Shipping</span><span>' + (t.shipping ? money(t.shipping) : 'Free') + '</span></div>' +
        '<div class="sum total"><span>Total</span><span>' + money(t.total) + '</span></div>' +
        '<a class="btn btn-ghost btn-block" href="cart.html">View bag</a>' +
        '<a class="btn btn-primary btn-block" href="checkout.html">Checkout securely</a></div>' : '');
  }
  function looksHTML() {
    const saved = window.Store.wish.all().map(byId);
    const snaps = (UI.looks || []).map(s => '<img src="' + s + '" alt="Captured look" style="border-radius:14px;aspect-ratio:3/4;object-fit:cover"/>').join('');
    return drawerHead('My Looks') + '<div class="drawer-body">' +
      (snaps ? '<div class="opt-label">Captured looks</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:20px">' + snaps + '</div>' : '') +
      '<div class="opt-label">Saved pieces</div>' +
      (saved.length ? saved.map(p => '<a class="line-item" href="' + url.product(p.id) + '"><img src="' + p.img + '" alt=""/><div><strong>' + esc(p.name) + '</strong><small>' + money(p.price) + '</small></div>' + I.arrow + '</a>').join('')
        : '<p class="muted">Tap the heart on any piece — or snap a photo in the try-on studio — to keep it here.</p>') + '</div>';
  }
  function menuHTML() {
    return '<div class="drawer-head"><div class="brand"><span class="brand-name">ÉCLAT</span><span class="brand-sub">Virtual Try-On</span></div><button class="icon-btn" data-close-drawer aria-label="Close">' + I.x + '</button></div>' +
      '<div class="drawer-body mnav"><a href="index.html">Home</a><a href="shop.html">Shop all</a>' +
      C.map(c => '<a href="' + url.category(c.id) + '"><img src="' + c.img + '" alt=""/>' + c.name + '</a>').join('') +
      '<button class="btn btn-primary btn-block" style="margin-top:18px" data-open-tryon>' + I.cam + ' Live Try-On Studio</button></div>';
  }
  function searchHTML() {
    return drawerHead('Search') + '<div class="drawer-body"><label class="search" style="width:100%"><i class="fa-solid fa-magnifying-glass"></i><input id="mSearch" type="search" placeholder="Search glasses, lipstick…"/></label><div id="mResults" style="margin-top:12px"></div></div>';
  }

  /* ───────── Global-TryOnStudio ───────── */
  const SLOT_LABEL = { glasses: 'Eyewear', earrings: 'Earrings', necklace: 'Necklace', lips: 'Lips', blush: 'Cheeks', eyes: 'Eyes' };
  const Studio = {
    el: null, S: null,
    build() {
      if (this.el) return;
      const el = document.createElement('div');
      el.className = 'tryon'; el.id = 'tryon'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Live virtual try-on'); el.setAttribute('aria-hidden', 'true');
      el.innerHTML =
        '<!-- Global-TryOnStudio -->' +
        '<div class="t-stage"><div class="t-view" id="tView">' +
          '<video id="tVideo" playsinline muted></video>' +
          '<img class="t-demo" id="tDemo" src="img/model-bare.webp" alt="Demo model" />' +
          '<div class="scan-frame" aria-hidden="true"><i></i><i></i><i></i><i></i><b></b></div>' +
          '<div class="t-worn" id="tWorn"></div>' +
        '</div>' +
        '<div class="t-status" id="tStatus"><div class="spinner"></div><div>Starting camera…</div></div>' +
        '<div class="t-top"><button class="t-btn" id="tClose" aria-label="Close try-on">' + I.x + '</button>' +
          '<div style="display:flex;gap:8px;align-items:center"><span class="pill" id="tMode"><span class="dot-live"></span>LIVE</span><span class="pill">' + I.sparkle + ' AI fit</span></div>' +
          '<span style="width:44px"></span></div>' +
        '<div class="t-bottom"><button class="t-btn" id="tSource" aria-label="Switch camera or demo model" title="Switch camera / demo model"><i class="fa-solid fa-rotate"></i></button>' +
          '<button class="shutter" id="tSnap" aria-label="Capture look"><span></span></button>' +
          '<button class="t-btn" id="tClear" aria-label="Remove all products" title="Clear all"><i class="fa-regular fa-trash-can"></i></button></div>' +
      '</div>' +
      '<aside class="t-panel">' +
        '<div class="head"><span class="eyebrow">Try-On Studio</span><h3 style="margin-top:6px">Mix &amp; match live</h3><p class="muted" style="margin:6px 0 0;font-size:14px">Tap pieces to wear them together. One per slot.</p></div>' +
        '<div class="t-cats" id="tCats"><button class="chip active" data-tcat="all">All</button><button class="chip" data-tcat="eyewear">Eyewear</button><button class="chip" data-tcat="earrings">Earrings</button><button class="chip" data-tcat="necklaces">Necklaces</button><button class="chip" data-tcat="makeup">Makeup</button></div>' +
        '<div class="ai-tip">' + I.sparkle + '<span>Look straight at the camera — AI is reading your face shape and undertone.</span></div>' +
        '<div class="t-list" id="tList"></div>' +
        '<div class="t-foot"><div class="sum" style="font-size:14px"><span id="tCount">0 pieces on</span><b id="tTotal">$0</b></div>' +
          '<button class="btn btn-outline btn-sm" id="tSave">' + I.heart(false) + ' Save look</button>' +
          '<button class="btn btn-primary btn-sm" id="tBuy">Shop the look</button></div>' +
      '</aside>';
      document.body.appendChild(el); this.el = el;
      el.addEventListener('click', e => {
        const S = this.S, t = e.target;
        if (t.closest('#tClose')) return this.close();
        const ch = t.closest('[data-tcat]'); if (ch) { S.cat = ch.dataset.tcat; return this.render(); }
        const it = t.closest('[data-tp]'); if (it) { const p = byId(it.dataset.tp); S.sel[p.tryon] && S.sel[p.tryon] === p.id ? delete S.sel[p.tryon] : (S.sel[p.tryon] = p.id); return this.render(); }
        if (t.closest('#tClear')) { S.sel = {}; return this.render(); }
        if (t.closest('#tSource')) return S.mode === 'live' ? this.useDemo() : this.startCamera();
        if (t.closest('#tSnap')) return this.snap();
        if (t.closest('#tSave')) { const ids = Object.values(S.sel); if (!ids.length) return toast('Pick a piece first'); ids.forEach(id => { if (!window.Store.wish.has(id)) window.Store.wish.toggle(id); }); return toast('Look saved to My Looks'); }
        if (t.closest('#tBuy')) { const ids = Object.values(S.sel); if (!ids.length) return toast('Pick a piece first'); ids.forEach(id => window.Store.cart.add(id)); this.close(); return toast(ids.length + (ids.length === 1 ? ' piece' : ' pieces') + ' added to your bag'); }
      });
    },
    open(opts) {
      opts = opts || {}; this.build();
      const S = this.S = { sel: {}, cat: 'all', mode: 'demo', stream: null };
      if (opts.cat) S.cat = opts.cat;
      const ids = opts.products || (opts.product ? [opts.product] : []);   /* one product, or a whole look */
      ids.forEach(id => { const p = byId(id); if (p && p.tryon) { S.sel[p.tryon] = p.id; S.cat = ids.length > 1 ? 'all' : p.cat; } });
      this.el.classList.add('on'); this.el.setAttribute('aria-hidden', 'false'); document.documentElement.style.overflow = 'hidden';
      this.render(); this.startCamera();
    },
    close() {
      if (!this.el) return; this.stop();
      this.el.classList.remove('on'); this.el.setAttribute('aria-hidden', 'true'); document.documentElement.style.overflow = '';
    },
    render() {
      const S = this.S, list = P.filter(p => p.tryon && (S.cat === 'all' || p.cat === S.cat));
      $('#tList').innerHTML = list.map(p => { const on = S.sel[p.tryon] === p.id;
        return '<button class="t-item ' + (on ? 'on' : '') + '" data-tp="' + p.id + '"><img src="' + p.img + '" alt=""/><div><strong>' + esc(p.name) + '</strong><small>' + SLOT_LABEL[p.tryon] + ' · ' + money(p.price) + '</small></div><span class="chk">' + (on ? I.check : '') + '</span></button>'; }).join('');
      $$('#tCats .chip').forEach(c => c.classList.toggle('active', c.dataset.tcat === S.cat));
      const sel = Object.values(S.sel).map(byId);
      $('#tCount').textContent = sel.length + (sel.length === 1 ? ' piece' : ' pieces') + ' on';
      $('#tTotal').textContent = money(sel.reduce((a, p) => a + p.price, 0));
      $('#tWorn').innerHTML = sel.map(p => '<div class="sticker"><img src="' + p.img + '" alt=""/><span>' + esc(p.name) + '</span></div>').join('');
    },
    setStatus(kind, msg) {
      const el = $('#tStatus'); if (!el) return;
      if (!kind) { el.style.display = 'none'; return; }
      el.style.display = ''; el.innerHTML = (kind === 'spin' ? '<div class="spinner"></div>' : '') + '<div>' + msg + '</div>';
    },
    stop() { if (this.S && this.S.stream) { this.S.stream.getTracks().forEach(t => t.stop()); this.S.stream = null; } },
    async startCamera() {
      const S = this.S; this.stop(); this.setStatus('spin', 'Starting camera…');
      try {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw new Error('unsupported');
        const stream = await Promise.race([new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 9000)), navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 960 } }, audio: false })]);
        if (!this.S || this.S !== S) { stream.getTracks().forEach(t => t.stop()); return; }
        S.stream = stream; const v = $('#tVideo'); v.srcObject = stream; await v.play();
        v.style.display = 'block'; $('#tDemo').style.display = 'none'; S.mode = 'live';
        $('#tMode').innerHTML = '<span class="dot-live"></span>LIVE'; this.setStatus(null);
      } catch (e) {
        this.useDemo(e && e.name === 'NotAllowedError' ? 'Camera permission was declined.' : 'No camera available here.');
      }
    },
    useDemo(reason) {
      const S = this.S; this.stop(); S.mode = 'demo';
      $('#tVideo').style.display = 'none'; $('#tDemo').style.display = 'block';
      $('#tMode').textContent = 'Demo model';
      if (reason) { this.setStatus('msg', reason + ' Showing our demo model so you can still try every piece.'); setTimeout(() => this.S === S && S.mode === 'demo' && this.setStatus(null), 3600); }
      else this.setStatus(null);
    },
    snap() {
      const S = this.S, view = $('#tView'), c = document.createElement('canvas'); c.width = 600; c.height = 800;
      const g = c.getContext('2d'), src = S.mode === 'live' ? $('#tVideo') : $('#tDemo');
      try {
        const sw = src.videoWidth || src.naturalWidth, sh = src.videoHeight || src.naturalHeight, ar = 3 / 4;
        let cw = sw, ch = sw / ar; if (ch > sh) { ch = sh; cw = sh * ar; }
        if (S.mode === 'live') { g.translate(c.width, 0); g.scale(-1, 1); }
        g.drawImage(src, (sw - cw) / 2, (sh - ch) / 2, cw, ch, 0, 0, c.width, c.height);
        const data = c.toDataURL('image/jpeg', .85); (UI.looks = UI.looks || []).unshift(data);
        const prev = document.createElement('div'); prev.className = 'snap-preview rise'; prev.style.cssText = 'position:absolute;right:20px;bottom:110px;width:90px;border-radius:14px;overflow:hidden;border:3px solid #fff;z-index:3;box-shadow:var(--shadow-lg)';
        prev.innerHTML = '<img src="' + data + '" alt="" style="width:100%;display:block">'; view.appendChild(prev); setTimeout(() => prev.remove(), 2600);
        toast('Look captured — find it in My Looks');
      } catch (e) { toast('Could not capture this frame'); }
    },
  };

  /* ───────── Global click delegation ───────── */
  document.addEventListener('click', e => {
    const t = e.target;
    const fav = t.closest('[data-fav]'); if (fav) { e.preventDefault(); toggleWish(fav.dataset.fav); return; }
    const tr = t.closest('[data-try]'); if (tr) { e.preventDefault(); closeDrawer(); Studio.open({ product: tr.dataset.try }); return; }
    const ot = t.closest('[data-open-tryon]'); if (ot) { e.preventDefault(); closeDrawer(); const v = ot.dataset.openTryon; Studio.open(v && v !== 'mix' ? { cat: v } : {}); return; }
    const add = t.closest('[data-add]'); if (add) { e.preventDefault(); addToCart(add.dataset.add, add.dataset.color, +add.dataset.qty || 1); return; }
    const soon = t.closest('[data-soon]'); if (soon) { e.preventDefault(); toast('This page is not part of the prototype yet'); return; }
    if (t.closest('[data-close-drawer]') || t.id === 'scrim') closeDrawer();
    if (t.closest('#cartBtn')) openDrawer(cartHTML());
    if (t.closest('#wishBtn') || t.closest('#looksTab')) openDrawer(looksHTML());
    if (t.closest('#menuBtn')) openDrawer(menuHTML(), 'left');
    if (t.closest('#searchBtnM')) { openDrawer(searchHTML()); setTimeout(() => { const i = $('#mSearch'); i && i.focus(); }, 300); }
    const cq = t.closest('[data-cq]'); if (cq) { const [i, d] = cq.dataset.cq.split(':').map(Number); window.Store.cart.change(i, d); $('#drawer').innerHTML = cartHTML(); }
  });
  document.addEventListener('input', e => {
    if (e.target.id === 'mSearch') {
      const q = e.target.value.toLowerCase().trim();
      const r = q ? P.filter(p => (p.name + ' ' + p.sub + ' ' + p.cat).toLowerCase().includes(q)) : [];
      $('#mResults').innerHTML = r.map(p => '<a class="line-item" href="' + url.product(p.id) + '"><img src="' + p.img + '" alt=""/><div><strong>' + esc(p.name) + '</strong><small>' + money(p.price) + '</small></div>' + I.arrow + '</a>').join('') || (q ? '<p class="muted">No matches.</p>' : '');
    }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeDrawer(); Studio.close(); }
    if (e.key === 'Enter' && e.target.id === 'searchInput' && document.body.dataset.page !== 'shop') {
      const q = e.target.value.trim(); if (q) location.href = url.shop('?q=' + encodeURIComponent(q));
    }
  });

  /* ───────── init ───────── */
  const UI = window.UI = { $, $$, P, C, byId, catOf, money, esc, url, I, toast, card, catTile, renderGrid, syncBadges, toggleWish, addToCart, openDrawer, closeDrawer, drawerHead, cartHTML, Studio, looks: [] };
  injectOverlays();
  window.Store.on(type => { syncBadges(); const d = $('#drawer'); if (d && d.classList.contains('on') && $('.drawer-head h3') && /^Your bag/.test($('.drawer-head h3').textContent) && type === 'sync') d.innerHTML = cartHTML(); });
  document.addEventListener('DOMContentLoaded', syncBadges);
  syncBadges();
})();
