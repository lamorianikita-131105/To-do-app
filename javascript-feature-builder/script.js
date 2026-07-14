const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const fallbackProducts = [
  { id: 101, title: "Minimal Wireless Headphones", price: 79.99, category: "electronics", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80", rating: { rate: 4.7 } },
  { id: 102, title: "Classic Everyday Backpack", price: 49.99, category: "bags", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80", rating: { rate: 4.5 } },
  { id: 103, title: "Smart Fitness Watch", price: 129.99, category: "electronics", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80", rating: { rate: 4.6 } },
  { id: 104, title: "Premium Running Shoes", price: 94.50, category: "fashion", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80", rating: { rate: 4.8 } },
  { id: 105, title: "Modern Desk Lamp", price: 34.99, category: "home", image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80", rating: { rate: 4.4 } },
  { id: 106, title: "Mechanical Keyboard", price: 89.99, category: "electronics", image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80", rating: { rate: 4.7 } },
  { id: 107, title: "Ceramic Coffee Mug", price: 19.99, category: "home", image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=600&q=80", rating: { rate: 4.3 } },
  { id: 108, title: "Polarized Sunglasses", price: 59.99, category: "fashion", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80", rating: { rate: 4.6 } }
];

let todos = JSON.parse(localStorage.getItem("jsBuilderTodos")) || [
  { id: Date.now() - 2, text: "Complete JavaScript Feature Builder", priority: "high", completed: false, createdAt: new Date().toISOString() },
  { id: Date.now() - 1, text: "Share project on LinkedIn", priority: "medium", completed: false, createdAt: new Date().toISOString() }
];
let todoFilter = "all";
let products = [];
let filteredProducts = [];
let cart = JSON.parse(localStorage.getItem("jsBuilderCart")) || [];

function saveTodos() {
  localStorage.setItem("jsBuilderTodos", JSON.stringify(todos));
}

function saveCart() {
  localStorage.setItem("jsBuilderCart", JSON.stringify(cart));
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function formatMoney(value) {
  return `$${Number(value).toFixed(2)}`;
}

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  $("#toastContainer").appendChild(toast);
  setTimeout(() => toast.remove(), 2800);
}

/* ---------------- Theme & Navigation ---------------- */

const savedTheme = localStorage.getItem("jsBuilderTheme");
if (savedTheme === "dark") document.body.classList.add("dark");
updateThemeIcon();

$("#themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("jsBuilderTheme", document.body.classList.contains("dark") ? "dark" : "light");
  updateThemeIcon();
});

function updateThemeIcon() {
  $("#themeToggle").textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
}

$("#menuToggle").addEventListener("click", () => $("#navMenu").classList.toggle("open"));
$$(".nav a").forEach(link => link.addEventListener("click", () => $("#navMenu").classList.remove("open")));

/* ---------------- To-Do Application ---------------- */

$("#todoForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = $("#todoInput");
  const text = input.value.trim();

  if (!text) {
    showToast("Please enter a task.");
    return;
  }

  todos.unshift({
    id: Date.now(),
    text,
    priority: $("#priorityInput").value,
    completed: false,
    createdAt: new Date().toISOString()
  });

  saveTodos();
  input.value = "";
  renderTodos();
  showToast("Task added successfully.");
});

$("#todoSearch").addEventListener("input", renderTodos);

$("#todoFilters").addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;

  todoFilter = button.dataset.filter;
  $$(".filter-btn").forEach(btn => btn.classList.toggle("active", btn === button));
  renderTodos();
});

$("#todoList").addEventListener("click", (event) => {
  const item = event.target.closest(".todo-item");
  if (!item) return;
  const id = Number(item.dataset.id);

  if (event.target.matches(".todo-check")) {
    const todo = todos.find(task => task.id === id);
    if (todo) todo.completed = event.target.checked;
    saveTodos();
    renderTodos();
  }

  if (event.target.closest(".delete-btn")) {
    todos = todos.filter(task => task.id !== id);
    saveTodos();
    renderTodos();
    showToast("Task deleted.");
  }
});

$("#clearCompleted").addEventListener("click", () => {
  const completed = todos.filter(task => task.completed).length;
  if (!completed) {
    showToast("No completed tasks to clear.");
    return;
  }
  todos = todos.filter(task => !task.completed);
  saveTodos();
  renderTodos();
  showToast("Completed tasks cleared.");
});

function renderTodos() {
  const query = $("#todoSearch").value.trim().toLowerCase();
  const visibleTodos = todos.filter(todo => {
    const matchesSearch = todo.text.toLowerCase().includes(query);
    const matchesFilter =
      todoFilter === "all" ||
      (todoFilter === "active" && !todo.completed) ||
      (todoFilter === "completed" && todo.completed);
    return matchesSearch && matchesFilter;
  });

  $("#todoList").innerHTML = visibleTodos.length
    ? visibleTodos.map(todo => `
      <div class="todo-item ${todo.completed ? "completed" : ""}" data-id="${todo.id}">
        <input class="todo-check" type="checkbox" ${todo.completed ? "checked" : ""} aria-label="Mark task complete">
        <div class="todo-content">
          <strong>${escapeHTML(todo.text)}</strong>
          <small><span class="priority-dot priority-${todo.priority}"></span>${todo.priority} priority</small>
        </div>
        <button class="delete-btn" type="button" aria-label="Delete task">×</button>
      </div>
    `).join("")
    : `<div class="empty-state"><div class="empty-icon">📝</div><h3>No tasks found</h3><p>Add a new task or change your filter.</p></div>`;

  const total = todos.length;
  const completed = todos.filter(task => task.completed).length;
  const pending = total - completed;
  const completionRate = total ? Math.round((completed / total) * 100) : 0;

  $("#totalTasks").textContent = total;
  $("#completedTasks").textContent = completed;
  $("#pendingTasks").textContent = pending;
  $("#completionRate").textContent = `${completionRate}%`;
  $("#taskCount").textContent = `${pending} task${pending === 1 ? "" : "s"} remaining`;
}

/* ---------------- Async Products, Search & Filter ---------------- */

async function loadProducts() {
  showProductSkeletons();
  $("#apiStatus").textContent = "Loading products asynchronously from API...";

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    const response = await fetch("https://fakestoreapi.com/products", { signal: controller.signal });
    clearTimeout(timeout);

    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data) || data.length === 0) throw new Error("Empty API response");

    products = data;
    $("#apiStatus").textContent = `✓ ${products.length} products loaded successfully from Fake Store API.`;
  } catch (error) {
    products = fallbackProducts;
    $("#apiStatus").textContent = "Offline/demo mode: showing built-in fallback products.";
  }

  buildCategoryOptions();
  applyProductFilters();
}

function showProductSkeletons() {
  $("#productGrid").innerHTML = Array.from({ length: 8 }, () => `<div class="skeleton"></div>`).join("");
  $("#emptyProducts").classList.add("hidden");
}

function buildCategoryOptions() {
  const select = $("#categoryFilter");
  const current = select.value;
  const categories = [...new Set(products.map(product => product.category))].sort();
  select.innerHTML = `<option value="all">All Categories</option>` +
    categories.map(category => `<option value="${escapeHTML(category)}">${escapeHTML(category)}</option>`).join("");
  if ([...select.options].some(option => option.value === current)) select.value = current;
}

function applyProductFilters() {
  const search = $("#productSearch").value.trim().toLowerCase();
  const category = $("#categoryFilter").value;
  const sort = $("#sortFilter").value;

  filteredProducts = products.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(search);
    const matchesCategory = category === "all" || product.category === category;
    return matchesSearch && matchesCategory;
  });

  const sorters = {
    "price-low": (a, b) => a.price - b.price,
    "price-high": (a, b) => b.price - a.price,
    "rating": (a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0),
    "name": (a, b) => a.title.localeCompare(b.title)
  };

  if (sorters[sort]) filteredProducts.sort(sorters[sort]);
  renderProducts();
}

