# CLAUDE.md: watch-store

## What this project is
A watch e-commerce demo (shop, product detail, wishlist, cart). I'm upgrading it to a current stack and adding GA4 e-commerce tracking through Google Tag Manager, so I can use it as a portfolio project for analytics/tag-layer frontend roles.

I need to be able to explain every line in an interview. So:
- Keep the code simple and readable. No clever abstractions.
- Work in the phases below, one phase at a time. Stop after each phase, tell me what changed, and wait for me to test and commit before starting the next one.
- Don't redesign the UI. Keep the current look (MUI theme, colors, layout) unless a step below says otherwise.
- Don't add features, libraries or pages that aren't listed here. If something seems needed, ask first.
- Ask before deleting any file that isn't listed for deletion.

## Current state
- Next.js 13.1 Pages Router, React 18, plain JavaScript
- MUI v5 (+ Emotion), Tailwind 3, Redux Toolkit, swiper, react-slick, react-hot-toast
- `src/pages`: index, shop, detail, cart, favorite, about, contacts, delivery, api/hello
- `src/store`: cartSlice, favoriteSlice, filterSlice, watches.js (product data, keyed by product name)

Known problems:
- `cartSlice` stores only product names, and `totalPrice` is added and subtracted by hand, so the total can go wrong (the favorites page "Move to cart" adds the price again for a watch already in the cart). There are no quantities.
- The detail page reads the selected product from Redux (`filterSlice.detail`), not from the URL. A refresh or a shared link shows nothing.
- The checkout button does nothing. There's no order or confirmation page.
- `favoriteSlice` actions get a product object in some places and a name string in others.
- Reducers contain `console.log` calls.

## Target stack
- Next.js 16, App Router, React 19
- Stay on JavaScript (no TypeScript migration in this pass)
- MUI v7 with `@mui/material-nextjs` (`AppRouterCacheProvider`) for Emotion in the App Router
- Redux Toolkit stays, with the store provided from a client component
- `@next/third-parties` for GTM

---

## Phase 1: Upgrade and move to the App Router
1. Upgrade `next`, `react`, `react-dom`, `eslint-config-next`, and the MUI packages to versions that work with Next 16 / React 19. Check that swiper, react-slick and react-hot-toast still work; upgrade them if needed. Keep Tailwind 3 unless it breaks.
2. Create `src/app/layout.js` with the html/body, fonts, and a `src/app/providers.js` client component (`"use client"`) that wraps: Redux `Provider`, `AppRouterCacheProvider`, MUI `ThemeProvider` (move the theme from `_app.js`), and the `Toaster`. Header and Footer go in the layout.
3. Move each page to `src/app/<route>/page.js`. Components that use hooks, Redux, MUI interactivity or event handlers need `"use client"`. Keep server components where it's easy, but don't force it.
4. Replace `next/router` with `next/navigation` (`useRouter`, `usePathname`).
5. MUI v7 changed the Grid API (`<Grid item xs={12}>` becomes `<Grid size={12}>`). Update every Grid.
6. Product URLs: add a `slug` to each product in `watches.js` (lowercase, hyphenated name) and create `src/app/product/[slug]/page.js`. Product cards link there. Remove `filterSlice.detail` and the old `/detail` page.
7. Delete `src/pages` (including `api/hello.js`, `_app.js`, `_document.js`) once everything works from `src/app`.
8. Remove the `console.log` calls in reducers.

Done when: every page loads, product links work after a refresh, `npm run build` passes with no errors.

## Phase 2: Cart with quantities, wishlist state
Today the cart button is a toggle (add, then a check icon that removes). Change it to work like a normal shop: "Add to cart" always adds one more, and the cart page shows quantities.

1. `cartSlice`: store `items: [{ id, name, price, quantity }]`, where `id` is the product slug and `price` is a number. Actions:
   - `addItem(id)`: quantity +1, or add the line with quantity 1
   - `decrementItem(id)`: quantity −1; at 0 the line is removed
   - `removeItem(id)`: removes the whole line
   Don't store the total. Compute the subtotal (`price * quantity` summed) and the item count (quantities summed) with selectors.
