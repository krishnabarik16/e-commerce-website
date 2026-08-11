# Groove & Co — Store

A storefront for shirts, pants, sarees, makeup, and grocery, built with
React, Context API, nested routing (React Router v6), Tailwind CSS, and
live product data from the DummyJSON API via Axios.

## Run it

```bash
npm install
npm run dev
```

Then open the printed local URL. Product data and images are fetched live
from `dummyjson.com`, so you need an internet connection in the browser.

## Where each React concept lives

| Concept | Where |
|---|---|
| Props (parent → child) | `product` passed into `<ProductCard product={p} />` everywhere it's rendered |
| `useState` | `ShopIndex`/`Home`/`ProductDetail` (loading/error/data), `Cart` (coupon input), `Shipping`/`Payment` (form fields) |
| `useEffect` | `ShopIndex` (refetch on category change), `Home` (fetch featured on mount), `ProductDetail` (refetch on `:id` change) |
| `useContext` | `useCart()`, `useWishlist()`, `useAuth()`, `useProducts()`, `useCheckoutFlow()` |
| Lists with `map()` + key | every product grid, the category nav, the cart line list |
| `axios.get` | `src/api/client.js` instance, used in `ProductsContext`, `Home`, `ProductDetail` |
| `axios.post` | `Payment.jsx` — places a demo order against `POST /carts/add` |
| Nested routing | `/shop` → category sub-routes; `/checkout` → shipping/payment/confirmation sub-routes |
| `<Outlet />` | `RootLayout`, `ShopLayout`, `CheckoutLayout` |
| `path="*"` | `NotFound` |

## Architecture

**Data — DummyJSON via Axios, no hardcoded products**
- `src/api/client.js` — one shared axios instance.
- `src/context/ProductsContext.jsx` — fetches and caches product lists per
  category tab (`GET /products/category/:slug` or `GET /products/search`),
  consumed with `useContext` from `ShopIndex`.
- `Home.jsx` and `ProductDetail.jsx` fetch independently with their own
  `useState`/`useEffect`, to show the pattern without going through context.
- `src/config/categories.js` maps our five storefront tabs (Food & Grocery,
  Shirts, Pants, Sarees, Makeup) to the closest matching DummyJSON category
  or search term — DummyJSON has no dedicated "pants" or "saree" category,
  so those two fall back to a search query (`jeans`) and the nearest
  category (`womens-dresses`) respectively. This file holds no product
  data itself, only fetch instructions.

**State — Context API**
- `CartContext` — cart lines (full product snapshots + qty), coupon code,
  and GST math, backed by `useReducer` + `localStorage`.
- `WishlistContext` — saved product snapshots, persisted the same way.
- `AuthContext` — minimal mock auth.
- `CheckoutLayout` defines a small scoped `CheckoutFlowContext` so the
  three checkout steps can share shipping data.

**Pricing — GST + coupons**
- `GST_RATE` (18%) and two demo coupon codes (`SAVE10`, `WELCOME20`) live
  in `src/config/categories.js`.
- `CartContext` computes `subtotal → discount → GST → total` and exposes
  all four; `Cart.jsx` and the `Payment` step both render the full
  breakdown.

**Routing — nested, two levels deep**
```
/                          RootLayout (Navbar + Footer + Outlet)
├── /                      Home
├── /shop                  ShopLayout (category sidebar + Outlet)
│   ├── /shop                → ShopIndex ("all")
│   └── /shop/:category      → ShopIndex (fetches that tab)
├── /product/:id           ProductDetail (fetches by id)
├── /cart                  Cart
├── /wishlist               Wishlist
├── /checkout               CheckoutLayout (step indicator + Outlet, route-guarded)
│   ├── /checkout/shipping
│   ├── /checkout/payment   (places the demo order via axios.post)
│   └── /checkout/confirmation
└── *                       NotFound
```

**Styling — Tailwind CSS**
Custom design tokens live in `tailwind.config.js`: a vinyl-record-inspired
palette (ink black, cream, amber accent, rust) and a three-tier type
system (Fraunces / Inter / IBM Plex Mono).
