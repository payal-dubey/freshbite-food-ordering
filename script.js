/* =====================================================
   FreshBite - script.js
   Frontend-only: all data lives in JS arrays/objects.
   localStorage is used to persist cart, user, orders etc.
   ===================================================== */

/* ---------- 1. DATA ---------- */
const categories = [
  { name: 'Pizza', emoji: '🍕' }, { name: 'Burgers', emoji: '🍔' }, { name: 'Biryani', emoji: '🍛' },
  { name: 'Pasta', emoji: '🍝' }, { name: 'Salads', emoji: '🥗' }, { name: 'Desserts', emoji: '🍰' },
  { name: 'Drinks', emoji: '🥤' }, { name: 'Wraps', emoji: '🌯' }
];

// price: 1 = budget, 2 = mid, 3 = premium
const restaurants = [
  { id: 1, name: 'Napoli Corner', cuisine: 'Italian', rating: 4.7, price: 2, time: '25-30 min', emoji: '🍕', bg: '#ffe0cc' },
  { id: 2, name: 'Burger Barn', cuisine: 'American', rating: 4.4, price: 1, time: '20-25 min', emoji: '🍔', bg: '#ffeec2' },
  { id: 3, name: 'Biryani House', cuisine: 'Indian', rating: 4.8, price: 2, time: '30-35 min', emoji: '🍛', bg: '#ffd9c4' },
  { id: 4, name: 'Green Bowl', cuisine: 'Healthy', rating: 4.5, price: 2, time: '15-20 min', emoji: '🥗', bg: '#dff5e7' },
  { id: 5, name: 'Sweet Tooth', cuisine: 'Desserts', rating: 4.6, price: 1, time: '15-20 min', emoji: '🍰', bg: '#ffdce8' },
  { id: 6, name: 'Wrap Republic', cuisine: 'Street Food', rating: 4.1, price: 1, time: '20-25 min', emoji: '🌯', bg: '#fff0c9' },
  { id: 7, name: 'Pasta Palazzo', cuisine: 'Italian', rating: 4.3, price: 3, time: '30-40 min', emoji: '🍝', bg: '#ffe6da' },
  { id: 8, name: 'Dragon Wok', cuisine: 'Chinese', rating: 3.9, price: 2, time: '25-35 min', emoji: '🍜', bg: '#f3dcc9' }
];

