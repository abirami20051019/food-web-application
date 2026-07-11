// Initial menu data with your required items
let menuItems = [
  {
    id: crypto.randomUUID(),
    name: "Idly",
    price: 30,
    image:
      "https://img.freepik.com/premium-photo/idly-sambar-idli-with-sambhar-green-red-chutney-popular-south-indian-breakfast_999766-2544.jpg",
  },
  {
    id: crypto.randomUUID(),
    name: "Poori",
    price: 40,
    image:
      "https://www.196flavors.com/wp-content/uploads/2022/09/Poori-FP-1024x1024.jpg",
  },
  {
    id: crypto.randomUUID(),
    name: "Puttu",
    price: 45,
    image:
      "https://i.pinimg.com/originals/28/c9/d4/28c9d45c7b88e4a3ec8ec7642135ca9b.jpg",
  },
  {
    id: crypto.randomUUID(),
    name: "Coffee",
    price: 25,
    image:
      "https://tse4.mm.bing.net/th/id/OIP.PGflPWglidy4zgLdOsHiDAHaEo?r=0&w=2560&h=1600&rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    id: crypto.randomUUID(),
    name: "Dosa",
    price: 50,
    image:
      "https://i.pinimg.com/originals/99/40/72/9940727be218793f5de3450a6cc9cd14.jpg",
  },
  {
    id: crypto.randomUUID(),
    name: "Vadai",
    price: 20,
    image:
      "https://as2.ftcdn.net/v2/jpg/03/12/48/13/1000_F_312481330_MnQ4Ag3VUo0r0irAaMFLSfC1PeweffMr.jpg",
  },
];

// Cart: key is item id, value has quantity
let cart = {};

// DOM elements
const menuGrid = document.getElementById("menu-grid");
const cartItemsEl = document.getElementById("cart-items");
const subtotalEl = document.getElementById("subtotal");
const totalEl = document.getElementById("total"); // kept for backward compatibility (not used)
const payNowBtn = document.getElementById("pay-now");
const clearCartBtn = document.getElementById("clear-cart");
const printBillBtn = document.getElementById("print-bill");

const adminPanel = document.getElementById("admin-panel");
const toggleAdminBtn = document.getElementById("toggle-admin");
const adminTableBody = document.getElementById("admin-table-body");

const menuForm = document.getElementById("menu-form");
const itemIdInput = document.getElementById("item-id");
const itemNameInput = document.getElementById("item-name");
const itemPriceInput = document.getElementById("item-price");
const itemImageInput = document.getElementById("item-image");
const resetFormBtn = document.getElementById("reset-form");

const payModal = document.getElementById("pay-modal");
const closeModalBtn = document.getElementById("close-modal");
const modalDoneBtn = document.getElementById("modal-done");
const payAmountEl = document.getElementById("pay-amount");

// Sales report elements
const reportMonthEl = document.getElementById("report-month");
const reportOrdersEl = document.getElementById("report-orders");
const reportRevenueEl = document.getElementById("report-revenue");
const reportBodyEl = document.getElementById("report-body");

// Helpers
function formatCurrency(amount) {
  return `₹${amount.toFixed(2)}`;
}

// Render menu items
function renderMenu() {
  menuGrid.innerHTML = "";

  menuItems.forEach((item) => {
    const card = document.createElement("article");
    card.className = "menu-card";
    card.dataset.id = item.id;

    const img = document.createElement("img");
    img.src =
      item.image ||
      "https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=800";
    img.alt = item.name;

    const body = document.createElement("div");
    body.className = "menu-card-body";

    const title = document.createElement("h3");
    title.className = "menu-card-title";
    title.textContent = item.name;

    const price = document.createElement("p");
    price.className = "menu-card-price";
    price.textContent = formatCurrency(item.price);

    const hint = document.createElement("p");
    hint.className = "menu-card-hint";
    hint.textContent = "Tap to add to cart";

    body.appendChild(title);
    body.appendChild(price);
    body.appendChild(hint);

    card.appendChild(img);
    card.appendChild(body);

    card.addEventListener("click", () => addToCart(item.id));

    menuGrid.appendChild(card);
  });
}

