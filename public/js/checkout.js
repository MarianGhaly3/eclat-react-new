/* ============================================================
   ÉCLAT — checkout.js   (checkout.html)
   Sections:  Checkout-Steps · Checkout-Summary · Checkout-Delivery · Checkout-Payment (formatting + validation) ·
              Checkout-Success (order number, recap, confetti)
   Front-end only: nothing is sent anywhere. The last order is kept in localStorage (Store.order).
   ============================================================ */
(function () {
  'use strict';
  const { $, $$, byId, catOf, money, esc, toast } = window.UI;
  const S = window.Store, form = $('#coForm');
  let method = 'standard';

  /* ───── Checkout-Summary ───── */
  function lines(items) {
    return items.map(l => { const p = byId(l.id);
      return '<div class="sum-line"><div class="th"><img src="' + p.img + '" alt="" /><span class="q">' + l.qty + '</span></div>' +
        '<div class="min-w-0"><b class="block truncate text-[15px] font-semibold">' + esc(p.name) + '</b><small class="text-[13px] text-muted">' + esc(l.color) + '</small></div>' +
        '<b class="text-[15px]">' + money(p.price * l.qty) + '</b></div>'; }).join('');
  }
  function sumHTML(t) {
    return '<div class="flex justify-between"><span class="text-ink-2">Subtotal</span><span>' + money(t.subtotal) + '</span></div>' +
      (t.discount ? '<div class="flex justify-between text-success"><span>Promo ' + t.code + '</span><span>−' + money(t.discount) + '</span></div>' : '') +
      '<div class="flex justify-between"><span class="text-ink-2">Shipping</span><span>' + (t.shipping ? money(t.shipping) : 'Free') + '</span></div>' +
      '<div class="flex justify-between border-t border-line pt-3 text-lg font-semibold"><span>Total</span><span>' + money(t.total) + '</span></div>';
  }
  function renderSummary() {
    const items = S.cart.items(), t = S.totals(method);
    $('#coItems').innerHTML = lines(items); $('#coSum').innerHTML = sumHTML(t);
    /* Checkout-Delivery prices */
    const std = S.totals('standard'), exp = S.totals('express');
    $('#optStd').textContent = std.shipping ? money(std.shipping) : 'Free'; $('#optExp').textContent = money(exp.shipping);
  }

  const items0 = S.cart.items();
  if (!items0.length && !S.order.last()) { $('#coEmpty').hidden = false; $('#steps').hidden = true; }
  else if (!items0.length) { showDone(S.order.last(), false); }
  else { $('#coMain').hidden = false; renderSummary(); }

  $$('input[name="ship"]').forEach(r => r.addEventListener('change', () => { method = r.value; renderSummary(); }));

  /* ───── Checkout-Payment · input formatting ───── */
  const digits = v => v.replace(/\D/g, '');
  $('#f-card').addEventListener('input', e => { e.target.value = digits(e.target.value).slice(0, 19).replace(/(.{4})/g, '$1 ').trim(); });
  $('#f-exp').addEventListener('input', e => { let d = digits(e.target.value).slice(0, 4); if (d.length >= 3) d = d.slice(0, 2) + ' / ' + d.slice(2); e.target.value = d; });
  $('#f-cvc').addEventListener('input', e => { e.target.value = digits(e.target.value).slice(0, 4); });

  /* ───── Checkout-Payment · validation ───── */
  const rules = {
    'f-email': v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v),
    'f-phone': v => !v || digits(v).length >= 7,
    'f-first': v => v.trim().length > 0, 'f-last': v => v.trim().length > 0,
    'f-addr': v => v.trim().length > 3, 'f-city': v => v.trim().length > 0, 'f-zip': v => v.trim().length >= 3,
    'f-card': v => { const n = digits(v).length; return n >= 13 && n <= 19; },
    'f-name': v => v.trim().length > 1,
    'f-exp': v => { const m = v.match(/^(\d{2}) \/ (\d{2})$/); if (!m) return false; const mo = +m[1], yr = 2000 + +m[2], now = new Date(); return mo >= 1 && mo <= 12 && (yr > now.getFullYear() || (yr === now.getFullYear() && mo >= now.getMonth() + 1)); },
    'f-cvc': v => /^\d{3,4}$/.test(v),
  };
  function check(id) { const el = $('#' + id), ok = rules[id](el.value); el.closest('.field').classList.toggle('err', !ok); return ok; }
  Object.keys(rules).forEach(id => { const el = $('#' + id); el.addEventListener('blur', () => { if (el.value || el.closest('.field').classList.contains('err')) check(id); }); el.addEventListener('input', () => { if (el.closest('.field').classList.contains('err')) check(id); }); });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const bad = Object.keys(rules).filter(id => !check(id));
    if (bad.length) { const el = $('#' + bad[0]); el.scrollIntoView({ behavior: 'smooth', block: 'center' }); el.focus({ preventScroll: true }); toast('Please check the highlighted fields'); return; }
    const items = S.cart.items(), t = S.totals(method);
    const order = {
      no: 'EC-' + Date.now().toString(36).toUpperCase().slice(-6),
      items: items.map(l => ({ id: l.id, color: l.color, qty: l.qty })), totals: t, method,
      name: $('#f-first').value.trim(), email: $('#f-email').value.trim(),
      ship: [$('#f-addr').value.trim(), $('#f-apt').value.trim(), $('#f-city').value.trim() + ' ' + $('#f-zip').value.trim(), $('#f-country').value].filter(Boolean),
    };
    S.order.save(order); S.promo.clear(); S.cart.clear();
    showDone(order, true);
  });

  /* ───── Checkout-Success ───── */
  function showDone(o, celebrate) {
    $('#coMain').hidden = true; $('#coEmpty').hidden = true; $('#coDone').hidden = false;
    const st = $('#steps'); st.hidden = false;
    $$('#steps > span').forEach(s => { s.classList.remove('on'); s.classList.add('done'); }); $('#stepDone').classList.remove('done'); $('#stepDone').classList.add('on');
    $$('#steps .dot').forEach((d, i) => { d.innerHTML = i === 2 ? '<i class="fa-solid fa-check"></i>' : '<i class="fa-solid fa-check"></i>'; });
    $('#doneTitle').textContent = 'Thank you, ' + o.name;
    $('#doneSub').textContent = 'Your order is confirmed. A receipt is on its way to ' + o.email + '.';
    $('#doneNo').textContent = o.no;
    $('#doneItems').innerHTML = lines(o.items); $('#doneSum').innerHTML = sumHTML(o.totals);
    $('#doneShip').innerHTML = '<b class="text-ink">Shipping to</b>' + o.ship.map(s => '<span>' + esc(s) + '</span>').join('') +
      '<span class="mt-1">' + (o.method === 'express' ? 'Express · 1–2 business days' : 'Standard · 3–5 business days') + '</span>';
    window.scrollTo({ top: 0, behavior: celebrate ? 'smooth' : 'auto' });
    if (celebrate) confetti();
  }
  function confetti() {
    if (window.Motion && window.Motion.reduce) return;
    const box = document.createElement('div'); box.className = 'confetti'; box.setAttribute('aria-hidden', 'true');
    const cols = ['#9E1F4B', '#FF7A6B', '#C8A165', '#EDE3FA', '#F7D9E3'];
    for (let i = 0; i < 70; i++) { const c = document.createElement('i'); c.style.cssText = 'left:' + Math.random() * 100 + '%;background:' + cols[i % cols.length] + ';--dx:' + (Math.random() * 160 - 80) + 'px;animation-duration:' + (1.8 + Math.random() * 1.8) + 's;animation-delay:' + Math.random() * .5 + 's;transform:scale(' + (.6 + Math.random() * .9) + ')'; box.appendChild(c); }
    document.body.appendChild(box); setTimeout(() => box.remove(), 4500);
  }
})();