// diet: 'veg' | 'nonveg' | 'vegan'; gf = gluten-free; pop = popularity score
const foodItems = [
  { id: 1, rid: 1, name: 'Margherita Pizza', price: 249, category: 'Pizza', diet: 'veg', gf: false, rating: 4.7, pop: 95, emoji: '🍕', bg: '#ffe0cc', desc: 'Classic wood-fired pizza with fresh mozzarella and basil.', ing: 'Dough, tomato sauce, mozzarella, basil, olive oil', n: [780, 32, 96, 28] },
  { id: 2, rid: 1, name: 'Pepperoni Feast', price: 329, category: 'Pizza', diet: 'nonveg', gf: false, rating: 4.6, pop: 90, emoji: '🍕', bg: '#ffd5c2', desc: 'Loaded with spicy pepperoni and double cheese.', ing: 'Dough, pepperoni, mozzarella, tomato sauce, oregano', n: [920, 40, 98, 38] },
  { id: 3, rid: 1, name: 'Farmhouse Veggie Pizza', price: 299, category: 'Pizza', diet: 'veg', gf: false, rating: 4.4, pop: 70, emoji: '🍕', bg: '#ffe9c9', desc: 'Capsicum, onion, mushroom, olives and sweet corn.', ing: 'Dough, capsicum, onion, mushroom, olives, corn, cheese', n: [810, 30, 100, 29] },
  { id: 4, rid: 2, name: 'Classic Chicken Burger', price: 179, category: 'Burgers', diet: 'nonveg', gf: false, rating: 4.4, pop: 88, emoji: '🍔', bg: '#ffeec2', desc: 'Crispy chicken patty, lettuce and house mayo in a toasted bun.', ing: 'Bun, chicken patty, lettuce, tomato, mayo', n: [560, 28, 52, 26] },
  { id: 5, rid: 2, name: 'Veggie Crunch Burger', price: 149, category: 'Burgers', diet: 'veg', gf: false, rating: 4.2, pop: 72, emoji: '🍔', bg: '#fff3d1', desc: 'Aloo-peas patty with tangy mint chutney.', ing: 'Bun, potato patty, peas, onion, chutney', n: [480, 12, 62, 18] },
  { id: 6, rid: 2, name: 'Peri-Peri Fries', price: 99, category: 'Burgers', diet: 'vegan', gf: true, rating: 4.3, pop: 80, emoji: '🍟', bg: '#fff0b8', desc: 'Golden fries tossed in fiery peri-peri seasoning.', ing: 'Potato, peri-peri spice, salt, oil', n: [340, 4, 44, 16] },
  { id: 7, rid: 3, name: 'Hyderabadi Chicken Biryani', price: 289, category: 'Biryani', diet: 'nonveg', gf: true, rating: 4.9, pop: 99, emoji: '🍛', bg: '#ffd9c4', desc: 'Slow-cooked dum biryani with aromatic basmati and tender chicken.', ing: 'Basmati rice, chicken, yogurt, saffron, spices, fried onion', n: [720, 38, 82, 24] },
  { id: 8, rid: 3, name: 'Paneer Dum Biryani', price: 249, category: 'Biryani', diet: 'veg', gf: true, rating: 4.6, pop: 85, emoji: '🍛', bg: '#ffe3cf', desc: 'Fragrant rice layered with spiced paneer cubes.', ing: 'Basmati rice, paneer, yogurt, mint, spices', n: [680, 24, 84, 26] },
  { id: 9, rid: 3, name: 'Butter Chicken Wrap Combo', price: 219, category: 'Wraps', diet: 'nonveg', gf: false, rating: 4.5, pop: 75, emoji: '🌯', bg: '#ffe0b8', desc: 'Creamy butter chicken rolled in a soft paratha.', ing: 'Paratha, chicken, tomato gravy, butter, cream', n: [640, 30, 60, 28] },
  { id: 10, rid: 4, name: 'Greek Salad Bowl', price: 189, category: 'Salads', diet: 'veg', gf: true, rating: 4.5, pop: 68, emoji: '🥗', bg: '#dff5e7', desc: 'Cucumber, tomato, olives and feta with oregano dressing.', ing: 'Cucumber, tomato, olives, feta, olive oil', n: [260, 9, 14, 19] },
  { id: 11, rid: 4, name: 'Quinoa Power Bowl', price: 229, category: 'Salads', diet: 'vegan', gf: true, rating: 4.4, pop: 60, emoji: '🥙', bg: '#e5f6d6', desc: 'Quinoa, roasted veggies, chickpeas and tahini.', ing: 'Quinoa, chickpeas, broccoli, carrot, tahini', n: [390, 15, 52, 14] },
  { id: 12, rid: 4, name: 'Grilled Chicken Caesar', price: 249, category: 'Salads', diet: 'nonveg', gf: false, rating: 4.3, pop: 64, emoji: '🥗', bg: '#e8f4d8', desc: 'Grilled chicken, romaine, parmesan and croutons.', ing: 'Chicken, romaine, parmesan, croutons, Caesar dressing', n: [430, 34, 20, 24] },
  { id: 13, rid: 5, name: 'Chocolate Lava Cake', price: 129, category: 'Desserts', diet: 'veg', gf: false, rating: 4.8, pop: 92, emoji: '🍰', bg: '#ffdce8', desc: 'Warm chocolate cake with a molten centre.', ing: 'Dark chocolate, butter, eggs, flour, sugar', n: [450, 6, 52, 24] },
  { id: 14, rid: 5, name: 'Mango Sorbet Cup', price: 99, category: 'Desserts', diet: 'vegan', gf: true, rating: 4.5, pop: 66, emoji: '🍨', bg: '#ffecc2', desc: 'Dairy-free sorbet made from ripe Alphonso mangoes.', ing: 'Mango, sugar, lime juice', n: [180, 1, 44, 0] },
  { id: 15, rid: 5, name: 'Belgian Waffle', price: 159, category: 'Desserts', diet: 'veg', gf: false, rating: 4.4, pop: 71, emoji: '🧇', bg: '#ffe6c9', desc: 'Crisp waffle with maple syrup and strawberries.', ing: 'Waffle batter, maple syrup, strawberries, butter', n: [420, 8, 60, 16] },
  { id: 16, rid: 6, name: 'Paneer Tikka Wrap', price: 139, category: 'Wraps', diet: 'veg', gf: false, rating: 4.3, pop: 78, emoji: '🌯', bg: '#fff0c9', desc: 'Smoky paneer tikka with onions and mint mayo.', ing: 'Tortilla, paneer, onion, capsicum, mint mayo', n: [450, 18, 48, 20] },
  { id: 17, rid: 6, name: 'Chicken Shawarma Roll', price: 159, category: 'Wraps', diet: 'nonveg', gf: false, rating: 4.2, pop: 82, emoji: '🌯', bg: '#ffe4b3', desc: 'Juicy shawarma chicken with garlic sauce and pickles.', ing: 'Pita, chicken, garlic sauce, pickles, cabbage', n: [520, 30, 46, 22] },
  { id: 18, rid: 6, name: 'Fresh Lime Soda', price: 59, category: 'Drinks', diet: 'vegan', gf: true, rating: 4.1, pop: 58, emoji: '🥤', bg: '#e5f6d6', desc: 'Sweet-salty lime soda over ice.', ing: 'Lime, soda, sugar, salt, mint', n: [90, 0, 22, 0] },
  { id: 19, rid: 7, name: 'Creamy Alfredo Pasta', price: 269, category: 'Pasta', diet: 'veg', gf: false, rating: 4.4, pop: 74, emoji: '🍝', bg: '#ffeedb', desc: 'Penne in a rich parmesan cream sauce.', ing: 'Penne, cream, parmesan, garlic, butter', n: [680, 20, 78, 30] },
  { id: 20, rid: 7, name: 'Spicy Arrabbiata', price: 249, category: 'Pasta', diet: 'vegan', gf: false, rating: 4.3, pop: 65, emoji: '🍝', bg: '#ffd9cc', desc: 'Penne in fiery tomato and garlic sauce.', ing: 'Penne, tomato, garlic, chilli, olive oil', n: [520, 14, 82, 14] },
  { id: 21, rid: 7, name: 'Chicken Lasagna', price: 329, category: 'Pasta', diet: 'nonveg', gf: false, rating: 4.5, pop: 69, emoji: '🍝', bg: '#ffe1c9', desc: 'Layers of pasta, minced chicken, béchamel and cheese.', ing: 'Lasagna sheets, chicken mince, béchamel, cheese', n: [760, 38, 70, 36] },
  { id: 22, rid: 8, name: 'Veg Hakka Noodles', price: 169, category: 'Pasta', diet: 'vegan', gf: false, rating: 4.0, pop: 76, emoji: '🍜', bg: '#f3dcc9', desc: 'Wok-tossed noodles with crunchy vegetables.', ing: 'Noodles, cabbage, carrot, capsicum, soy sauce', n: [450, 11, 76, 10] },
  { id: 23, rid: 8, name: 'Chilli Chicken', price: 219, category: 'Wraps', diet: 'nonveg', gf: false, rating: 4.2, pop: 84, emoji: '🍗', bg: '#ffd5c2', desc: 'Crispy chicken tossed in spicy Indo-Chinese sauce.', ing: 'Chicken, capsicum, onion, soy, chilli sauce', n: [560, 36, 32, 28] },
  { id: 24, rid: 8, name: 'Iced Lemon Tea', price: 79, category: 'Drinks', diet: 'vegan', gf: true, rating: 4.0, pop: 55, emoji: '🧋', bg: '#fff0b8', desc: 'Chilled black tea with lemon and mint.', ing: 'Tea, lemon, sugar, mint, ice', n: [110, 0, 27, 0] }
];

