# Baith Al Hana web (Next.js App Router + TypeScript)

    npm install
    npm run dev        # http://localhost:3000
    npm run build && npm start

Needs internet on first run (Google Fonts: Inter + IBM Plex Sans Arabic).

Pages
- /                        Home
- /about                   About (founders + other firms)
- /contact                 Contact (chat hero, copy-able channels, topic-adaptive form, hours with today highlighted, FAQ). ?topic=wholesale preselects a topic
- /careers                 Careers (open roles accordion with filters, deep links #r-1, apply sheet with CV upload)
- /branches                Branches (search, city + service filters, map placeholder with pins, contact buttons)
- /shop                    Product listing (URL-driven filters: ?cat=&q=&min=&max=&stock=1&offer=1&brand=&color=&sort=&view=&page=)
- /shop/product/[slug]     Product details
- /shop/cart               Cart (free-delivery truck bar, tier nudges, promo code)
- /shop/checkout           Checkout (4 animated steps, configurable delivery + payment)
- /shop/order-confirmation Confirmation (order or quote variant)
- Mini cart drawer         header cart icon, opens automatically after Add to cart
- /shop/products, /shop/categories  redirect to /shop

Shop notes
- src/lib/catalog.ts is SAMPLE DATA (2,048 generated products). It does filtering, sorting and pagination (24/page) on the
  server, like the real API should. Replace getProducts/getProduct/getRelated with REST calls later.
- "Design preview" eye button (bottom corner) switches guest / retail / wholesale pending / wholesale approved to review the
  pricing experiences. REMOVE before launch: the real server must decide what each user may see.
- Product images are generated placeholder art until real photos exist.
- Cart/checkout: the browser sends ids + quantities only. POST /api/cart (src/lib/pricing.ts) calculates every price, tier,
  discount, delivery fee and VAT on the server. POST /api/orders validates, re-prices and returns an order number but does NOT
  store anything yet (no database). Promo code for testing: SAMPLE10.
- src/lib/store-config.ts holds SAMPLE delivery fees, free-delivery threshold, VAT handling, cities and payment methods.
  The client has not confirmed any of these: edit or move them into the admin Settings module.
- Account and wholesale pages are not built yet (links lead to 404).

Branches notes
- src/lib/branches.ts is SAMPLE DATA (6 placeholder branches). Add real tel / whatsapp / maps link / address per branch there.
  Text is in src/lib/branches-i18n.ts ([Square brackets] = client must replace). The map is a placeholder: pin positions are layout only,
  swap the .mapbox block for a real map (Google Maps / Mapbox) using real coordinates.

Add-to-cart animation
- src/lib/fly.ts: button flashes a green check, a copy of the product picture lifts off, arcs to the header cart (sparkle trail),
  then the cart wobbles with a ring + spark burst. The item is added and the mini cart opens on landing. Respects prefers-reduced-motion.
  CSS: .fx / .fly2 / .atc-ok in src/app/shop/shop.css.

Careers notes
- src/lib/careers.ts is SAMPLE DATA (6 placeholder roles, 4 sample teams). Titles/text: src/lib/careers-i18n.ts ([Square brackets] = client replaces).
- POST /api/applications (src/lib/validate-application.ts is shared by browser + server) validates the form + CV (PDF/DOC/DOCX, 5 MB) and returns a
  reference number. It does NOT store the application or the file yet: connect a database + file storage (and e-mail to HR) before launch.
- /careers#r-3 opens role 3 directly (share link button on each role).

Bug fix: the mini cart drawer styles now load on every page (src/components/cart/cart-drawer.css, imported by CartDrawer). Before, they only
loaded on /shop pages, so the sidebar looked broken on home, about, branches and careers.

Contact notes
- Real phone / WhatsApp / email / address / maps link go in src/lib/contact.ts (empty = [placeholder] shown, links stay '#'). Text: src/lib/contact-i18n.ts.
- POST /api/contact (src/lib/validate-contact.ts shared by browser + server) validates, ignores bots via a hidden honeypot field and returns a
  reference number. It does NOT store or e-mail the message yet: connect a database and/or the client's inbox and add rate limiting before launch.
- Other pages can deep link, e.g. /contact?topic=wholesale (header 'Wholesale', product quote buttons).
#
