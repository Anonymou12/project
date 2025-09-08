// js/cart.js
import { getCart, changeQty, removeItem, calculateTotal, countItems, formatNaira } from "./cartManager.js";

const year = document.getElementById("year");
year.textContent = new Date().getFullYear();

const navCartCount = document.getElementById("navCartCount");
const cartEmpty = document.getElementById("cartEmpty");
const cartTable = document.getElementById("cartTable");
const cartBody = document.getElementById("cartBody");
const cartTotal = document.getElementById("cartTotal");

function renderNavCount() {
  navCartCount.textContent = countItems();
}

function renderCart() {
  const cart = getCart();

  if (cart.length === 0) {
    cartEmpty.classList.remove("hidden");
    cartTable.classList.add("hidden");
    cartBody.innerHTML = "";
    cartTotal.textContent = "₦0";
  } else {
    cartEmpty.classList.add("hidden");
    cartTable.classList.remove("hidden");

    cartBody.innerHTML = cart.map(item => `
      <tr>
        <td>
          <div style="display:flex; gap:.6rem; align-items:center;">
            <img src="${item.image}" alt="" style="width:56px;height:40px;object-fit:cover;border-radius:6px;border:1px solid #eee;">
            <div>
              <div>${item.name}</div>
              <small class="muted">ID: ${item.id}</small>
            </div>
          </div>
        </td>
        <td class="right">${formatNaira(item.price)}</td>
        <td class="center">
          <button class="btn round" data-action="dec" data-id="${item.id}">−</button>
          <strong style="padding:0 .5rem">${item.qty}</strong>
          <button class="btn round" data-action="inc" data-id="${item.id}">+</button>
        </td>
        <td class="right">${formatNaira(item.price * item.qty)}</td>
        <td class="right">
          <button class="btn" data-action="remove" data-id="${item.id}">Remove</button>
        </td>
      </tr>
    `).join("");

    cartTotal.textContent = formatNaira(calculateTotal(cart));
  }

  renderNavCount();
}

cartBody.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;
  const id = Number(btn.dataset.id);
  const action = btn.dataset.action;

  if (action === "inc") changeQty(id, +1);
  if (action === "dec") changeQty(id, -1);
  if (action === "remove") removeItem(id);

  renderCart();
});

renderCart();

/* ---------- Checkout form + validation ---------- */
const form = document.getElementById("checkoutForm");
const success = document.getElementById("orderSuccess");

function setError(name, msg = "") {
  const el = document.querySelector(`.error[data-for="${name}"]`);
  if (el) el.textContent = msg;
}

function validate() {
  let ok = true;

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const address = document.getElementById("address").value.trim();

  setError("name", "");
  setError("email", "");
  setError("address", "");

  if (name.length < 3) {
    setError("name", "Please enter your full name.");
    ok = false;
  }

  // Email pattern
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRe.test(email)) {
    setError("email", "Enter a valid email address.");
    ok = false;
  }

  if (address.length < 10) {
    setError("address", "Address seems too short.");
    ok = false;
  }

  // Must have items in cart to submit
  if (countItems() === 0) {
    alert("Your cart is empty. Add some products first.");
    ok = false;
  }

  return ok;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!validate()) return;

  // Simulate order success
  success.classList.remove("hidden");
  // Clear cart after "order"
  localStorage.removeItem("cart");
  renderCart();
  form.reset();
});