const coupons = {
  FRESH20: { type: 'percent', value: 20, max: 150, min: 199, text: '20% off (up to ₹150) on orders above ₹199' },
  WELCOME50: { type: 'flat', value: 50, min: 299, text: '₹50 off on orders above ₹299' },
  FREEDEL: { type: 'delivery', value: 0, min: 0, text: 'Free delivery on any order' }
};

const DELIVERY_FEE = 40, FREE_DELIVERY_ABOVE = 499, TAX_RATE = 0.05;

/* ---------- 2. STATE (persisted in localStorage) ---------- */
const store = {
  get(key, fallback) { try { return JSON.parse(localStorage.getItem('fb_' + key)) ?? fallback; } catch { return fallback; } },
  set(key, val) { localStorage.setItem('fb_' + key, JSON.stringify(val)); }
};

let cart = store.get('cart', []);                 // [{id, qty}]
let wishlist = store.get('wishlist', []);         // [foodId]
let users = store.get('users', [{ name: 'Demo User', email: 'demo@freshbite.com', phone: '9876543210', pass: 'demo123', addresses: ['12, Food Street, T. Nagar, Chennai 600017'] }]);
let currentUser = store.get('currentUser', null); // email string
let orders = store.get('orders', []);             // [{id, email, items, total, ..., created}]
let reviews = store.get('reviews', {});           // {foodId: [{name, stars, text}]}
let appliedCoupon = store.get('coupon', null);

// current filter state for menu / restaurants
const menuFilter = { search: '', diet: 'all', cat: 'All', sort: 'pop', rid: null };
let accTab = 'profile';
let trackId = null;

/* ---------- 3. HELPERS ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const money = n => '₹' + Math.round(n).toLocaleString('en-IN');
const getFood = id => foodItems.find(f => f.id === id);
const getRest = id => restaurants.find(r => r.id === id);
const getUser = () => users.find(u => u.email === currentUser);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const stars = r => '★'.repeat(Math.round(r)) + '☆'.repeat(5 - Math.round(r));
const priceSigns = n => '₹'.repeat(n);

function toast(msg) {
  const t = $('#toast');
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove('show'), 2400);
}

function dietTags(f) {
  const labels = { veg: '🟢 Veg', nonveg: '🔴 Non-Veg', vegan: '🌱 Vegan' };
  return `<div class="tags"><span class="tag ${f.diet}">${labels[f.diet]}</span>${f.gf ? '<span class="tag gf">🌾 Gluten-Free</span>' : ''}</div>`;
}

function save() {
  store.set('cart', cart); store.set('wishlist', wishlist); store.set('users', users);
  store.set('currentUser', currentUser); store.set('orders', orders); store.set('reviews', reviews);
  store.set('coupon', appliedCoupon);
}

/* ---------- 4. CART LOGIC ---------- */
function addToCart(id, qty = 1) {
  const line = cart.find(c => c.id === id);
  if (line) line.qty += qty; else cart.push({ id, qty });
  save(); updateCartBadge();
  toast(`🛒 ${getFood(id).name} added to cart`);
}
function changeQty(id, delta) {
  const line = cart.find(c => c.id === id);
  if (!line) return;
  line.qty += delta;
  if (line.qty <= 0) cart = cart.filter(c => c.id !== id);
  save(); updateCartBadge(); renderCart(); renderCheckout();
}
function removeFromCart(id) { cart = cart.filter(c => c.id !== id); save(); updateCartBadge(); renderCart(); renderCheckout(); }
function updateCartBadge() { $('#cartCount').textContent = cart.reduce((s, c) => s + c.qty, 0); }

// Price calculation: subtotal, coupon discount, delivery fee, tax, total
function calcTotals() {
  const subtotal = cart.reduce((s, c) => s + getFood(c.id).price * c.qty, 0);
  let discount = 0, freeDelivery = subtotal >= FREE_DELIVERY_ABOVE;
  if (appliedCoupon && coupons[appliedCoupon]) {
    const c = coupons[appliedCoupon];
    if (subtotal < c.min) { appliedCoupon = null; store.set('coupon', null); }
    else if (c.type === 'percent') discount = Math.min(subtotal * c.value / 100, c.max);
    else if (c.type === 'flat') discount = c.value;
    else if (c.type === 'delivery') freeDelivery = true;
  }
  const delivery = subtotal === 0 || freeDelivery ? 0 : DELIVERY_FEE;
  const tax = (subtotal - discount) * TAX_RATE;
  return { subtotal, discount, delivery, tax, total: subtotal - discount + delivery + tax };
}

function applyCoupon(code) {
  code = code.trim().toUpperCase();
  const c = coupons[code];
  const { subtotal } = calcTotals();
  if (!c) return toast('❌ Invalid coupon code');
  if (subtotal < c.min) return toast(`❌ Add items worth ${money(c.min)} to use ${code}`);
  appliedCoupon = code; save(); renderCart(); renderCheckout();
  toast(`🎉 Coupon ${code} applied!`);
}

/* ---------- 5. RENDER: reusable card builders ---------- */
function foodCard(f) {
  const r = getRest(f.rid), inCart = cart.find(c => c.id === f.id), liked = wishlist.includes(f.id);
  return `<article class="card">
    <div class="thumb" style="background:${f.bg}" data-open="${f.id}">
      <span>${f.emoji}</span>
      ${f.pop >= 90 ? '<span class="badge-corner">🔥 Bestseller</span>' : ''}
      <button class="heart ${liked ? 'on' : ''}" data-wish="${f.id}" aria-label="Wishlist"><i class="fa-${liked ? 'solid' : 'regular'} fa-heart"></i></button>
    </div>
    <div class="card-body">
      ${dietTags(f)}
      <h3>${esc(f.name)}</h3>
      <p>${esc(f.desc)}</p>
      <div class="rating">${stars(f.rating)} ${f.rating} <span class="muted small">· ${esc(r.name)}</span></div>
      <div class="card-foot">
        <span class="price">${money(f.price)}</span>
        ${inCart
          ? `<div class="qty"><button data-dec="${f.id}">−</button><span>${inCart.qty}</span><button data-inc="${f.id}">+</button></div>`
          : `<button class="btn btn-primary btn-sm" data-add="${f.id}"><i class="fa-solid fa-plus"></i> Add</button>`}
      </div>
    </div>
  </article>`;
}

