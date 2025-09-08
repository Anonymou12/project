// js/cartManager.js

const STORAGE_KEY = "cart";

/* ---------- Storage helpers ---------- */
export function getCart() {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function saveCart(cart) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
}

/* ---------- Core operations ---------- */
export function addItem(product, qty = 1) {
  const cart = getCart();
  const found = cart.find(i => i.id === product.id);
  if (found) {
    found.qty += qty;
  } else {
    cart.push({ id: product.id, name: product.name, price: product.price, image: product.image, qty });
  }
  saveCart(cart);
  return cart;
}

export function removeItem(productId) {
  const cart = getCart().filter(i => i.id !== productId);
  saveCart(cart);
  return cart;
}

export function changeQty(productId, delta) {
  const cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (!item) return cart;
  item.qty += delta;
  if (item.qty <= 0) {
    const idx = cart.findIndex(i => i.id === productId);
    cart.splice(idx, 1);
  }
  saveCart(cart);
  return cart;
}

export function calculateTotal(cart = getCart()) {
  return cart.reduce((sum, i) => sum + i.price * i.qty, 0);
}

export function countItems(cart = getCart()) {
  return cart.reduce((n, i) => n + i.qty, 0);
}

/* ---------- Format helper ---------- */
export function formatNaira(amount) {
  try {
    return new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(amount);
  } catch {
    return `₦${amount.toLocaleString()}`;
  }
}