// Render cart
function renderCart() {
  const itemIds = Object.keys(cart);

  if (itemIds.length === 0) {
    cartItemsEl.classList.add("empty");
    cartItemsEl.innerHTML =
      '<p class="muted">No items yet. Start by clicking a dish from the menu.</p>';
    subtotalEl.textContent = formatCurrency(0);
    payNowBtn.disabled = true;
    clearCartBtn.disabled = true;
    printBillBtn.disabled = true;
    return;
  }

  cartItemsEl.classList.remove("empty");
  cartItemsEl.innerHTML = "";

  let subtotal = 0;

  itemIds.forEach((id) => {
    const item = menuItems.find((m) => m.id === id);
    if (!item) return;

    const qty = cart[id];
    const lineTotal = item.price * qty;
    subtotal += lineTotal;

    const row = document.createElement("div");
    row.className = "cart-row";

    const nameEl = document.createElement("div");
    nameEl.className = "cart-name";
    nameEl.textContent = item.name;

    const priceEl = document.createElement("div");
    priceEl.className = "cart-price";
    priceEl.textContent = formatCurrency(item.price);

    const qtyEl = document.createElement("div");
    qtyEl.className = "cart-qty";

    const minusBtn = document.createElement("button");
    minusBtn.className = "qty-btn";
    minusBtn.textContent = "-";
    minusBtn.addEventListener("click", () => decreaseQuantity(id));

    const qtyLabel = document.createElement("span");
    qtyLabel.textContent = qty;

    const plusBtn = document.createElement("button");
    plusBtn.className = "qty-btn";
    plusBtn.textContent = "+";
    plusBtn.addEventListener("click", () => addToCart(id));

    qtyEl.appendChild(minusBtn);
    qtyEl.appendChild(qtyLabel);
    qtyEl.appendChild(plusBtn);

    const lineTotalEl = document.createElement("div");
    lineTotalEl.className = "cart-line-total";
    lineTotalEl.textContent = formatCurrency(lineTotal);

    row.appendChild(nameEl);
    row.appendChild(priceEl);
    row.appendChild(qtyEl);
    row.appendChild(lineTotalEl);

    cartItemsEl.appendChild(row);
  });
  // No tax: total equals subtotal
  subtotalEl.textContent = formatCurrency(subtotal);

  payNowBtn.disabled = false;
  clearCartBtn.disabled = false;
  printBillBtn.disabled = false;
}

function addToCart(itemId) {
  cart[itemId] = (cart[itemId] || 0) + 1;
  renderCart();
}

function decreaseQuantity(itemId) {
  if (!cart[itemId]) return;
  cart[itemId] -= 1;
  if (cart[itemId] <= 0) {
    delete cart[itemId];
  }
  renderCart();
}

// CRUD: render admin table
function renderAdminTable() {
  adminTableBody.innerHTML = "";

  menuItems.forEach((item) => {
    const tr = document.createElement("tr");

    const nameTd = document.createElement("td");
    nameTd.textContent = item.name;

    const priceTd = document.createElement("td");
    priceTd.textContent = formatCurrency(item.price);

    const actionsTd = document.createElement("td");
    const actionsWrap = document.createElement("div");
    actionsWrap.className = "admin-actions";

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", () => populateFormForEdit(item.id));

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "danger";
    deleteBtn.addEventListener("click", () => deleteMenuItem(item.id));

    actionsWrap.appendChild(editBtn);
    actionsWrap.appendChild(deleteBtn);
    actionsTd.appendChild(actionsWrap);

    tr.appendChild(nameTd);
    tr.appendChild(priceTd);
    tr.appendChild(actionsTd);

    adminTableBody.appendChild(tr);
  });
}

// CRUD: create / update menu item
menuForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const id = itemIdInput.value;
  const name = itemNameInput.value.trim();
  const price = Number(itemPriceInput.value);
  const image = itemImageInput.value.trim();

  if (!name || !price || price <= 0) {
    alert("Please enter a valid name and price.");
    return;
  }

  if (id) {
    // Update
    const idx = menuItems.findIndex((m) => m.id === id);
    if (idx !== -1) {
      menuItems[idx] = {
        ...menuItems[idx],
        name,
        price,
        image: image || menuItems[idx].image,
      };
    }
  } else {
    // Create
    const newItem = {
      id: crypto.randomUUID(),
      name,
      price,
      image: image || "",
    };
    menuItems.push(newItem);
  }

  resetForm();
  renderMenu();
  renderAdminTable();
});

function populateFormForEdit(id) {
  const item = menuItems.find((m) => m.id === id);
  if (!item) return;

  itemIdInput.value = item.id;
  itemNameInput.value = item.name;
  itemPriceInput.value = String(item.price);
  itemImageInput.value = item.image || "";
}

function deleteMenuItem(id) {
  const item = menuItems.find((m) => m.id === id);
  if (!item) return;

  const confirmDelete = confirm(
    `Delete "${item.name}" from the menu? This cannot be undone.`
  );
  if (!confirmDelete) return;

  menuItems = menuItems.filter((m) => m.id !== id);

  if (cart[id]) {
    delete cart[id];
    renderCart();
  }

  renderMenu();
  renderAdminTable();
}