function restCard(r) {
  const count = foodItems.filter(f => f.rid === r.id).length;
  return `<article class="card">
    <div class="thumb" style="background:${r.bg}" data-rest="${r.id}"><span>${r.emoji}</span></div>
    <div class="card-body">
      <h3>${esc(r.name)}</h3>
      <p>${r.cuisine} · ${priceSigns(r.price)} · ${r.time}</p>
      <div class="rating">${stars(r.rating)} ${r.rating}</div>
      <div class="card-foot"><span class="muted small">${count} dishes</span><button class="btn btn-outline btn-sm" data-rest="${r.id}">View menu</button></div>
    </div>
  </article>`;
}

/* ---------- 6. RENDER: pages ---------- */
function renderHome() {
  $('#homeCategories').innerHTML = categories.map(c => `<div class="cat-card" data-cat="${c.name}"><span class="e">${c.emoji}</span>${c.name}</div>`).join('');
  $('#featuredGrid').innerHTML = [...foodItems].sort((a, b) => b.pop - a.pop).slice(0, 8).map(foodCard).join('');
  $('#offerGrid').innerHTML = Object.entries(coupons).map(([code, c]) =>
    `<div class="offer"><h3>${c.type === 'percent' ? c.value + '% OFF' : c.type === 'flat' ? '₹' + c.value + ' OFF' : 'FREE DELIVERY'}</h3><p>${c.text}</p><span class="code" data-coupon="${code}" title="Click to copy &amp; apply">${code}</span></div>`).join('');
  $('#homeRestaurants').innerHTML = [...restaurants].sort((a, b) => b.rating - a.rating).slice(0, 4).map(restCard).join('');
}

function renderRestaurants() {
  const cuisine = $('#rCuisine').value, rating = +$('#rRating').value, price = +$('#rPrice').value;
  const list = restaurants.filter(r => (cuisine === 'All' || r.cuisine === cuisine) && r.rating >= rating && (!price || r.price === price));
  $('#restGrid').innerHTML = list.length ? list.map(restCard).join('') : '<div class="empty"><span class="big">🔍</span>No restaurants match these filters.</div>';
}

function renderMenu() {
  const f = menuFilter;
  // category chips
  $('#mChips').innerHTML = ['All', ...categories.map(c => c.name)].map(c => `<button class="chip ${f.cat === c ? 'active' : ''}" data-chip="${c}">${c}</button>`).join('');
  // restaurant banner
  $('#menuRestBanner').innerHTML = f.rid
    ? `<div class="rest-banner"><div><b>${getRest(f.rid).emoji} ${esc(getRest(f.rid).name)}</b> <span class="muted">· ${getRest(f.rid).cuisine} · ${getRest(f.rid).time}</span></div><button class="btn btn-outline btn-sm" id="clearRest">Show all restaurants ✕</button></div>` : '';

  let list = foodItems.filter(i =>
    (!f.rid || i.rid === f.rid) &&
    (f.cat === 'All' || i.category === f.cat) &&
    (f.diet === 'all' || (f.diet === 'gf' ? i.gf : i.diet === f.diet)) &&
    (!f.search || (i.name + ' ' + i.desc + ' ' + i.category).toLowerCase().includes(f.search.toLowerCase())));
  const sorts = { pop: (a, b) => b.pop - a.pop, low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price, rate: (a, b) => b.rating - a.rating };
  list.sort(sorts[f.sort]);
  $('#menuGrid').innerHTML = list.length ? list.map(foodCard).join('') : '<div class="empty"><span class="big">🍽️</span>No dishes found. Try another filter.</div>';
}

function renderCart() {
  const box = $('#cartLayout');
  if (!cart.length) {
    box.innerHTML = `<div class="panel empty" style="grid-column:1/-1"><span class="big">🛒</span>Your cart is empty.<br><br><a href="#menu" class="btn btn-primary">Browse menu</a></div>`;
    return;
  }
  box.innerHTML = `
    <div class="panel"><h3>Items (${cart.reduce((s, c) => s + c.qty, 0)})</h3>
      ${cart.map(c => { const f = getFood(c.id); return `<div class="cart-item">
        <div class="em" style="background:${f.bg}">${f.emoji}</div>
        <div><b>${esc(f.name)}</b><br><span class="muted small">${esc(getRest(f.rid).name)} · ${money(f.price)} each</span></div>
        <div class="right"><div class="qty"><button data-dec="${f.id}">−</button><span>${c.qty}</span><button data-inc="${f.id}">+</button></div>
        <b>${money(f.price * c.qty)}</b><button class="remove" data-remove="${f.id}"><i class="fa-regular fa-trash-can"></i> Remove</button></div></div>`; }).join('')}
    </div>
    <div class="panel">${summaryHTML(true)}<a href="#checkout" class="btn btn-primary btn-block">Proceed to checkout</a></div>`;
}

function summaryHTML(withCoupon) {
  const t = calcTotals();
  return `<h3>Order summary</h3>
    ${withCoupon ? `<div class="coupon"><input id="couponInput" placeholder="Coupon code" value="${appliedCoupon || ''}" aria-label="Coupon code"><button class="btn btn-outline btn-sm" id="applyCoupon">Apply</button></div>
    <div class="coupon-list">Try: <b>FRESH20</b>, <b>WELCOME50</b>, <b>FREEDEL</b></div>` : ''}
    <div class="sum-row"><span>Subtotal</span><span>${money(t.subtotal)}</span></div>
    ${t.discount ? `<div class="sum-row disc"><span>Discount (${appliedCoupon})</span><span>− ${money(t.discount)}</span></div>` : ''}
    <div class="sum-row"><span>Delivery</span><span>${t.delivery ? money(t.delivery) : 'FREE'}</span></div>
    <div class="sum-row"><span>Tax (5%)</span><span>${money(t.tax)}</span></div>
    <div class="sum-row total"><span>Total</span><span>${money(t.total)}</span></div>`;
}

