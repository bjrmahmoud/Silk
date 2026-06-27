/**
 * SILK ATELIER — Shared App Module
 * Handles: Cart, Drawer, Toast, Bespoke Modal, Nav scroll, Micro-animations
 */

// ── Cart State ───────────────────────────────────────────────────────────────
const CART_KEY = 'silk_cart_v1';

function getCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
  catch { return []; }
}
function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}
function addToCart(item) {
  const cart = getCart();
  const existing = cart.find(i => i.id === item.id && i.size === item.size && i.color === item.color);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...item, qty: 1 });
  }
  saveCart(cart);
  updateCartBadge();
  renderCartItems();
  showToast(`${item.name} added to bag`);
  openCart();
}
function removeFromCart(id, size, color) {
  let cart = getCart().filter(i => !(i.id === id && i.size === size && i.color === color));
  saveCart(cart);
  updateCartBadge();
  renderCartItems();
}
function updateQty(id, size, color, delta) {
  const cart = getCart();
  const item = cart.find(i => i.id === id && i.size === size && i.color === color);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart(cart);
  updateCartBadge();
  renderCartItems();
}

// ── Cart Badge ───────────────────────────────────────────────────────────────
function updateCartBadge() {
  const cart = getCart();
  const total = cart.reduce((s, i) => s + i.qty, 0);
  document.querySelectorAll('.cart-badge').forEach(b => {
    b.textContent = total;
    b.classList.toggle('visible', total > 0);
  });
}

