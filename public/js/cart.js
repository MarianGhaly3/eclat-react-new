/* ============================================================
   ÉCLAT — cart.js   (cart.html)
   Sections:  Cart-ShipBar · Cart-Items · Cart-Summary · Cart-Empty · Cart-Recommended
   State lives in window.Store (localStorage). Re-renders on every cart change.
   ============================================================ */
(function () {
  'use strict';
  const { $, $$, P, byId, catOf, money, esc, I, url, card, toast } = window.UI;
  const S = window.Store;

  function render() {
    const items = S.cart.items(), t = S.totals();
    $('#cartFull').hidden = !items.length; $('#cartEmpty').hidden = !!items.length; $('#cartBar').hidden = !items.length;

    /* Cart-ShipBar */
    $('#shipMsg').innerHTML = t.remaining > 0 ? 'Add <b>' + money(t.remaining) + '</b> more for <b>free shipping</b>' : 'You’ve unlocked <b>free shipping</b> 🎉';
    requestAnimationFrame(() => { $('#shipFill').style.width = Math.round(t.progress * 100) + '%'; });

    /* Cart-Items */
    $('#cartLines').innerHTML = items.map((l, i) => {
      const p = byId(l.id);
      return '<div class="cart-line" data-i="' + i + '">' +
        '<a href="' + url.product(p.id) + '"><img src="' + p.img + '" alt="" /></a>' +
        '<div class="flex min-w-0 flex-col gap-1">' +
          '<div class="flex items-start justify-between gap-3"><div class="min-w-0"><a class="block text-base font-semibold" href="' + url.product(p.id) + '">' + esc(p.name) + '</a>' +
            '<small class="text-[13px] text-muted">' + catOf(p.cat).short + ' · ' + esc(l.color) + '</small></div>' +
            '<b class="text-base">' + money(p.price * l.qty) + '</b></div>' +
          '<div class="mt-auto flex items-center justify-between gap-3 pt-2">' +
            '<div class="qty !h-[38px]"><button data-cq="' + i + ':-1" aria-label="Decrease quantity">−</button><span>' + l.qty + '</span><button data-cq="' + i + ':1" aria-label="Increase quantity">+</button></div>' +
            '<div class="flex items-center gap-1 text-sm">' +
              '<button class="rounded-lg px-2.5 py-1.5 text-muted hover:text-primary" data-save="' + p.id + '">' + I.heart(S.wish.has(p.id)) + ' <span class="hidden sm:inline">Save</span></button>' +
              '<button class="rounded-lg px-2.5 py-1.5 text-muted hover:text-primary" data-rm="' + i + '" aria-label="Remove ' + esc(p.name) + '">' + I.trash + ' <span class="hidden sm:inline">Remove</span></button>' +
            '</div></div></div></div>';
    }).join('');

    /* Cart-Summary */
    $('#cartSum').innerHTML =
      '<div class="sum flex justify-between"><span class="text-ink-2">Subtotal (' + t.count + (t.count === 1 ? ' item' : ' items') + ')</span><span>' + money(t.subtotal) + '</span></div>' +
      (t.discount ? '<div class="sum flex justify-between text-success"><span>Promo ' + t.code + '</span><span>−' + money(t.discount) + '</span></div>' : '') +
      '<div class="sum flex justify-between"><span class="text-ink-2">Shipping</span><span>' + (t.shipping ? money(t.shipping) : 'Free') + '</span></div>' +
      '<div class="sum total flex justify-between border-t border-line pt-3 text-lg font-semibold"><span>Total</span><span>' + money(t.total) + '</span></div>';
    $('#cartBarTotal').textContent = money(t.total);
    const msg = $('#codeMsg');
    if (t.code) { msg.innerHTML = '<span class="text-success"><i class="fa-solid fa-circle-check"></i> ' + t.code + ' applied — ' + t.promo.label + '</span> <button class="underline text-muted" data-clear-code>Remove</button>'; }
  }

  /* events */
  document.addEventListener('click', e => {
    const rm = e.target.closest('[data-rm]');
    if (rm) { const line = rm.closest('.cart-line'); line.classList.add('removing'); setTimeout(() => { S.cart.remove(+rm.dataset.rm); toast('Removed from your bag'); }, 280); return; }
    const sv = e.target.closest('[data-save]'); if (sv) { window.UI.toggleWish(sv.dataset.save); render(); return; }
    if (e.target.closest('[data-clear-code]')) { S.promo.clear(); $('#codeMsg').textContent = ''; }
  });
  $('#codeForm').addEventListener('submit', e => {
    e.preventDefault(); const v = $('#codeInput').value.trim(), m = $('#codeMsg');
    if (!v) return;
    if (S.promo.apply(v)) { $('#codeInput').value = ''; toast('Promo code applied'); }
    else { m.innerHTML = '<span style="color:#D7263D">That code isn’t valid. Try ECLAT10 or FREESHIP.</span>'; }
  });
  S.on(type => { if (type === 'cart' || type === 'sync') { render(); const d = $('#drawer'); if (d && d.classList.contains('on')) { /* drawer handled in ui.js */ } } });
  S.on(type => { if (type === 'wish') render(); });

  render();

  /* Cart-Recommended — try-on pieces not already in the bag */
  const inBag = new Set(S.cart.items().map(l => l.id));
  const rec = P.filter(p => p.tryon && !inBag.has(p.id)).sort((a, b) => b.reviews - a.reviews).slice(0, 4);
  $('#cartRec').innerHTML = rec.map(card).join(''); window.Motion.refresh($('#cartRec'));
})();
