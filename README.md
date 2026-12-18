# Watch Store: GA4 e-commerce tracking through GTM

A watch shop demo (shop, product page, wishlist, cart, checkout, order page) built to show a complete, production-style analytics setup: a clean `dataLayer`, a GTM web container served from the site's own domain, a server-side GTM container on Stape, and GA4 at the end.

**Live:** https://watch-store-sand.vercel.app

The shop itself is deliberately simple. The point of the project is the tracking layer: seven GA4 e-commerce events, pushed from the right place, with correct values and no duplicates.

## Stack

- Next.js 16 (App Router), React 19, plain JavaScript
- MUI 7 with Emotion, Redux Toolkit, swiper, react-hot-toast
- `@next/third-parties` for the GTM snippet
- Google Tag Manager (web container) and the Google tag gateway, so scripts load from `/metrics/` on the site's own domain
- Server-side GTM on Stape, then GA4

## The 7 events

All events are pushed from a click handler or a page effect, never from a Redux reducer. Every `ecommerce` object is `{ currency: "INR", value, items }`, where `value` is the sum of `price * quantity` of the items in that event.

| Event | Fires when | Items |
|---|---|---|
| `view_item` | A product page is viewed | That product |
| `add_to_wishlist` | Heart turned on (product card, product page) | That product |
| `remove_from_wishlist` | Heart turned off, or removed on the wishlist page. Custom event: GA4 has no standard one | That product |
| `add_to_cart` | Add to cart (card, product page, wishlist "Move to cart") or + in the cart | That product, quantity 1 |
| `remove_from_cart` | − in the cart, or the delete icon | That product. Quantity 1 for −, the line's full quantity for delete |
| `begin_checkout` | Checkout button clicked, before the order is created | All cart items |
| `purchase` | The order page opens for an order that has not been tracked yet | All order items, plus `transaction_id` and `shipping` |

Notes:
- "Move to cart" on the wishlist fires `remove_from_wishlist` and then `add_to_cart`. That is intended.
- Every click on Add to cart or + is a real add and fires its own `add_to_cart` with its own `event_id`.
- `purchase.value` is the items total. Shipping is sent separately in `shipping`.

## How the tracking code is organised

| File | What it does |
|---|---|
| [src/lib/track.js](src/lib/track.js) | `track(eventName, ecommerce)`: clears the previous `ecommerce` object, then pushes `{ event, event_id, ecommerce }`. Does nothing on the server |
| [src/lib/ga4-items.js](src/lib/ga4-items.js) | Turns a product into a GA4 item (`item_id`, `item_name`, `item_brand`, `item_category`, `price`, `quantity`) and builds the `ecommerce` object |
| [src/lib/order.js](src/lib/order.js) | Orders in `localStorage`, and `markTracked(orderId)` |
| [src/proxy.js](src/proxy.js) | Rewrites `/metrics/*` to the Google tag gateway and forwards Vercel geo headers |

## Data flow

```
Site (Next.js)
  -> window.dataLayer
  -> GTM web container, loaded from https://<site>/metrics/ (Google tag gateway)
  -> GA4 event tags in the web container
  -> sGTM on Stape (server container)
  -> GA4
```

1. The site calls `track()`, which pushes the event to `window.dataLayer`.
2. The GTM web container is loaded from the site's own domain at `/metrics/`. `src/proxy.js` rewrites that path to Google's tag gateway, so the scripts look first-party to browsers and blockers.
3. The web container has two kinds of GA4 event tags:
   - `add_to_cart`, `remove_from_cart` and `purchase` each have their own tag and Custom Event trigger (for example `CE - purchase`). These tags use manual parameters read from Data Layer Variables: `currency`, `value`, `items`, `event_id`, and for `purchase` also `transaction_id` and `shipping`.
   - `view_item`, `add_to_wishlist`, `remove_from_wishlist` and `begin_checkout` share one generic tag. Its trigger is a Custom Event with the regex `^(view_item|add_to_wishlist|remove_from_wishlist|begin_checkout)$`, its event name is `{{Event}}`, and "Send Ecommerce data" reads the whole `ecommerce` object from the dataLayer. Adding another event only means extending the regex.
4. The tags send the hits to the server container on Stape (`/g/collect`) instead of straight to Google.
5. In the server container, a GA4 tag forwards all events on to GA4.

## How duplicates are prevented

| Mechanism | What it protects against |
|---|---|
| `event_id` | Every event carries one: a random UUID, or the order id for `purchase`. It lets a server container or another platform match the same event arriving twice, for example from both browser and server. GA4 itself does not use it to drop repeats |
| `transaction_id` | `purchase` sends the order id, and GA4 ignores a second purchase with the same id |
| `tracked` flag | The order is saved with `tracked: false`. The order page pushes `purchase` once, then calls `markTracked(id)`. A refresh finds `tracked: true` and pushes nothing |
| Ref guard on `view_item` | React Strict Mode runs effects twice in development. A ref remembers the last viewed product, so dev does not show doubles, while moving to another product still counts as a new view |

## How to verify

1. **GTM Preview (web container):** open Tag Assistant, connect to the site, and click through the shop. Each event should appear in the left list, with its GA4 tag under "Tags Fired".
2. **Network tab:** filter by `metrics` to see GTM loaded from the site's own domain. `/metrics/healthy` should return 200. Filter by `collect` to see the hits going to the server container.
3. **sGTM Preview (server container):** open the server container's Preview. Each incoming request (`view_item`, `add_to_cart`, ...) should show "GA4 - forward all events" as fired.
4. **GA4 DebugView:** Admin > DebugView. Events arrive in order with their parameters. A purchase appears once, even after refreshing the order page.

## Screenshots

GTM Preview: the `purchase` event and the tag that fired.

![GTM Preview, purchase event](docs/screenshots/gtm-preview-purchase.png)

The GA4 purchase tag: currency, items, event_id, value, transaction_id and shipping.

![GA4 purchase tag details](docs/screenshots/gtm-ga4-purchase-tag.png)

The hit sent to the server container (Stape).

![Hit details, sent to Stape](docs/screenshots/gtm-hit-to-stape.png)

sGTM Preview: events arriving at the server container.

![sGTM Preview](docs/screenshots/sgtm-preview.png)

GA4 DebugView: events received.

![GA4 DebugView](docs/screenshots/ga4-debugview.png)

## The shop

- Filter watches by brand, strap, colour and price
- Product pages at `/product/<slug>`, which work after a refresh and as shared links
- Wishlist (by product slug) and a cart with quantities, saved in `localStorage`
- Checkout creates an order, clears the cart and opens `/order/<id>`. Orders are stored in `localStorage`, so the order page works only in the browser that placed the order
- The card form is not part of the demo

## Local setup

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev
```

| Variable | Meaning |
|---|---|
| `NEXT_PUBLIC_GTM_ID` | GTM web container id, for example `GTM-XXXXXXX`. If empty, GTM is not loaded and the site still works |
| `NEXT_PUBLIC_SITE_URL` | The site's public URL, for example `https://your-site.vercel.app`. GTM is loaded from `<this>/metrics/`. A trailing slash is fine |

Other commands: `npm run build`, `npm run start`, `npm run lint`.

Notes:
- The tag gateway rewrite (`src/proxy.js`) only works on the deployed site. It builds the gateway address from `NEXT_PUBLIC_GTM_ID`, so use the real container id and set both variables in the Vercel project settings.
- `proxy.js` must be in `src/` because the app uses a `src/` folder.
- Never commit `.env.local`.
