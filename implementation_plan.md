# Implementation Plan - Dynamic SILK Atelier Web App

The goal of this plan is to transform the static HTML pages of the SILK Atelier project into a fully connected, interactive, and dynamic multi-page website with a shared shopping cart, working product filters, size selectors, and micro-animations, while preserving the premium "Luxe Heritage" design.

## User Review Required

> [!IMPORTANT]
> - We will structure the pages at the root level of the workspace for seamless hosting and direct access (e.g., `index.html`, `shop.html`, `collections.html`, `marrakech-dusk.html`).
> - We will use pure HTML5 and Vanilla Javascript to make the site dynamic without requiring complex bundlers or frameworks, ensuring it remains simple for you to preview and deploy.
> - A shared shopping cart will be implemented using `localStorage`, meaning items added on the product page will persist and show in the cart drawer on all other pages.

## Proposed Changes

We will copy the HTML files to the root, create a shared JavaScript module (`app.js`), and modify the pages to integrate the routing, cart drawer, and interactive filters.

---

### Root Pages

#### [NEW] [index.html](file:///c:/Users/Mahmoud/Desktop/stitch_silk_luxury_brand_identity/index.html)
- Copied from [silk_home/code.html](file:///c:/Users/Mahmoud/Desktop/stitch_silk_luxury_brand_identity/silk_home/code.html).
- Update links in the desktop header, mobile bottom navigation, and footer to point to `index.html`, `shop.html`, and `collections.html`.
- Add click actions to product cards (e.g., clicking on Medina Lattice/Mosaic Dusk redirects to `marrakech-dusk.html` or opens a quick view).
- Link the "Explore the Atelier" hero button to `shop.html`.
- Load `app.js` at the bottom of the page to activate the global shopping cart.

#### [NEW] [shop.html](file:///c:/Users/Mahmoud/Desktop/stitch_silk_luxury_brand_identity/shop.html)
- Copied from [silk_shop_all/code.html](file:///c:/Users/Mahmoud/Desktop/stitch_silk_luxury_brand_identity/silk_shop_all/code.html).
- Update all header, drawer, and footer navigation links.
- Add structured `data-*` attributes to product cards for filtering (e.g., `data-material`, `data-palette`, `data-size`, `data-price`).
- Implement the filtering and sorting logic in Javascript:
  - Material (Charmeuse, Twill, Chiffon, Crepe de Chine)
  - Palette (Monochrome, Earthy, Vibrant)
  - Size (Carré 90, Scarf 140, Carré 70)
  - Sorting (Newest, Price Low to High, Price High to Low)
- Link product cards to their detail pages (Marrakech Dusk to `marrakech-dusk.html`, others can display a quick-view details modal).
- Load `app.js` to enable the cart.

#### [NEW] [collections.html](file:///c:/Users/Mahmoud/Desktop/stitch_silk_luxury_brand_identity/collections.html)
- Copied from [silk_collections/code.html](file:///c:/Users/Mahmoud/Desktop/stitch_silk_luxury_brand_identity/silk_collections/code.html).
- Update header, drawer, bottom navigation, and footer links.
- Link the product cards at the bottom to `marrakech-dusk.html` (e.g., Medina Ochre, Atlas Azure).
- Load `app.js`.

#### [NEW] [marrakech-dusk.html](file:///c:/Users/Mahmoud/Desktop/stitch_silk_luxury_brand_identity/marrakech-dusk.html)
- Copied from [silk_marrakech_dusk_scarf/code.html](file:///c:/Users/Mahmoud/Desktop/stitch_silk_luxury_brand_identity/silk_marrakech_dusk_scarf/code.html).
- Update navigation links.
- Implement size selection behavior (updating selected state styling).
- Wire up the "ADD TO BAG" button to trigger a cart add event.
- Wire up the "BESPOKE INQUIRY" button to open a beautiful modal.
- Load `app.js`.

---

### Shared Resources

#### [NEW] [app.js](file:///c:/Users/Mahmoud/Desktop/stitch_silk_luxury_brand_identity/app.js)
This file will run on all pages and will handle:
- **Shopping Cart State**: An array of items in the cart saved to `localStorage`.
- **Dynamic Cart Drawer**: Injecting a slide-out cart drawer on all pages dynamically. It will render the items, support quantity updates, item removal, and show checkout totals.
- **Cart Button Listeners**: Listening for clicks on all `shopping_bag` buttons to toggle the cart drawer open/closed.
- **Badge Updates**: Updating the quantity indicator badge on the cart button.
- **Toast Notifications**: Showing premium, minimalist popups when an item is added to the cart.
- **Bespoke Inquiry Modal**: Injecting and handling the Bespoke Inquiry popup form.

---

## Verification Plan

### Automated/Interactive Testing
- We will open `index.html` in the browser.
- Verify navigation from Home -> Shop All -> Collections -> Marrakech Dusk Scarf.
- Verify size selection, adding Marrakech Dusk Scarf to bag, and verifying it opens the cart drawer and displays the correct total.
- Navigate to another page (e.g., Shop All), click the shopping bag icon, and verify the item remains in the cart drawer.
- Test filtering and sorting on the Shop All page to ensure grid cards adjust dynamically.

### Manual Verification
- Verify responsiveness and micro-interactions on mobile and desktop layout views.
