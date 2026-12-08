# ÉCLAT — Virtual Try-On Store (React)

A front-end only store built with **React 19 + Vite + Tailwind CSS v4 + react-router / react-router-dom 7.18**.
Products come from `public/js/products.json`.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in /dist
npm run preview   # serve the build
```

## Pages (routes)

| Page | Route | Folder |
| --- | --- | --- |
| Home | `/` | `src/pages/Home` |
| Shop | `/shop` (`?q=`, `?cat=`, `?sort=`, `?tryon=1`) | `src/pages/Shop` |
| Category | `/category/:categoryId` | `src/pages/Category` |
| Single product | `/product/:productId` | `src/pages/SingleProduct` |
| Get the look | `/get-the-look` | `src/pages/GetTheLook` |
| Cart | `/cart` | `src/pages/Cart` |
| Checkout | `/checkout` | `src/pages/Checkout` |

Every page folder holds one `.jsx` file per section (for example `Home/HomeHero.jsx`,
`Shop/ShopFilters.jsx`) and the page file that puts them together (`Home/Home.jsx`).
Each section file starts with a comment using the same names as the HTML version (`Shop-Side`, `Home-Hero` …).

## Project structure

```
public/
  css/   styles.css, motion.css   (the design + motion classes, loaded from index.html)
  js/    products.json            (the product data — the only file the React app reads)
  img/   all pictures
src/
  main.jsx            router + providers
  App.jsx             the route list
  index.css           Tailwind import + design tokens (@theme)
  pages/              one folder per page (see above)
  components/         shared UI: ProductCard, ProductGrid, Drawer, TryOnStudio, ...
    layout/           Header, Footer, TabBar, MainLayout, AppShell
    drawers/          Cart / My Looks / Menu / Search side panels
  context/            ProductsContext (loads products.json), StoreContext (cart, saved, promo, order), UIContext (toast, drawers, studio)
  hooks/              useLocalStorage, useMotion (scroll reveal + card tilt), useScrolledPast, ...
  utils/              cart.js (totals), catalog.js (filter + sort), format.js
  data/               looks.js, reviews.js
```

## Products (`public/js/products.json`)

`{ categories: [...], products: [...] }`. Add or edit a product there and it appears everywhere.
A product looks like:

```json
{ "id": "sol-aviator", "name": "Solène Aviator", "category": "eyewear", "subcategory": "Aviator",
  "price": 128, "oldPrice": 160, "rating": 4.8, "reviewCount": 412, "badge": "Bestseller", "isNew": false,
  "image": "img/p-aviator.webp", "images": ["...", "...", "..."],
  "colors": [{ "name": "Gold / Brown", "hex": "#C8A165" }], "fit": "Oval · Heart · Square",
  "tryOn": { "type": "glasses" } }
```

To use a real API later, change the one `fetch` in `src/context/ProductsContext.jsx`.

## Good to know

- **Bag**: handled by the [react-use-cart](https://www.npmjs.com/package/react-use-cart) library (`<CartProvider>` in `src/main.jsx`, `useCart()` in components). Extra shop logic (colour variants, max quantity, totals) is in `src/context/StoreContext.jsx`.
- **Saved pieces, promo code, last order** are kept in `localStorage`. Promo codes: `ECLAT10`, `FREESHIP`.
- **Try-On Studio** is a UI shell: it opens the camera (or a demo model), shows the chosen pieces and can capture a photo.
  Real face tracking can be plugged in where the `<video>` is (`src/components/TryOnStudio.jsx`).
- **Motion**: the animations live in `public/css/motion.css`. `src/hooks/useMotion.js` adds scroll-reveal and the card tilt.
  Elements with the class `rv` fade in on scroll — keep their `className` constant.
- **Deploying to a sub-folder** (e.g. GitHub Pages `/repo/`): set `base: '/repo/'` in `vite.config.js`.
  The router and all asset paths follow `import.meta.env.BASE_URL` automatically.
  On static hosts, add a `404.html` copy of `index.html` so direct links like `/shop` work.
- The other scripts in `public/js/` come from the plain HTML version and are not used by the React app.