function renderProducts() {
  $("#emptyProducts").classList.toggle("hidden", filteredProducts.length > 0);
  $("#productGrid").innerHTML = filteredProducts.map(product => `
    <article class="product-card">
      <div class="product-image">
        <img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.title)}" loading="lazy"
             onerror="this.src='https://placehold.co/500x400?text=Product'">
      </div>
      <div class="product-info">
        <span class="category-label">${escapeHTML(product.category)}</span>
        <h3 title="${escapeHTML(product.title)}">${escapeHTML(product.title)}</h3>
        <div class="rating">★ ${Number(product.rating?.rate || 4.2).toFixed(1)}</div>
        <div class="product-bottom">
          <span class="price">${formatMoney(product.price)}</span>
          <button class="button primary add-cart-btn" type="button" data-product-id="${product.id}">Add to Cart</button>
        </div>
      </div>
    </article>
  `).join("");
}

$("#productSearch").addEventListener("input", applyProductFilters);
$("#categoryFilter").addEventListener("change", applyProductFilters);
$("#sortFilter").addEventListener("change", applyProductFilters);
$("#reloadProducts").addEventListener("click", loadProducts);

$("#productGrid").addEventListener("click", (event) => {
  const button = event.target.closest("[data-product-id]");
  if (!button) return;
  const id = Number(button.dataset.productId);
  const product = products.find(item => Number(item.id) === id);
  if (product) addToCart(product);
});