2. Product card and product page: the cart button is always "Add to cart" (no toggle, no remove). Show a react-hot-toast "Added to cart" on click.
3. Header cart badge: shows the total quantity, not the number of lines.
4. Cart page: each line shows a − / quantity / + stepper, the line price (`price * quantity`), and the existing delete icon. Use the computed subtotal; shipping stays ₹20. "You have N items" uses the total quantity.
5. Favorites page "Move to cart": removes from favorites and adds one to the cart (quantity +1 if it's already there).
6. `favoriteSlice`: store product ids (slugs) only. Every dispatch passes a slug, never an object or a name.

Done when: clicking "Add to cart" three times on one watch shows quantity 3 and the right totals in the cart and the header badge; −, + and delete all update the totals correctly.

## Phase 3: Checkout and order page
1. Checkout button on the cart page: create an order `{ id: "order_<timestamp>", items, value, shipping, currency: "INR", createdAt, tracked: false }`, save it in `localStorage` under `orders`, clear the cart, and `router.push("/order/<id>")`.
2. `src/app/order/[id]/page.js`: reads the order from localStorage and shows a simple confirmation in the existing MUI style (order id, items, total). If the order isn't found, show a "not found" message with a link to the shop.
3. Add `markTracked(orderId)` in `src/lib/order.js`, which sets `tracked: true` on that order in localStorage.

The card form on the cart page is fake. Don't validate it or send it anywhere.

## Phase 4: Tracking layer
Create `src/lib/track.js`:
- `track(eventName, ecommerce)` does:
  1. `window.dataLayer = window.dataLayer || []`
  2. `window.dataLayer.push({ ecommerce: null })` (clears the previous ecommerce object)
  3. `window.dataLayer.push({ event: eventName, event_id, ecommerce })`
- `event_id` is `crypto.randomUUID()`, except for `purchase`, where it's the order id.
- It does nothing on the server (`typeof window === "undefined"`).

Create `src/lib/ga4-items.js` with `toGa4Item(product, quantity = 1)` returning:
```js
{ item_id: slug, item_name: name, item_brand: brand, item_category: categories[0], price: Number(price), quantity }
```

Every event's `ecommerce` object is `{ currency: "INR", value, items: [...] }`, where `value` is the sum of `price * quantity` of the items in that event.

## Phase 5: Events
Exactly these 7 events. Fire them from the click handler or page effect, not from inside reducers.

| Event | Fires when | Items |
|---|---|---|
| `view_item` | Product page mounts | that product |
| `add_to_wishlist` | Heart turned on (product card, product page) | that product |
| `remove_from_wishlist` | Heart turned off, or removed on the favorites page | that product |
| `add_to_cart` | Add to cart (product card, product page, favorites page) or + in the cart | that product, quantity 1 |
| `remove_from_cart` | − in the cart, or the delete icon | that product; quantity 1 for −, the line's full quantity for delete |
| `begin_checkout` | Checkout button clicked, before the order is created | all cart items |
| `purchase` | Order page mounts and the order has `tracked: false` | all order items |

Rules:
- `purchase` also sets `ecommerce.transaction_id` = order id, plus `shipping`. After pushing, call `markTracked(id)`. A refresh of the order page must not fire `purchase` again.
- `view_item` fires once per product page view. React Strict Mode runs effects twice in development; guard with a ref so dev doesn't show doubles, and note in a comment why.
- The favorites page "move to cart" button fires `remove_from_wishlist` and then `add_to_cart`. That's intended.
- Every click on "Add to cart" or + fires its own `add_to_cart` with its own `event_id`. Three clicks are three real adds, not duplicates.
- `remove_from_cart` for the delete icon uses the quantity that was in the cart, so `value` matches what was removed.
- `remove_from_wishlist` is a custom event (GA4 has no standard one). Add a one-line comment saying so.

## Phase 6: GTM, Google tag gateway, env
1. In `layout.js`, render `<GoogleTagManager gtmId={process.env.NEXT_PUBLIC_GTM_ID} gtmScriptUrl={...} />` from `@next/third-parties/google`, only when `NEXT_PUBLIC_GTM_ID` is set. `gtmScriptUrl` is `https://<my-vercel-domain>/metrics/`. Put the domain in an env variable `NEXT_PUBLIC_SITE_URL`.
2. Copy `proxy.ts` from my other project (`gtm-shop`) to the project root as `proxy.js` (convert to JS). It rewrites `/metrics/:path*` to the Google tag gateway and adds geo headers from Vercel. Next 16 uses `proxy`, not `middleware`.
3. Add `.env.example` with `NEXT_PUBLIC_GTM_ID=` and `NEXT_PUBLIC_SITE_URL=`. Never commit `.env.local`.
4. `proxy.js` must be in `src/` because the app uses a `src/` folder.

Done when: on the deployed site, `/metrics/healthy` returns 200, and `gtm.js` loads from `/metrics/`.

## Phase 7 (optional, ask me first): debug panel
A small fixed panel listing the last 10 dataLayer events (name, event_id, value). It shows only when the URL has `?debug=1`. `track()` dispatches a `datalayer-push` window event that the panel listens to.

## Phase 8: README
Sections: what it is, live link, stack, the 7 events table, data flow (site → dataLayer → GTM web container via the tag gateway → sGTM on Stape → GA4), how dedup works (event_id, transaction_id, tracked flag), how to verify (GTM Preview, Network tab, sGTM Preview, GA4 DebugView), and local setup with env vars. Leave placeholders for screenshots.

## Coding rules
- Plain JavaScript, functional components, hooks.
- `"use client"` only where needed.
- Keep files small; one component per file.
- No new state library, no new UI library.
- Prices in `watches.js` are strings; convert with `Number()` at the edges, store numbers in Redux.
- Run `npm run build` before telling me a phase is done.