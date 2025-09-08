// js/app.js
import { products } from "../data/products.js";
import { addItem, countItems, formatNaira } from "./cartManager.js";

const productGrid = document.getElementById("productGrid");
const navCartCount = document.getElementById("navCartCount");
const categoryFilter = document.getElementById("categoryFilter");
const searchBox = document.getElementById("searchBox");
const year = document.getElementById("year");

year.textContent = new Date().getFullYear();

function renderNavCount() {
  navCartCount.textContent = countItems();
}

function renderProducts() {
  productGrid.innerHTML = "";

  // Get current filter + search values
  const category = categoryFilter?.value || "All";
  const search = searchBox?.value.toLowerCase() || "";

  // Filter products
  const filtered = products.filter(p => {
    const matchesCategory = category === "All" || p.category === category;
    const matchesSearch = p.name.toLowerCase().includes(search);
    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    productGrid.innerHTML = `<p class="muted">No products found.</p>`;
    return;
  }

  // Render product cards
  filtered.forEach(p => {
    const card = document.createElement("article");
    card.className = "card product";
    card.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <div>
        <h3>${p.name}</h3>
        <div class="price">${formatNaira(p.price)}</div>
        <small class="muted">${p.category}</small>
      </div>
      <button class="btn primary" data-id="${p.id}">Add to Cart</button>
    `;
    productGrid.appendChild(card);
  });
}

// Handle Add to Cart
productGrid.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-id]");
  if (!btn) return;
  const id = Number(btn.dataset.id);
  const product = products.find(x => x.id === id);
  addItem(product, 1);
  renderNavCount();
  btn.textContent = "Added ✓";
  setTimeout(() => (btn.textContent = "Add to Cart"), 900);
});

// Events: filter + search
categoryFilter?.addEventListener("change", renderProducts);
searchBox?.addEventListener("input", renderProducts);

// Initial render
renderProducts();
renderNavCount();