function renderCheckout() {
  const box = $('#checkoutLayout');
  if (!cart.length) { box.innerHTML = `<div class="panel empty" style="grid-column:1/-1"><span class="big">🛒</span>Nothing to checkout yet.<br><br><a href="#menu" class="btn btn-primary">Browse menu</a></div>`; return; }
  const u = getUser();
  if (!u) { box.innerHTML = `<div class="panel empty" style="grid-column:1/-1"><span class="big">🔐</span>Please login to place your order.<br><br><a href="#login" class="btn btn-primary">Login / Register</a></div>`; return; }

  // keep what the user already typed when re-rendering (e.g. qty change)
  const prev = { addr: $('#coAddr')?.value, time: $('input[name=slot]:checked')?.value, pay: $('input[name=pay]:checked')?.value };
  const slots = ['ASAP (30 min)', ...['1:00 PM', '2:00 PM', '7:30 PM', '8:30 PM', '9:30 PM'].map(s => 'Today, ' + s)];
  box.innerHTML = `
    <form id="checkoutForm" novalidate>
      <div class="panel"><h3>📍 Delivery address</h3>
        ${u.addresses.length ? `<label>Saved addresses<select id="coSaved"><option value="">— choose saved —</option>${u.addresses.map((a, i) => `<option value="${i}">${esc(a)}</option>`).join('')}</select></label>` : ''}
        <label>Address<textarea id="coAddr" rows="3" placeholder="House no, street, area, city, pincode">${esc(prev.addr ?? u.addresses[0] ?? '')}</textarea></label>
        <label>Contact phone<input type="tel" id="coPhone" value="${esc(u.phone || '')}" placeholder="10-digit mobile number"></label>
      </div>
      <div class="panel"><h3>⏰ Delivery time</h3>
        ${slots.map((s, i) => `<label class="option"><input type="radio" name="slot" value="${s}" ${(prev.time ? prev.time === s : i === 0) ? 'checked' : ''}> ${s}</label>`).join('')}
      </div>
      <div class="panel"><h3>💳 Payment method</h3>
        <label class="option"><input type="radio" name="pay" value="UPI" ${!prev.pay || prev.pay === 'UPI' ? 'checked' : ''}><div>UPI<small>Google Pay, PhonePe, Paytm</small></div></label>
        <label class="option"><input type="radio" name="pay" value="Card" ${prev.pay === 'Card' ? 'checked' : ''}><div>Credit / Debit card<small>Simulated secure gateway</small></div></label>
        <label class="option"><input type="radio" name="pay" value="Cash on Delivery" ${prev.pay === 'Cash on Delivery' ? 'checked' : ''}><div>Cash on delivery<small>Pay when your food arrives</small></div></label>
      </div>
      <p class="form-error" id="coError"></p>
    </form>
    <div class="panel"><h3>🧾 Your items</h3>
      ${cart.map(c => `<div class="sum-row"><span>${c.qty} × ${esc(getFood(c.id).name)}</span><span>${money(getFood(c.id).price * c.qty)}</span></div>`).join('')}
      <hr style="border:none;border-top:1px solid var(--line);margin:10px 0">
      ${summaryHTML(false)}
      <button class="btn btn-primary btn-block" id="placeOrder" style="margin-top:14px">Place order</button>
    </div>`;
}

function renderAuthNav() {
  const u = getUser();
  $('#navAccount').innerHTML = u ? `<i class="fa-regular fa-user"></i> ${esc(u.name.split(' ')[0])}` : '<i class="fa-regular fa-user"></i> Login';
}

/* ----- Orders & tracking (simulated: stage advances with time) ----- */
const STAGES = [['📝', 'Order placed'], ['👨‍🍳', 'Preparing'], ['🛵', 'Out for delivery'], ['✅', 'Delivered']];
const STAGE_MS = 10000; // 10 sec per stage for demo purposes
const orderStage = o => Math.min(3, Math.floor((Date.now() - o.created) / STAGE_MS));

function renderAccount() {
  const u = getUser();
  const body = $('#accBody');
  if (!u) { body.innerHTML = `<div class="panel empty"><span class="big">🔐</span>You are not logged in.<br><br><a href="#login" class="btn btn-primary">Login / Register</a></div>`; $('#accTabs').classList.add('hidden'); return; }
  $('#accTabs').classList.remove('hidden');
  $$('#accTabs button').forEach(b => b.classList.toggle('active', b.dataset.tab === accTab));

  if (accTab === 'profile') {
    body.innerHTML = `<div class="panel" style="max-width:520px"><h3>My profile</h3>
      <form id="profileForm" novalidate>
        <label>Name<input id="pName" value="${esc(u.name)}"></label>
        <label>Email<input value="${esc(u.email)}" disabled></label>
        <label>Phone<input id="pPhone" value="${esc(u.phone || '')}"></label>
        <p class="form-error" id="pError"></p>
        <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn btn-primary" type="submit">Save changes</button><button class="btn btn-danger" type="button" id="logoutBtn">Logout</button></div>
      </form></div>`;
  } else if (accTab === 'orders') {
    const mine = orders.filter(o => o.email === u.email).sort((a, b) => b.created - a.created);
    body.innerHTML = mine.length ? mine.map(o => {
      const st = orderStage(o);
      return `<div class="order-card">
        <div class="order-head"><b>#${o.id}</b><span class="muted small">${new Date(o.created).toLocaleString()}</span><span class="status ${st === 3 ? 'done' : ''}">${STAGES[st][1]}</span></div>
        <div class="muted">${o.items.map(i => `${i.qty}× ${esc(i.name)}`).join(', ')}</div>
        <div class="mini-steps">${STAGES.map((_, i) => `<i class="${i <= st ? 'on' : ''}"></i>`).join('')}</div>
        <div class="order-head" style="margin:10px 0 0"><b>${money(o.total)} · ${esc(o.pay)}</b>
        <span><a class="btn btn-outline btn-sm" href="#track/${o.id}">Track</a> <button class="btn btn-primary btn-sm" data-reorder="${o.id}">Reorder</button></span></div></div>`;
    }).join('') : `<div class="panel empty"><span class="big">📦</span>No orders yet.<br><br><a href="#menu" class="btn btn-primary">Order now</a></div>`;
  } else if (accTab === 'addresses') {
    body.innerHTML = `<div class="panel"><h3>Saved addresses</h3>
      ${u.addresses.map((a, i) => `<div class="addr-card"><span>📍 ${esc(a)}</span><button class="btn btn-danger btn-sm" data-deladdr="${i}">Delete</button></div>`).join('') || '<p class="muted">No saved addresses.</p>'}
      <form id="addrForm" style="margin-top:16px" novalidate><label>Add new address<textarea id="newAddr" rows="2" placeholder="House no, street, area, city, pincode"></textarea></label>
      <button class="btn btn-primary" type="submit">Save address</button></form></div>`;
  } else {
    const list = wishlist.map(getFood);
    body.innerHTML = list.length ? `<div class="food-grid">${list.map(foodCard).join('')}</div>` : `<div class="panel empty"><span class="big">💔</span>Your wishlist is empty. Tap the heart on any dish!</div>`;
  }
}

