/* ============================================================
   ÉCLAT — catalog.js   (shop.html + category.html)
   Shared product-listing logic:
     Catalog-State     filter / sort state
     Catalog-Filters   filtersHTML() sidebar markup
     Catalog-Grid      gridHTML() cards (+ promo tile) and empty state
   Exposes window.Catalog. In React: a useCatalog() hook + <Filters/> + <ProductGrid/>.
   ============================================================ */
(function () {
  'use strict';
  const { $, $$, P, C, catOf, money, esc, card, I } = window.UI;

  /* ───── Catalog-State ───── */
  const state = { cats: new Set(), max: 200, tryon: false, colors: new Set(), sort: 'featured', q: '', sub: '' };

  const COLOR_FAMILIES = [['Gold', '#D4AF6A'], ['Rose', '#E9A3B4'], ['Berry', '#9E1F4B'], ['Brown', '#7A4A2A'], ['Silver', '#C9C9D1'], ['Peach', '#F49A86'], ['Noir', '#1E1A1C']];
  const colorMatch = (p, fam) => p.colors.some(c => {
    const n = c[0].toLowerCase();
    return n.includes(fam.toLowerCase()) ||
      (fam === 'Brown' && /tortoise|brown/.test(n)) ||
      (fam === 'Rose' && /rose|pink|petal|blush/.test(n)) ||
      (fam === 'Berry' && /berry|cherry|rosewood/.test(n));
  });
  const SORTS = {
    'price-asc': (a, b) => a.price - b.price,
    'price-desc': (a, b) => b.price - a.price,
    rating: (a, b) => b.rating - a.rating,
    new: (a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0) || b.reviews - a.reviews,
    featured: (a, b) => b.reviews - a.reviews,
  };
  function apply(list) {
    const q = state.q.trim().toLowerCase();
    return list.filter(p =>
      (!state.cats.size || state.cats.has(p.cat)) && p.price <= state.max && (!state.tryon || p.tryon) &&
      (!state.colors.size || [...state.colors].some(f => colorMatch(p, f))) && (!state.sub || p.sub === state.sub) &&
      (!q || (p.name + ' ' + p.sub + ' ' + catOf(p.cat).name).toLowerCase().includes(q))
    ).sort(SORTS[state.sort] || SORTS.featured);
  }
  function reset(keepCat) {
    if (!keepCat) state.cats.clear();
    state.max = 200; state.tryon = false; state.colors.clear(); state.sub = ''; state.q = '';
  }

  /* ───── Catalog-Filters ───── */
  function filtersHTML(lockCat) {
    return (lockCat ? '' :
      '<div class="fgroup"><h4>Category</h4>' + C.map(c =>
        '<label class="check"><input type="checkbox" data-fcat="' + c.id + '"' + (state.cats.has(c.id) ? ' checked' : '') + ' />' + c.name +
        '<small>' + P.filter(p => p.cat === c.id).length + '</small></label>').join('') + '</div>') +
      '<div class="fgroup"><label class="toggle">Try-on ready <input type="checkbox" data-ftry' + (state.tryon ? ' checked' : '') + ' /></label></div>' +
      '<div class="fgroup"><h4>Max price</h4><input class="range" type="range" min="20" max="200" step="5" value="' + state.max + '" data-fmax aria-label="Maximum price" />' +
        '<div class="range-vals"><span>$20</span><span data-fmaxv>Up to ' + money(state.max) + '</span></div></div>' +
      '<div class="fgroup"><h4>Color</h4><div class="color-dots">' + COLOR_FAMILIES.map(f =>
        '<button class="' + (state.colors.has(f[0]) ? 'on' : '') + '" style="background:' + f[1] + '" title="' + f[0] + '" aria-label="' + f[0] + '" aria-pressed="' + state.colors.has(f[0]) + '" data-fcolor="' + f[0] + '"></button>').join('') + '</div></div>' +
      '<div class="fgroup" style="border:0"><button class="btn btn-ghost btn-sm btn-block" data-freset>Clear all filters</button></div>';
  }

  /* ───── Catalog-Grid ───── */
  function gridHTML(list, withPromo) {
    if (!list.length) return '<div class="empty"><h3>Nothing matches — yet</h3><p>Try widening the price range or clearing a filter.</p><button class="btn btn-primary" data-freset>Clear filters</button></div>';
    const cards = list.map(card);
    if (withPromo && list.length > 5) {
      cards.splice(6, 0,
        '<div class="promo-card rv col-span-2 flex flex-col justify-between gap-4 p-5 md:p-7">' +
          '<img src="img/look1.webp" alt="" />' +
          '<span class="pill pill-live" style="align-self:flex-start;position:relative"><span class="dot-live"></span>Live studio</span>' +
          '<h3 class="text-[26px] leading-tight md:text-[32px]">Not sure? <em>See it on you.</em></h3>' +
          '<p class="max-w-[34ch]">Open the camera and try every piece on this page in one session.</p>' +
          '<button class="btn self-start" data-open-tryon>' + I.cam + ' Open camera</button>' +
        '</div>');
    }
    return '<div class="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4 md:grid-cols-3">' + cards.join('') + '</div>';
  }
  function render(el, base, withPromo) {
    const list = apply(base);
    el.innerHTML = gridHTML(list, withPromo);
    window.Motion && window.Motion.refresh(el);
    return list;
  }

  window.Catalog = { state, apply, reset, filtersHTML, gridHTML, render, COLOR_FAMILIES };
})();