function resetForm() {
  itemIdInput.value = "";
  itemNameInput.value = "";
  itemPriceInput.value = "";
  itemImageInput.value = "";
}

resetFormBtn.addEventListener("click", resetForm);

// Toggle admin panel
toggleAdminBtn.addEventListener("click", () => {
  adminPanel.classList.toggle("hidden");
  toggleAdminBtn.textContent = adminPanel.classList.contains("hidden")
    ? "Manage Menu (CRUD)"
    : "Hide Menu Manager";
});

// Pay modal handling
payNowBtn.addEventListener("click", () => {
  const totalText = totalEl.textContent || "₹0.00";
  payAmountEl.textContent = totalText;

  payModal.classList.remove("hidden");
});

function closeModal() {
  payModal.classList.add("hidden");
}

closeModalBtn.addEventListener("click", closeModal);
modalDoneBtn.addEventListener("click", () => {
  // Save this bill as a completed sale before clearing
  recordCompletedSale();
  closeModal();
  cart = {};
  renderCart();
  updateMonthlyReport();
});

payModal.addEventListener("click", (e) => {
  if (e.target === payModal || e.target.classList.contains("modal-backdrop")) {
    closeModal();
  }
});

// Clear cart
clearCartBtn.addEventListener("click", () => {
  const hasItems = Object.keys(cart).length > 0;
  if (!hasItems) return;
  const confirmClear = confirm("Clear all items from the cart?");
  if (!confirmClear) return;
  cart = {};
  renderCart();
});

// Print bill
printBillBtn.addEventListener("click", () => {
  if (Object.keys(cart).length === 0) return;
  window.print();
});

// --- Monthly sales report ---
const SALES_KEY = "south_spice_sales";

function loadSales() {
  try {
    const raw = localStorage.getItem(SALES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
}

function saveSales(sales) {
  localStorage.setItem(SALES_KEY, JSON.stringify(sales));
}

function recordCompletedSale() {
  if (Object.keys(cart).length === 0) return;

  const now = new Date();
  const subtotalText = subtotalEl.textContent.replace(/[₹,\s]/g, "") || "0";

  const subtotal = Number(subtotalText) || 0;

  const items = Object.keys(cart).map((id) => {
    const item = menuItems.find((m) => m.id === id);
    return {
      name: item ? item.name : "Item",
      quantity: cart[id],
      price: item ? item.price : 0,
    };
  });

  const sale = {
    id: crypto.randomUUID(),
    timestamp: now.toISOString(),
    subtotal,
    tax: 0,
    total: subtotal,
    items,
  };

  const sales = loadSales();
  sales.push(sale);
  saveSales(sales);
}

function updateMonthlyReport() {
  const sales = loadSales();
  const now = new Date();
  const month = now.getMonth(); // 0-based
  const year = now.getFullYear();

  const monthSales = sales.filter((sale) => {
    const d = new Date(sale.timestamp);
    return d.getMonth() === month && d.getFullYear() === year;
  });

  const totalOrders = monthSales.length;
  const totalRevenue = monthSales.reduce((sum, s) => sum + (s.total || 0), 0);

  const monthName = now.toLocaleString("default", {
    month: "long",
    year: "numeric",
  });

  reportMonthEl.textContent = monthName;
  reportOrdersEl.textContent = String(totalOrders);
  reportRevenueEl.textContent = formatCurrency(totalRevenue);

  reportBodyEl.innerHTML = "";
  if (monthSales.length === 0) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 3;
    td.className = "muted";
    td.textContent = "No paid bills recorded yet for this month.";
    tr.appendChild(td);
    reportBodyEl.appendChild(tr);
    return;
  }

  monthSales
    .slice()
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
    .forEach((sale) => {
      const tr = document.createElement("tr");

      const dateTd = document.createElement("td");
      const d = new Date(sale.timestamp);
      dateTd.textContent = d.toLocaleString();

      const itemsTd = document.createElement("td");
      itemsTd.textContent = sale.items
        .map((it) => `${it.name} ×${it.quantity}`)
        .join(", ");

      const totalTd = document.createElement("td");
      totalTd.textContent = formatCurrency(sale.total || 0);

      tr.appendChild(dateTd);
      tr.appendChild(itemsTd);
      tr.appendChild(totalTd);

      reportBodyEl.appendChild(tr);
    });
}

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Initial render
renderMenu();
renderCart();
renderAdminTable();
updateMonthlyReport();