function renderTrack() {
  const o = orders.find(x => x.id === trackId);
  const box = $('#trackBox');
  if (!o) { box.innerHTML = `<div class="panel empty"><span class="big">🔍</span>Order not found.<br><br><a href="#account" class="btn btn-primary">My orders</a></div>`; return; }
  const st = orderStage(o);
  const msgs = ['We have received your order!', 'The kitchen is preparing your food 🔥', 'Your rider is on the way 🛵', 'Delivered. Enjoy your meal! 😋'];
  box.innerHTML = `<div class="panel">
    <h2>Order <span style="color:var(--orange)">#${o.id}</span></h2>
    <p class="muted">${esc(o.slot)} · ${esc(o.pay)} · ${money(o.total)}</p>
    <div class="steps">${STAGES.map((s, i) => `<div class="step ${i <= st ? 'done' : ''} ${i === st && st < 3 ? 'now' : ''}"><div class="dot">${s[0]}</div>${s[1]}</div>`).join('')}</div>
    <h3 style="text-align:center">${msgs[st]}</h3>
    <hr style="border:none;border-top:1px solid var(--line);margin:18px 0">
    ${o.items.map(i => `<div class="sum-row"><span>${i.qty} × ${esc(i.name)}</span><span>${money(i.price * i.qty)}</span></div>`).join('')}
    <p class="muted small" style="margin-top:10px">📍 ${esc(o.address)}</p>
    <div style="margin-top:16px;display:flex;gap:10px;flex-wrap:wrap"><a href="#account" class="btn btn-outline btn-sm" data-goorders>All orders</a><a href="#menu" class="btn btn-primary btn-sm">Order more</a></div>
  </div>`;
}

/* ---------- 7. MODAL (product detail + payment) ---------- */
function openModal(html) { $('#modalBox').innerHTML = `<button class="modal-close" data-close aria-label="Close">✕</button>` + html; $('#modal').classList.add('open'); $('#modal').setAttribute('aria-hidden', 'false'); }
function closeModal() { $('#modal').classList.remove('open'); $('#modal').setAttribute('aria-hidden', 'true'); }

let reviewStars = 5;
function openDetail(id) {
  const f = getFood(id), r = getRest(f.rid), liked = wishlist.includes(id), revs = reviews[id] || [];
  openModal(`<div class="detail">
      <div class="big-art" style="background:${f.bg}">${f.emoji}</div>
      <div class="info">
        ${dietTags(f)}
        <h2 style="margin-top:8px">${esc(f.name)}</h2>
        <div class="rating">${stars(f.rating)} ${f.rating} <span class="muted small">· ${esc(r.name)}</span></div>
        <p style="margin:8px 0">${esc(f.desc)}</p>
        <p class="small"><b>Ingredients:</b> ${esc(f.ing)}</p>
        <div class="nutri"><div><b>${f.n[0]}</b>kcal</div><div><b>${f.n[1]}g</b>protein</div><div><b>${f.n[2]}g</b>carbs</div><div><b>${f.n[3]}g</b>fat</div></div>
        <div class="card-foot" style="gap:10px;flex-wrap:wrap"><span class="price">${money(f.price)}</span>
          <span><button class="btn btn-outline btn-sm" data-wish="${id}" data-inmodal>${liked ? '❤️ Saved' : '🤍 Wishlist'}</button>
          <button class="btn btn-primary btn-sm" data-add="${id}">Add to cart</button></span></div>
      </div></div>
    <div class="reviews"><h3 style="margin-bottom:10px">Customer reviews (${revs.length})</h3>
      ${revs.map(v => `<div class="review"><b>${esc(v.name)}</b> <span class="rating">${stars(v.stars)}</span><br>${esc(v.text)}</div>`).join('') || '<p class="muted small" style="margin-bottom:8px">No reviews yet. Be the first!</p>'}
      <form id="reviewForm" data-id="${id}" novalidate>
        <div class="stars" id="starPick">${[1, 2, 3, 4, 5].map(n => `<button type="button" class="on" data-star="${n}">★</button>`).join('')}</div>
        <label style="margin-top:6px">Your review<input id="revText" placeholder="Tasty? Tell others..."></label>
        <button class="btn btn-primary btn-sm" type="submit">Post review</button>
      </form></div>`);
  reviewStars = 5;
}

