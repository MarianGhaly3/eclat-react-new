/* ============================================================
   ÉCLAT — shop.js   (shop.html)
   Sections:  Shop-Hero · Shop-QuickCats · Shop-Side · Shop-Toolbar · Shop-Grid
   URL params: ?q=search  ?cat=makeup  ?sort=new  ?tryon=1
   ============================================================ */
(function () {
  'use strict';
  const { $, $$, P, C, money } = window.UI;
  const S = window.Catalog.state, params = new URLSearchParams(location.search);

  /* initial state from the URL */
  if (params.get('tryon')) S.tryon = true;
  if (params.get('sort') && $('#sortSel [value="' + params.get('sort') + '"]')) S.sort = params.get('sort');
  if (params.get('cat') && C.some(c => c.id === params.get('cat'))) S.cats.add(params.get('cat'));
  if (params.get('q')) { S.q = params.get('q'); const si = $('#searchInput'); if (si) si.value = S.q; }

  /* Shop-Hero subtitle */
  $('#shopSub').textContent = P.length + ' pieces — ' + P.filter(p => p.tryon).length + ' ready to try live on camera.';

  function drawFilters() {
    const html = window.Catalog.filtersHTML(false);
    $('#filters').innerHTML = html;
    const d = $('#drawer .drawer-body.filters-body'); if (d) d.innerHTML = html;
  }
  function drawQuick() {
    $('#quickCats').innerHTML =
      '<button class="chip' + (!S.cats.size ? ' active' : '') + '" data-qcat="">All</button>' +
      C.map(c => '<button class="chip' + (S.cats.size === 1 && S.cats.has(c.id) ? ' active' : '') + '" data-qcat="' + c.id + '">' + c.name + '</button>').join('');
  }
  let list = [];
  function update(full) {
    list = window.Catalog.render($('#results'), P, true);
    $('#resultCount').textContent = list.length + (list.length === 1 ? ' item' : ' items');
    $('#sortSel').value = S.sort;
    const btn = $('#drawer .drawer-foot .btn-primary'); if (btn) btn.textContent = 'Show ' + list.length + ' items';
    drawQuick();
    if (full) drawFilters();
  }

  /* Shop-Side · events (delegated so the desktop column and the mobile drawer share them) */
  document.addEventListener('change', e => {
    const t = e.target;
    if (t.matches('[data-fcat]')) { t.checked ? S.cats.add(t.dataset.fcat) : S.cats.delete(t.dataset.fcat); update(false); }
    else if (t.matches('[data-ftry]')) { S.tryon = t.checked; update(false); }
    else if (t.id === 'sortSel') { S.sort = t.value; update(false); }
  });
  document.addEventListener('input', e => {
    const t = e.target;
    if (t.matches('[data-fmax]')) { S.max = +t.value; $$('[data-fmaxv]').forEach(el => el.textContent = 'Up to ' + money(S.max)); $$('[data-fmax]').forEach(r => r.value = S.max); update(false); }
    else if (t.id === 'searchInput') { S.q = t.value; update(false); }
  });
  document.addEventListener('click', e => {
    const t = e.target;
    const col = t.closest('[data-fcolor]');
    if (col) { const n = col.dataset.fcolor; S.colors.has(n) ? S.colors.delete(n) : S.colors.add(n); $$('[data-fcolor="' + n + '"]').forEach(b => { b.classList.toggle('on', S.colors.has(n)); b.setAttribute('aria-pressed', S.colors.has(n)); }); return update(false); }
    if (t.closest('[data-freset]')) { window.Catalog.reset(false); const si = $('#searchInput'); if (si) si.value = ''; return update(true); }
    const q = t.closest('[data-qcat]');
    if (q) { S.cats.clear(); if (q.dataset.qcat) S.cats.add(q.dataset.qcat); return update(true); }
    if (t.closest('#openFilters')) {
      window.UI.openDrawer(window.UI.drawerHead('Filters') + '<div class="drawer-body filters-body">' + window.Catalog.filtersHTML(false) + '</div>' +
        '<div class="drawer-foot"><button class="btn btn-primary btn-block" data-close-drawer>Show ' + list.length + ' items</button></div>');
    }
  });

  update(true);
})();
