/* ============================================================
   ÉCLAT — store.js
   Front-end "back-end": cart, wishlist (My Looks), promo code and the
   last order, persisted in localStorage (falls back to memory if blocked).
   No server involved. In React this becomes a context/zustand store.
   ============================================================ */
(function () {
  'use strict';

  const KEY = { cart: 'eclat.cart', wish: 'eclat.wish', promo: 'eclat.promo', order: 'eclat.lastOrder' };
  const mem = {};
  const read = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return k in mem ? mem[k] : d; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { mem[k] = v; } };
  const byId = id => window.PRODUCTS.find(p => p.id === id);

  const FREE_SHIPPING_AT = 60;
  const SHIPPING = { standard: 6, express: 14 };
  const PROMOS = {
    ECLAT10: { type: 'pct', value: 10, label: '10% off your order' },
    FREESHIP: { type: 'ship', label: 'Free shipping' },
  };

  const listeners = new Set();
  const emit = type => listeners.forEach(fn => { try { fn(type); } catch (e) { /* ignore */ } });

  const Store = {
    FREE_SHIPPING_AT, SHIPPING, PROMOS,
    on(fn) { listeners.add(fn); return () => listeners.delete(fn); },

    /* ── Cart ── */
    cart: {
      items() { return read(KEY.cart, []).filter(l => byId(l.id)); },
      count() { return this.items().reduce((a, l) => a + l.qty, 0); },
      add(id, color, qty) {
        const p = byId(id); if (!p) return;
        qty = qty || 1; color = color || p.colors[0][0];
        const items = this.items();
        const ex = items.find(l => l.id === id && l.color === color);
        if (ex) ex.qty = Math.min(9, ex.qty + qty); else items.push({ id, color, qty: Math.min(9, qty) });
        write(KEY.cart, items); emit('cart');
      },
      change(i, d) {
        const items = this.items(); if (!items[i]) return;
        items[i].qty = Math.min(9, items[i].qty + d);
        if (items[i].qty < 1) items.splice(i, 1);
        write(KEY.cart, items); emit('cart');
      },
      remove(i) { const items = this.items(); items.splice(i, 1); write(KEY.cart, items); emit('cart'); },
      clear() { write(KEY.cart, []); emit('cart'); },
    },

    /* ── Wishlist ("My Looks") ── */
    wish: {
      all() { return read(KEY.wish, []).filter(byId); },
      has(id) { return this.all().includes(id); },
      toggle(id) {
        const list = this.all(); const i = list.indexOf(id);
        i > -1 ? list.splice(i, 1) : list.push(id);
        write(KEY.wish, list); emit('wish'); return i === -1;
      },
    },

    /* ── Promo code ── */
    promo: {
      get() { return read(KEY.promo, null); },
      apply(code) { code = String(code || '').trim().toUpperCase(); if (!PROMOS[code]) return false; write(KEY.promo, code); emit('cart'); return true; },
      clear() { write(KEY.promo, null); emit('cart'); },
    },

    /* ── Totals ── method: 'standard' | 'express' ── */
    totals(method) {
      method = method || 'standard';
      const items = this.cart.items();
      const subtotal = items.reduce((a, l) => a + byId(l.id).price * l.qty, 0);
      const code = this.promo.get(); const promo = code && PROMOS[code];
      const discount = promo && promo.type === 'pct' ? Math.round(subtotal * promo.value) / 100 : 0;
      let shipping = !subtotal ? 0 : method === 'express' ? SHIPPING.express : (subtotal >= FREE_SHIPPING_AT ? 0 : SHIPPING.standard);
      if (promo && promo.type === 'ship' && method === 'standard') shipping = 0;
      const total = Math.max(0, subtotal - discount) + shipping;
      return { subtotal, discount, shipping, total, code: promo ? code : null, promo, remaining: Math.max(0, FREE_SHIPPING_AT - subtotal), progress: Math.min(1, subtotal / FREE_SHIPPING_AT), count: this.cart.count() };
    },

    /* ── Orders ── */
    order: {
      save(o) { write(KEY.order, o); },
      last() { return read(KEY.order, null); },
    },
  };

  window.addEventListener('storage', () => emit('sync'));
  window.Store = Store;
})();