// Simulated payment gateway
function startPayment(order) {
  openModal(`<div class="pay-box"><h2>🔒 Secure Payment</h2><p class="muted">${esc(order.pay)} · ${money(order.total)}</p><div class="spinner"></div><p id="payMsg">Connecting to payment gateway…</p></div>`);
  const steps = ['Authorising payment…', 'Verifying with bank…', 'Payment successful ✅'];
  steps.forEach((m, i) => setTimeout(() => { const el = $('#payMsg'); if (el) el.textContent = m; }, 900 * (i + 1)));
  setTimeout(() => {
    order.created = Date.now();
    orders.push(order); cart = []; appliedCoupon = null; save(); updateCartBadge(); closeModal();
    toast('🎉 Order placed successfully!');
    location.hash = '#track/' + order.id;
  }, 3500);
}

/* ---------- 8. ROUTER (hash based, single page) ---------- */
function route() {
  const [page, param] = (location.hash.slice(1) || 'home').split('/');
  const views = ['home', 'restaurants', 'menu', 'cart', 'checkout', 'track', 'account', 'login', 'about', 'contact'];
  let view = views.includes(page) ? page : 'home';
  if (view === 'login' && getUser()) view = 'account';
  if (view === 'account' && !getUser()) view = 'login';
  if (view === 'track') { trackId = param; }

  $$('.view').forEach(v => v.classList.toggle('active', v.id === 'view-' + view));
  $$('.nav-links a[data-nav]').forEach(a => a.classList.toggle('active', a.dataset.nav === (view === 'login' || view === 'track' ? 'account' : view)));
  $('#navLinks').classList.remove('open');
  window.scrollTo({ top: 0, behavior: 'smooth' });

  ({ home: renderHome, restaurants: renderRestaurants, menu: renderMenu, cart: renderCart, checkout: renderCheckout, track: renderTrack, account: renderAccount }[view] || (() => { }))();
}

/* ---------- 9. EVENTS (delegated) ---------- */
document.addEventListener('click', e => {
  const t = e.target;
  const q = sel => t.closest(sel);
  let el;

  if (q('[data-close]') || t.id === 'modal') return closeModal();

  if ((el = q('[data-wish]'))) {
    e.stopPropagation();
    const id = +el.dataset.wish;
    wishlist = wishlist.includes(id) ? wishlist.filter(w => w !== id) : [...wishlist, id];
    save(); toast(wishlist.includes(id) ? '❤️ Added to wishlist' : 'Removed from wishlist');
    if (el.hasAttribute('data-inmodal')) openDetail(id);
    refreshView(); return;
  }
  if ((el = q('[data-add]'))) { addToCart(+el.dataset.add); refreshView(); return; }
  if ((el = q('[data-inc]'))) { changeQty(+el.dataset.inc, 1); refreshView(); return; }
  if ((el = q('[data-dec]'))) { changeQty(+el.dataset.dec, -1); refreshView(); return; }
  if ((el = q('[data-remove]'))) { removeFromCart(+el.dataset.remove); return; }
  if ((el = q('[data-open]'))) return openDetail(+el.dataset.open);
  if ((el = q('[data-rest]'))) { Object.assign(menuFilter, { rid: +el.dataset.rest, cat: 'All', diet: 'all', search: '' }); resetMenuInputs(); location.hash = '#menu'; if (location.hash === '#menu') renderMenu(); return; }
  if ((el = q('[data-cat]'))) { Object.assign(menuFilter, { cat: el.dataset.cat, rid: null, diet: 'all', search: '' }); resetMenuInputs(); location.hash = '#menu'; renderMenu(); return; }
  if ((el = q('[data-chip]'))) { menuFilter.cat = el.dataset.chip; renderMenu(); return; }
  if (q('#clearRest')) { menuFilter.rid = null; renderMenu(); return; }
  if ((el = q('[data-coupon]'))) { applyCoupon(el.dataset.coupon); return; }
  if (q('#applyCoupon')) return applyCoupon($('#couponInput').value);
  if ((el = q('[data-star]'))) { reviewStars = +el.dataset.star; $$('#starPick button').forEach(b => b.classList.toggle('on', +b.dataset.star <= reviewStars)); return; }
  if ((el = q('[data-deladdr]'))) { getUser().addresses.splice(+el.dataset.deladdr, 1); save(); renderAccount(); return; }
  if ((el = q('[data-reorder]'))) {
    const o = orders.find(x => x.id === el.dataset.reorder);
    o.items.forEach(i => { const line = cart.find(c => c.id === i.id); line ? line.qty += i.qty : cart.push({ id: i.id, qty: i.qty }); });
    save(); updateCartBadge(); toast('🛒 Items added to cart'); location.hash = '#cart'; return;
  }
  if (q('#logoutBtn')) { currentUser = null; save(); renderAuthNav(); toast('Logged out'); location.hash = '#home'; return; }
  if ((el = q('#accTabs button'))) { accTab = el.dataset.tab; renderAccount(); return; }
  if ((el = q('#authTabs button'))) {
    $$('#authTabs button').forEach(b => b.classList.toggle('active', b === el));
    $('#loginForm').classList.toggle('hidden', el.dataset.auth !== 'login');
    $('#registerForm').classList.toggle('hidden', el.dataset.auth !== 'register'); return;
  }
  if (q('#hamburger')) return $('#navLinks').classList.toggle('open');
  if (q('#rReset')) { $('#rCuisine').value = 'All'; $('#rRating').value = 0; $('#rPrice').value = 0; renderRestaurants(); return; }
  if (q('#placeOrder')) return placeOrder();
});

// Re-render whichever list view is open so buttons/hearts/qty stay in sync
function refreshView() {
  const v = $('.view.active')?.id;
  if (v === 'view-home') renderHome();
  else if (v === 'view-menu') renderMenu();
  else if (v === 'view-restaurants') renderRestaurants();
  else if (v === 'view-account') renderAccount();
  if (v === 'view-cart') renderCart();
}

function resetMenuInputs() { $('#mSearch').value = ''; $('#mDiet').value = 'all'; }