// ── Cart Drawer ──────────────────────────────────────────────────────────────
function openCart() {
  document.getElementById('cart-overlay')?.classList.add('open');
  document.getElementById('cart-drawer')?.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeCart() {
  document.getElementById('cart-overlay')?.classList.remove('open');
  document.getElementById('cart-drawer')?.classList.remove('open');
  document.body.style.overflow = '';
}

function renderCartItems() {
  const container = document.getElementById('cart-items-list');
  const footer = document.getElementById('cart-footer');
  if (!container) return;
  const cart = getCart();
  if (cart.length === 0) {
    container.innerHTML = `<div class="cart-empty"><p>YOUR BAG IS EMPTY</p><a href="shop.html" class="btn-outline" style="margin-top:16px">SHOP THE COLLECTION</a></div>`;
    if (footer) footer.style.display = 'none';
    return;
  }
  if (footer) footer.style.display = 'block';
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img class="cart-item-img" src="${item.image}" alt="${item.name}" onerror="this.src='assets/scarf-abstract.svg'">
      <div class="cart-item-details">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-size">${item.color ? item.color + ' · ' : ''}${item.size}</div>
        <div class="cart-item-controls">
          <div class="cart-qty">
            <button onclick="updateQty('${item.id}','${item.size}','${item.color}',-1)">−</button>
            <span>${item.qty}</span>
            <button onclick="updateQty('${item.id}','${item.size}','${item.color}',1)">+</button>
          </div>
          <div class="cart-item-price">€${(item.price * item.qty).toFixed(0)}</div>
        </div>
        <span class="cart-remove" onclick="removeFromCart('${item.id}','${item.size}','${item.color}')">Remove</span>
      </div>
    </div>
  `).join('');
  document.getElementById('cart-subtotal-amount').textContent = `€${total.toFixed(0)}`;
}

// ── Cart Drawer HTML Injection ───────────────────────────────────────────────
function injectCartDrawer() {
  if (document.getElementById('cart-drawer')) return;
  const html = `
    <div id="cart-overlay" class="cart-overlay"></div>
    <aside id="cart-drawer" class="cart-drawer" role="dialog" aria-label="Shopping bag">
      <div class="cart-drawer-header">
        <span class="cart-drawer-title">Your Bag</span>
        <button class="cart-close-btn" id="cart-close-btn" aria-label="Close bag">
          <svg viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12"/></svg>
        </button>
      </div>
      <div class="cart-items" id="cart-items-list"></div>
      <div class="cart-footer" id="cart-footer" style="display:none">
        <div class="cart-subtotal">
          <span>Subtotal</span>
          <span id="cart-subtotal-amount">€0</span>
        </div>
        <button class="cart-checkout">Proceed to Checkout</button>
      </div>
    </aside>
    <div id="toast" class="toast"></div>
  `;
  document.body.insertAdjacentHTML('beforeend', html);
  document.getElementById('cart-close-btn').addEventListener('click', closeCart);
  document.getElementById('cart-overlay').addEventListener('click', closeCart);
}

// ── Toast ─────────────────────────────────────────────────────────────────────
let toastTimer;
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 3000);
}

// ── Nav Icon Wiring ───────────────────────────────────────────────────────────
function wireCartButtons() {
  document.querySelectorAll('[data-cart-open]').forEach(btn => {
    btn.addEventListener('click', () => {
      renderCartItems();
      openCart();
    });
  });
}

// ── Nav scroll effect ─────────────────────────────────────────────────────────
function initNavScroll() {
  const nav = document.querySelector('.site-nav');
  if (!nav) return;
  const heroSection = document.querySelector('.hero');
  if (!heroSection) return;
  const observer = new IntersectionObserver(entries => {
    const [entry] = entries;
    if (entry.isIntersecting) {
      nav.classList.add('dark');
    } else {
      nav.classList.remove('dark');
    }
  }, { threshold: 0.1 });
  observer.observe(heroSection);
}

// ── Intersection Observer for Fade-in ────────────────────────────────────────
function initFadeIn() {
  const style = document.createElement('style');
  style.textContent = `
    .fade-in { opacity: 0; transform: translateY(24px); transition: opacity 0.7s ease, transform 0.7s ease; }
    .fade-in.visible { opacity: 1; transform: translateY(0); }
  `;
  document.head.appendChild(style);
  const targets = document.querySelectorAll('.fade-in');
  if (!targets.length) return;
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
  }, { threshold: 0.15 });
  targets.forEach(t => io.observe(t));
}

// ── Zellij SVG Generator ──────────────────────────────────────────────────────
function renderZellijSeparators() {
  const pattern = `<svg width="40" height="24" viewBox="0 0 40 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 2 L38 12 L20 22 L2 12 Z" stroke="black" stroke-width="0.5"/>
    <path d="M20 8 L32 12 L20 16 L8 12 Z" stroke="black" stroke-width="0.5"/>
    <circle cx="20" cy="12" r="2" stroke="black" stroke-width="0.5"/>
  </svg>`;
  document.querySelectorAll('.zellij-separator').forEach(sep => {
    let svgs = '';
    const count = Math.ceil(window.innerWidth / 40) + 2;
    for (let i = 0; i < count; i++) svgs += pattern;
    sep.innerHTML = svgs;
  });
}

// ── Init ──────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  injectCartDrawer();
  updateCartBadge();
  renderCartItems();
  wireCartButtons();
  initNavScroll();
  initFadeIn();
  renderZellijSeparators();
  window.addToCart = addToCart;
  window.removeFromCart = removeFromCart;
  window.updateQty = updateQty;
  window.openCart = openCart;
  window.closeCart = closeCart;
  window.showToast = showToast;
});

// ── Shared Product Data ──────────────────────────────────────────────────────
const PRODUCTS = [
  { id: 'atlas-bloom', name: 'The Atlas Bloom', price: 200, material: 'twill', palette: 'vibrant', size: 'carre-90',
    image: 'assets/studio_product.png', tag: 'Bestseller',
    description: 'A masterpiece of cross-continental heritage, The Atlas Bloom fuses the structured precision of Milanese tailoring with the intricate, soulful geometry of Moroccan Zellij. Hand-woven from 12-micron Mulberry silk in Varese, each scarf carries within its pattern the memory of two cultures.' },
  { id: 'medina-dusk', name: 'Medina Dusk', price: 200, material: 'charmeuse', palette: 'earthy', size: 'carre-90',
    image: 'assets/scarf_fl5.png',
    description: 'Inspired by the warm, terracotta hues of the old Medina as the sun dips below the horizon. The Medina Dusk scarf brings a sense of grounded elegance to your evening attire, featuring traditional motifs softened by the delicate drape of silk charmeuse.' },
  { id: 'atlas-noir', name: 'Atlas Noir', price: 200, material: 'twill', palette: 'monochrome', size: 'scarf-140',
    image: 'assets/scarf_fl6.png', tag: 'New',
    description: 'A striking study in contrast, Atlas Noir translates the stark shadows of the mountain peaks into a sleek monochrome design. This generously sized silk twill scarf is an essential statement piece for the modern minimalist who values deep cultural roots.' },
  { id: 'zellij-ivory', name: 'Zellij Ivory', price: 200, material: 'charmeuse', palette: 'monochrome', size: 'carre-90',
    image: 'assets/scarf_fl4.png',
    description: 'Zellij Ivory captures the serene beauty of sun-bleached Moroccan courtyards. Subtle, tone-on-tone geometric borders frame this pristine ivory scarf, offering an understated luxury that whispers rather than shouts. Perfect for warm summer afternoons.' },
  { id: 'sahara-rose', name: 'Sahara Rose', price: 200, material: 'chiffon', palette: 'vibrant', size: 'scarf-140',
    image: 'assets/scarf_fl3.png', tag: 'New',
    description: 'Light as the desert wind, the Sahara Rose chiffon scarf wraps you in vibrant, blossoming hues. The delicate floral patterns evoke the hidden oasis gardens of the Maghreb, making it a romantic and airy addition to any spring or summer wardrobe.' },
  { id: 'kasbah-umber', name: 'Kasbah Umber', price: 200, material: 'crepe', palette: 'earthy', size: 'carre-70',
    image: 'assets/scarf_fl1.png',
    description: 'Rich, warming, and deeply textured, Kasbah Umber is an homage to the ancient clay fortresses of the south. The crepe silk gives this scarf a distinct matte finish and a beautiful drape, ideal for adding a touch of rustic sophistication.' },
  { id: 'fes-lavender', name: 'Fes Lavender', price: 200, material: 'chiffon', palette: 'vibrant', size: 'carre-70',
    image: 'assets/scarf_fl2.png', tag: 'New',
    description: 'Drawing from the aromatic courtyards and vibrant dye pits of Fes, this lavender chiffon scarf is a breath of fresh air. Its sheer, ethereal quality and soft color palette make it a versatile accessory that instantly elevates a simple outfit.' },
  { id: 'casablanca-white', name: 'Casablanca White', price: 200, material: 'charmeuse', palette: 'monochrome', size: 'carre-90',
    image: 'https://images.unsplash.com/photo-1601244005535-a48d21d951ac?auto=format&fit=crop&w=800&q=80',
    description: 'Timeless and pristine, Casablanca White represents the fusion of Art Deco architecture and coastal light. This piece features bold tribal-inspired prints rendered in an elegant monochromatic scale, bringing an effortless edge to classic white silk.' },
  { id: 'tangier-clay', name: 'Tangier Clay', price: 200, material: 'twill', palette: 'earthy', size: 'scarf-140',
    image: 'assets/scarf_sunglasses_yellow.png',
    description: 'A vibrant tribute to the bohemian spirit of Tangier. This piece bursts with a sunny yellow and white textile pattern that perfectly complements your favorite summer shades. It is a bold, energetic statement crafted in luxurious silk twill.' },
  { id: 'riad-cobalt', name: 'Riad Cobalt', price: 200, material: 'crepe', palette: 'vibrant', size: 'carre-90',
    image: 'assets/scarf_sunglasses_yellow.png', tag: 'Limited',
    description: 'An exclusive limited-edition design reflecting the bright, eclectic energy of a hidden Riad. The radiant yellow patterns offer a contemporary twist on traditional Maghrebian artistry, inviting you to wear a piece of the sun itself.' },
  { id: 'marrakech-dusk', name: 'Marrakech Dusk', price: 200, material: 'twill', palette: 'earthy', size: 'carre-90',
    image: 'assets/scarf_blue_green.png',
    description: 'Evoking the cooling shadows and lush gardens of Marrakech at twilight, this scarf features a captivating interplay of blue and green textiles on a white backdrop. A harmonious blend of nature-inspired colors woven into premium silk.' },
  { id: 'atlas-sand', name: 'Atlas Sand', price: 200, material: 'charmeuse', palette: 'earthy', size: 'carre-70',
    image: 'https://images.unsplash.com/photo-1584917865442-de89be371078?auto=format&fit=crop&w=800&q=80',
    description: 'Inspired by the sweeping dunes and golden light of the desert. Atlas Sand is a versatile, neutral piece with subtle textures that catch the light beautifully, offering a refined finishing touch for the discerning traveler.' },
];