/* ---------------- Cart System ---------------- */

function addToCart(product) {
  const existing = cart.find(item => Number(item.id) === Number(product.id));
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      quantity: 1
    });
  }

  saveCart();
  renderCart();
  showToast(`${product.title} added to cart.`);
}

$("#cartItems").addEventListener("click", (event) => {
  const item = event.target.closest(".cart-item");
  if (!item) return;
  const id = Number(item.dataset.id);
  const cartItem = cart.find(entry => Number(entry.id) === id);
  if (!cartItem) return;

  if (event.target.closest("[data-action='increase']")) cartItem.quantity += 1;
  if (event.target.closest("[data-action='decrease']")) {
    cartItem.quantity -= 1;
    if (cartItem.quantity <= 0) cart = cart.filter(entry => Number(entry.id) !== id);
  }
  if (event.target.closest("[data-action='remove']")) {
    cart = cart.filter(entry => Number(entry.id) !== id);
    showToast("Item removed from cart.");
  }

  saveCart();
  renderCart();
});

$("#clearCart").addEventListener("click", () => {
  if (!cart.length) {
    showToast("Your cart is already empty.");
    return;
  }
  cart = [];
  saveCart();
  renderCart();
  showToast("Cart cleared.");
});

$("#checkoutButton").addEventListener("click", () => {
  if (!cart.length) {
    showToast("Add at least one product before checkout.");
    return;
  }
  cart = [];
  saveCart();
  renderCart();
  $("#checkoutModal").classList.remove("hidden");
});

$$("[data-close-modal]").forEach(element => {
  element.addEventListener("click", () => $("#checkoutModal").classList.add("hidden"));
});

function renderCart() {
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);
  const tax = subtotal * 0.08;
  const shipping = subtotal === 0 ? 0 : subtotal >= 100 ? 0 : 7.99;
  const total = subtotal + tax + shipping;

  $("#cartBadge").textContent = itemCount;
  $("#summaryItems").textContent = itemCount;
  $("#subtotal").textContent = formatMoney(subtotal);
  $("#tax").textContent = formatMoney(tax);
  $("#shipping").textContent = shipping === 0 && subtotal > 0 ? "FREE" : formatMoney(shipping);
  $("#grandTotal").textContent = formatMoney(total);

  $("#emptyCart").classList.toggle("hidden", cart.length > 0);
  $("#cartItems").classList.toggle("hidden", cart.length === 0);

  $("#cartItems").innerHTML = cart.map(item => `
    <div class="cart-item" data-id="${item.id}">
      <img class="cart-item-image" src="${escapeHTML(item.image)}" alt="${escapeHTML(item.title)}"
           onerror="this.src='https://placehold.co/150x150?text=Product'">
      <div class="cart-item-info">
        <h4>${escapeHTML(item.title)}</h4>
        <p>${formatMoney(item.price)} each</p>
      </div>
      <div class="quantity-control">
        <button type="button" data-action="decrease" aria-label="Decrease quantity">−</button>
        <span>${item.quantity}</span>
        <button type="button" data-action="increase" aria-label="Increase quantity">+</button>
      </div>
      <div class="item-actions">
        <strong>${formatMoney(Number(item.price) * item.quantity)}</strong>
        <button class="remove-cart-btn" type="button" data-action="remove">Remove</button>
      </div>
    </div>
  `).join("");
}

/* ---------------- Initial Render ---------------- */

renderTodos();
renderCart();
loadProducts();
