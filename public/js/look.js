/* ============================================================
   ÉCLAT — look.js   (get-the-look.html)
   Sections:  Look-Looks (three curated looks) — each look = photo + pieces + total + actions
   ============================================================ */
(function () {
  'use strict';
  const { $, $$, byId, catOf, money, esc, I, url, toast } = window.UI;

  const LOOKS = [
    { id: 'golden-hour', img: 'img/look3.webp', tag: 'Everyday glow', name: 'Golden Hour', blurb: 'Chunky gold hoops, a dainty flower pendant and a glossy rose lip — easy, warm, finished.', pieces: ['lou-hoops', 'fleur-pendant', 'glaze-gloss'] },
    { id: 'soft-pearl', img: 'img/look2.webp', tag: 'Soft & polished', name: 'Soft Pearl', blurb: 'Fine gold round frames with pearl drops and a petal-pink cheek for a quietly elegant look.', pieces: ['aria-round', 'perla-drops', 'peach-blush'] },
    { id: 'bold-cat-eye', img: 'img/look1.webp', tag: 'Statement', name: 'Bold Cat-Eye', blurb: 'Tortoise cat-eye sunglasses, a deep berry lip and rosy eyes. Go out loud.', pieces: ['mila-cateye', 'velvet-berry', 'dusk-palette'] },
  ];

  /* ───── Look-Looks ───── */
  const root = $('#looks');
  root.innerHTML = LOOKS.map((l, i) => {
    const items = l.pieces.map(byId), total = items.reduce((a, p) => a + p.price, 0);
    return '<article class="look-row rv grid items-center gap-6 md:grid-cols-2 md:gap-14" id="' + l.id + '">' +
      '<figure class="relative m-0 overflow-hidden rounded-[28px] shadow-[var(--shadow-md)] md:rounded-[32px] ' + (i % 2 ? 'md:order-2' : '') + '">' +
        '<img class="aspect-[4/5] w-full object-cover md:aspect-[5/5]" src="' + l.img + '" alt="' + esc(l.name) + ' look" loading="lazy" />' +
        '<span class="pill absolute top-4 left-4 z-10 w-fit whitespace-nowrap" style="background:rgba(255,255,255,.92);color:var(--ink)">' + I.sparkle + ' ' + l.tag + '</span>' +
      '</figure>' +
      '<div class="flex flex-col gap-5">' +
        '<div><span class="eyebrow">Look 0' + (i + 1) + '</span><h2 class="h2 mt-2.5">' + l.name.replace(/(\S+)$/, '<em>$1</em>') + '</h2><p class="muted mt-3 max-w-[46ch]">' + l.blurb + '</p></div>' +
        '<div class="panel p-2 md:p-3">' + items.map(p =>
          '<div class="flex items-center gap-3.5 rounded-2xl p-2">' +
            '<a href="' + url.product(p.id) + '"><img class="h-[68px] w-[68px] rounded-[14px] object-cover" src="' + p.img + '" alt="" /></a>' +
            '<div class="min-w-0 flex-1"><a href="' + url.product(p.id) + '" class="block text-[15px] font-semibold">' + esc(p.name) + '</a><small class="text-[13px] text-muted">' + catOf(p.cat).short + ' · ' + p.sub + '</small></div>' +
            '<b class="text-[15px]">' + money(p.price) + '</b>' +
            '<button class="icon-btn" data-try="' + p.id + '" aria-label="Try ' + esc(p.name) + ' live" title="Try it on live"><i class="fa-solid fa-camera"></i></button>' +
          '</div>').join('') + '</div>' +
        '<div class="flex items-baseline justify-between px-1"><span class="muted">Complete look</span><b class="text-2xl">' + money(total) + '</b></div>' +
        '<div class="flex flex-wrap gap-3">' +
          '<button class="btn btn-primary flex-1" data-look-add="' + l.id + '">' + I.bag + ' Add all to bag</button>' +
          '<button class="btn btn-outline flex-1" data-look-try="' + l.id + '">' + I.cam + ' Try this look live</button>' +
        '</div>' +
      '</div></article>';
  }).join('');
  window.Motion.refresh(root);

  root.addEventListener('click', e => {
    const a = e.target.closest('[data-look-add]'), t = e.target.closest('[data-look-try]');
    const look = LOOKS.find(l => l.id === ((a && a.dataset.lookAdd) || (t && t.dataset.lookTry)));
    if (!look) return;
    if (a) { look.pieces.forEach(id => window.Store.cart.add(id)); toast(look.name + ' — ' + look.pieces.length + ' pieces added to your bag'); window.UI.openDrawer(window.UI.cartHTML()); }
    if (t) window.UI.Studio.open({ products: look.pieces });
  });
})();