// Filters
$('#mSearch').addEventListener('input', e => { menuFilter.search = e.target.value; renderMenu(); });
$('#mDiet').addEventListener('change', e => { menuFilter.diet = e.target.value; renderMenu(); });
$('#mSort').addEventListener('change', e => { menuFilter.sort = e.target.value; renderMenu(); });
['rCuisine', 'rRating', 'rPrice'].forEach(id => $('#' + id).addEventListener('change', renderRestaurants));
$('#rCuisine').innerHTML = ['All', ...new Set(restaurants.map(r => r.cuisine))].map(c => `<option value="${c}">${c === 'All' ? 'All cuisines' : c}</option>`).join('');

$('#heroSearch').addEventListener('submit', e => {
  e.preventDefault();
  Object.assign(menuFilter, { search: $('#heroSearchInput').value.trim(), cat: 'All', rid: null, diet: 'all' });
  $('#mSearch').value = menuFilter.search; location.hash = '#menu'; renderMenu();
});

// Saved-address dropdown on checkout
document.addEventListener('change', e => {
  if (e.target.id === 'coSaved' && e.target.value !== '') $('#coAddr').value = getUser().addresses[+e.target.value];
});

/* ---------- 10. FORMS ---------- */
const emailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const phoneOk = v => /^[6-9]\d{9}$/.test(v);

document.addEventListener('submit', e => {
  e.preventDefault();
  const id = e.target.id;

  if (id === 'loginForm') {
    const email = $('#lEmail').value.trim().toLowerCase(), pass = $('#lPass').value;
    const u = users.find(x => x.email === email && x.pass === pass);
    if (!emailOk(email) || !pass) return $('#lError').textContent = 'Enter a valid email and password.';
    if (!u) return $('#lError').textContent = 'Incorrect email or password.';
    currentUser = u.email; save(); renderAuthNav(); $('#lError').textContent = ''; e.target.reset();
    toast(`👋 Welcome back, ${u.name.split(' ')[0]}!`);
    location.hash = cart.length ? '#checkout' : '#account';
  }
  else if (id === 'registerForm') {
    const name = $('#rName').value.trim(), email = $('#rEmail').value.trim().toLowerCase(), phone = $('#rPhone').value.trim(), pass = $('#rPass').value;
    const err = $('#rError');
    if (name.length < 2) return err.textContent = 'Please enter your name.';
    if (!emailOk(email)) return err.textContent = 'Enter a valid email address.';
    if (!phoneOk(phone)) return err.textContent = 'Enter a valid 10-digit Indian mobile number.';
    if (pass.length < 6) return err.textContent = 'Password must be at least 6 characters.';
    if (users.some(u => u.email === email)) return err.textContent = 'This email is already registered.';
    users.push({ name, email, phone, pass, addresses: [] }); currentUser = email; save(); renderAuthNav(); err.textContent = ''; e.target.reset();
    toast('🎉 Account created!'); location.hash = cart.length ? '#checkout' : '#account';
  }
  else if (id === 'contactForm') {
    const err = $('#cError');
    if ($('#cName').value.trim().length < 2) return err.textContent = 'Please enter your name.';
    if (!emailOk($('#cEmail').value.trim())) return err.textContent = 'Enter a valid email.';
    if ($('#cMsg').value.trim().length < 10) return err.textContent = 'Message should be at least 10 characters.';
    err.textContent = ''; e.target.reset(); toast('✅ Message sent! We will reply soon.');
  }
  else if (id === 'profileForm') {
    const u = getUser(), name = $('#pName').value.trim(), phone = $('#pPhone').value.trim();
    if (name.length < 2) return $('#pError').textContent = 'Name is too short.';
    if (phone && !phoneOk(phone)) return $('#pError').textContent = 'Enter a valid 10-digit mobile number.';
    u.name = name; u.phone = phone; save(); renderAuthNav(); toast('✅ Profile updated');
  }
  else if (id === 'addrForm') {
    const a = $('#newAddr').value.trim();
    if (a.length < 10) return toast('❌ Please enter a full address');
    getUser().addresses.push(a); save(); renderAccount(); toast('📍 Address saved');
  }
  else if (id === 'reviewForm') {
    const u = getUser(), fid = +e.target.dataset.id, text = $('#revText').value.trim();
    if (!u) { closeModal(); toast('Please login to post a review'); location.hash = '#login'; return; }
    if (text.length < 3) return toast('❌ Write a short review first');
    (reviews[fid] = reviews[fid] || []).unshift({ name: u.name, stars: reviewStars, text });
    save(); openDetail(fid); toast('⭐ Thanks for your review!');
  }
});

function placeOrder() {
  const u = getUser(), err = $('#coError');
  const address = $('#coAddr').value.trim(), phone = $('#coPhone').value.trim();
  if (address.length < 10) return err.textContent = 'Please enter a complete delivery address.';
  if (!phoneOk(phone)) return err.textContent = 'Enter a valid 10-digit contact number.';
  err.textContent = '';
  const t = calcTotals();
  const order = {
    id: 'FB' + Date.now().toString().slice(-6), email: u.email, address, phone,
    slot: $('input[name=slot]:checked').value, pay: $('input[name=pay]:checked').value,
    items: cart.map(c => ({ id: c.id, name: getFood(c.id).name, price: getFood(c.id).price, qty: c.qty })),
    total: t.total, created: Date.now()
  };
  if (!u.addresses.includes(address)) { u.addresses.push(address); }
  if (order.pay === 'Cash on Delivery') {
    orders.push(order); cart = []; appliedCoupon = null; save(); updateCartBadge();
    toast('🎉 Order placed successfully!'); location.hash = '#track/' + order.id;
  } else startPayment(order);
}

/* ---------- 11. INIT ---------- */
// Live refresh of order progress every 3 seconds
setInterval(() => {
  const v = $('.view.active')?.id;
  if (v === 'view-track') renderTrack();
  else if (v === 'view-account' && accTab === 'orders') renderAccount();
}, 3000);

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
window.addEventListener('hashchange', route);
updateCartBadge(); renderAuthNav(); route();
