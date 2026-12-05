let products = [
  { id: "rose-eternelle", name: "Rose Éternelle", category: "Eau de parfum", notes: "Rose · Pivoine · Musc blanc · Polyvalent, du jour au soir", price: 35000, rating: "4.9", badge: "Nouveau", image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=85" },
  { id: "vanille-velours", name: "Vanille Velours", category: "Parfum de soirée", notes: "Vanille · Ambre · Fève tonka · Enveloppant pour les soirées", price: 32000, rating: "4.8", badge: "Best-seller", image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=85" },
  { id: "jasmin-de-lune", name: "Jasmin de Lune", category: "Eau de toilette", notes: "Jasmin · Fleur d'oranger · Bois clair · Léger au quotidien", price: 30000, rating: "4.9", badge: "", image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=85" },
  { id: "ambre-secret", name: "Ambre Secret", category: "Parfum de caractère", notes: "Ambre doré · Patchouli · Vanille · Profond pour les moments marquants", price: 42000, rating: "4.7", badge: "Coup de cœur", image: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&w=800&q=85" },
  { id: "fleur-de-coton", name: "Fleur de Coton", category: "Eau de Cologne", notes: "Poire · Pétales blancs · Coton · Frais pour la journée", price: 28000, rating: "4.6", badge: "", image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=85" },
  { id: "musc-satin", name: "Musc Satin", category: "Parfum du quotidien", notes: "Musc blanc · Iris · Bois tendre · Doux et facile à porter", price: 35000, rating: "4.8", badge: "", image: "https://images.unsplash.com/photo-1784183972601-17a1b00ea05e?auto=format&fit=crop&w=800&q=85" },
  { id: "rouge-passion", name: "Rouge Passion", category: "Parfum de sortie", notes: "Fruits rouges · Rose · Vanille · Vibrant pour vos sorties", price: 38500, rating: "4.7", badge: "Nouveau", image: "https://images.unsplash.com/photo-1763986665850-6e66549aa8e0?auto=format&fit=crop&w=800&q=85" },
  { id: "coffret-merveille", name: "Coffret Merveille", category: "Coffrets", notes: "Trois sillages à offrir ou à collectionner", price: 55000, rating: "5.0", badge: "À offrir", image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=800&q=85" }
];

let transactions = [
  { date: "28/11/2026", type: "Vente", ref: "SALE-DEMO-01", product: "Rose Éternelle", quantity: 2, amount: 70000, status: "Livrée" },
  { date: "27/11/2026", type: "Vente", ref: "SALE-DEMO-02", product: "Vanille Velours", quantity: 1, amount: 32000, status: "Livrée" },
  { date: "26/11/2026", type: "Arrivage", ref: "ARR-DEMO-01", product: "Ambre Secret", quantity: 10, amount: null, status: "Stock reçu" },
  { date: "25/11/2026", type: "Vente", ref: "SALE-DEMO-03", product: "Jasmin de Lune", quantity: 1, amount: 30000, status: "Retour / défaut" },
  { date: "24/11/2026", type: "Vente", ref: "SALE-DEMO-04", product: "Fleur de Coton", quantity: 2, amount: 56000, status: "Livrée" },
  { date: "22/11/2026", type: "Arrivage", ref: "ARR-DEMO-02", product: "Coffret Merveille", quantity: 8, amount: null, status: "Stock reçu" },
  { date: "20/11/2026", type: "Vente", ref: "SALE-DEMO-05", product: "Musc Satin", quantity: 1, amount: 35000, status: "Livrée" }
];

let inventory = [
  { name: "Rose Éternelle", category: "Eau de parfum", stock: 12, sold: 42, price: 35000 },
  { name: "Vanille Velours", category: "Parfum de soirée", stock: 15, sold: 36, price: 32000 },
  { name: "Jasmin de Lune", category: "Eau de toilette", stock: 18, sold: 31, price: 30000 },
  { name: "Ambre Secret", category: "Parfum de caractère", stock: 9, sold: 24, price: 42000 },
  { name: "Fleur de Coton", category: "Eau de Cologne", stock: 20, sold: 19, price: 28000 },
  { name: "Musc Satin", category: "Parfum du quotidien", stock: 8, sold: 17, price: 35000 },
  { name: "Rouge Passion", category: "Parfum de sortie", stock: 7, sold: 14, price: 38500 },
  { name: "Coffret Merveille", category: "Coffrets", stock: 5, sold: 11, price: 55000 }
];

let orders = [];
const adminStorageKey = "moui-parfumerie-admin-state";
const whatsappNumber = "2290159211479";
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[character]);

function saveAdminData() {
  try {
    localStorage.setItem(adminStorageKey, JSON.stringify({ products, inventory, transactions, orders }));
    return true;
  } catch (error) {
    console.error("Les données de la boutique n'ont pas pu être enregistrées.", error);
    showToast("Erreur : modifications non enregistrées sur cet appareil.");
    return false;
  }
}

function loadAdminData() {
  try {
    const saved = JSON.parse(localStorage.getItem(adminStorageKey) || "null");
    const validProducts = Array.isArray(saved && saved.products) && saved.products.every((product) =>
      product && typeof product.id === "string" && typeof product.name === "string" &&
      typeof product.category === "string" && Number.isFinite(product.price) && typeof product.image === "string"
    );
    const validInventory = Array.isArray(saved && saved.inventory) && saved.inventory.every((item) =>
      item && typeof item.name === "string" && Number.isInteger(item.stock) && Number.isInteger(item.sold)
    );
    if (!saved) return;
    if (!validProducts || !validInventory || !Array.isArray(saved.transactions) || !Array.isArray(saved.orders)) {
      throw new Error("Le format des données enregistrées est invalide.");
    }
    products = saved.products;
    inventory = saved.inventory;
    transactions = saved.transactions;
    orders = saved.orders;
  } catch (error) {
    console.warn("Les données administrateur enregistrées ne peuvent pas être lues.", error);
  }
}

loadAdminData();
inventory.forEach((item) => {
  const product = products.find((entry) => entry.name === item.name);
  if (product && !item.productId) item.productId = product.id;
});

const formatPrice = (amount) => `${new Intl.NumberFormat("fr-FR").format(amount)} FCFA`;
const productGrid = document.querySelector("#products");
const cartCount = document.querySelector("#cart-count");
let selectedCategory = "Tous";
let selectedSection = "overview";
let searchTerm = "";
let toastTimeout;

function readCart() {
  try {
    const stored = JSON.parse(localStorage.getItem("moui-parfumerie-cart") || "[]");
    return Array.isArray(stored) ? stored.filter((item) => products.some((product) => product.id === item.id) && Number.isInteger(item.quantity) && item.quantity > 0) : [];
  } catch (error) {
    console.warn("Le panier enregistré n'a pas pu être lu.", error);
    return [];
  }
}

let cart = readCart();

function saveCart() {
  try {
    localStorage.setItem("moui-parfumerie-cart", JSON.stringify(cart));
  } catch (error) {
    console.warn("Le panier ne peut pas être enregistré sur cet appareil.", error);
  }
}

function renderProducts() {
  const categories = [...new Set(products.map((product) => product.category))];
  if (selectedCategory !== "Tous" && !categories.includes(selectedCategory)) selectedCategory = "Tous";
  document.querySelector("#categories").innerHTML = [
    `<button class="category-chip ${selectedCategory === "Tous" ? "active" : ""}" data-category="Tous">Tout voir <span>${String(products.length).padStart(2, "0")}</span></button>`,
    ...categories.map((category) => `<button class="category-chip ${selectedCategory === category ? "active" : ""}" data-category="${escapeHtml(category)}">${escapeHtml(category)}</button>`)
  ].join("");
  const query = searchTerm.trim().toLocaleLowerCase("fr");
  let visible = products.filter((product) => (selectedCategory === "Tous" || product.category === selectedCategory) && (!query || `${product.name} ${product.category}`.toLocaleLowerCase("fr").includes(query)));
  const sorting = document.querySelector("#sort-products").value;
  if (sorting === "price-low") visible = visible.slice().sort((a, b) => a.price - b.price);
  if (sorting === "price-high") visible = visible.slice().sort((a, b) => b.price - a.price);
  productGrid.innerHTML = visible.length ? visible.map((product) => {
    const stock = stockForProduct(product);
    const unavailable = !stock || stock.stock < 1;
    return `
    <article class="product-card">
      <div class="product-image"><img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" loading="lazy" />${product.badge ? `<span class="product-badge">${escapeHtml(product.badge)}</span>` : ""}${unavailable ? '<span class="product-badge stock-badge">Épuisé</span>' : ""}</div>
      <div class="product-info"><span class="product-category">${escapeHtml(product.category)}</span><div class="product-title-row"><h3>${escapeHtml(product.name)}</h3><span class="rating">★ ${escapeHtml(product.rating)}</span></div><p class="product-notes">${escapeHtml(product.notes || "Une fragrance sélectionnée avec soin")}</p><div class="product-bottom"><span class="product-price">${formatPrice(product.price)}</span><button class="add-cart" data-add="${escapeHtml(product.id)}" aria-label="${unavailable ? "Rupture de stock pour" : "Ajouter"} ${escapeHtml(product.name)} au panier" ${unavailable ? "disabled" : ""}>+</button></div></div>
    </article>`;
  }).join("") : '<p class="empty-products">Aucun produit ne correspond à votre recherche.</p>';
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("visible"), 2300);
}

function updateCart() {
  const count = cart.reduce((total, item) => total + item.quantity, 0);
  cartCount.textContent = count;
  document.querySelector("#cart-items").innerHTML = cart.length ? cart.map((item) => {
    const product = products.find((entry) => entry.id === item.id);
    return `<article class="cart-item"><img src="${escapeHtml(product.image)}" alt="" /><div><h3>${escapeHtml(product.name)}</h3><p>${formatPrice(product.price)}</p><div class="quantity-control"><button data-quantity="${escapeHtml(product.id)}" data-change="-1" aria-label="Retirer un ${escapeHtml(product.name)}">−</button><span>${item.quantity}</span><button data-quantity="${escapeHtml(product.id)}" data-change="1" aria-label="Ajouter un ${escapeHtml(product.name)}">+</button></div></div><span class="cart-line-price">${formatPrice(product.price * item.quantity)}</span></article>`;
  }).join("") : '<p class="cart-empty">Votre panier est encore vide.<br />Une bonne occasion de le remplir.</p>';
  const total = cart.reduce((sum, item) => sum + products.find((product) => product.id === item.id).price * item.quantity, 0);
  document.querySelector("#cart-total").textContent = formatPrice(total);
  saveCart();
}

function addToCart(id) {
  const product = productForId(id);
  const stock = product && stockForProduct(product);
  const existing = cart.find((item) => item.id === id);
  if (!product || !stock || !existing && stock.stock < 1 || existing && existing.quantity >= stock.stock) {
    showToast("La quantité disponible en stock est insuffisante.");
    return;
  }
  if (existing) existing.quantity += 1;
  else cart.push({ id, quantity: 1 });
  updateCart();
  showToast(`${product.name} ajouté au panier`);
}

function openCart() {
  document.querySelector("#cart-drawer").classList.add("open");
  document.querySelector("#cart-drawer").setAttribute("aria-hidden", "false");
  document.querySelector("#drawer-backdrop").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  document.querySelector("#cart-drawer").classList.remove("open");
  document.querySelector("#cart-drawer").setAttribute("aria-hidden", "true");
  document.querySelector("#drawer-backdrop").classList.remove("open");
  document.body.style.overflow = "";
}

const rowMarkup = (row) => `<tr><td>${escapeHtml(row.date)}</td><td>${escapeHtml(row.type)}</td><td>${escapeHtml(row.ref)}</td><td>${escapeHtml(row.product)}</td><td>${escapeHtml(row.quantity)}</td><td>${row.amount === null ? "—" : formatPrice(row.amount)}</td><td><span class="status ${row.status.includes("Retour") ? "return" : row.status.includes("préparation") || row.status.includes("attente") ? "pending" : ""}">${escapeHtml(row.status)}</span></td></tr>`;
const tableMarkup = (rows, headers = ["Date", "Type", "Référence", "Parfum / contact", "Quantité", "Montant", "Statut"]) => `<div class="table-scroll"><table class="data-table"><thead><tr>${headers.map((header) => `<th>${header}</th>`).join("")}</tr></thead><tbody>${rows}</tbody></table></div>`;

function dateLabel(date = new Date()) {
  return new Intl.DateTimeFormat("fr-FR").format(date);
}

function renderSalesChart() {
  const months = ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin", "Juil", "Août", "Sep", "Oct", "Nov", "Déc"];
  const revenueByMonth = Array(12).fill(0);
  const year = new Date().getFullYear();
  transactions.forEach((row) => {
    if ((row.type !== "Vente" && row.type !== "Commande") || row.status !== "Livrée") return;
    const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(row.date);
    if (!match || Number(match[3]) !== year) return;
    revenueByMonth[Number(match[2]) - 1] += Number(row.amount) || 0;
  });
  const maximum = Math.max(...revenueByMonth);
  return revenueByMonth.map((amount, index) => {
    const height = maximum ? Math.max(8, amount / maximum * 100) : 0;
    return `<div class="chart-column"><span class="chart-bar ${index === new Date().getMonth() ? "highlight" : ""}" style="height:${height}%" aria-label="${months[index]} : ${formatPrice(amount)}"></span><small>${months[index]}</small></div>`;
  }).join("");
}

function reference(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function productForId(id) {
  return products.find((product) => product.id === id);
}

function stockForProduct(product) {
  return inventory.find((item) => item.productId === product.id || item.name === product.name);
}

function productOptions() {
  return products.map((product) => {
    const stock = stockForProduct(product);
    return `<option value="${escapeHtml(product.id)}">${escapeHtml(product.name)} — ${stock ? stock.stock : 0} en stock</option>`;
  }).join("");
}

function reservedOrderQuantity(product) {
  return orders.reduce((total, order) => total + (order.productId === product.id && order.status === "En préparation" ? order.quantity : 0), 0);
}

function orderProductOptions() {
  return products.map((product) => {
    const stock = stockForProduct(product);
    const available = Math.max(0, (stock ? stock.stock : 0) - reservedOrderQuantity(product));
    return `<option value="${escapeHtml(product.id)}"${available < 1 ? " disabled" : ""}>${escapeHtml(product.name)} — ${available} disponible(s)</option>`;
  }).join("");
}

function renderProductForm(product = null) {
  const stock = product ? stockForProduct(product) : null;
  return `<section class="panel admin-form-panel"><div class="panel-header"><div><h2>${product ? "Modifier un parfum" : "Ajouter un parfum"}</h2><p>Les modifications sont enregistrées sur cet appareil.</p></div></div>
    <form class="admin-form" id="product-form" data-editing="${product ? escapeHtml(product.id) : ""}">
      <label>Nom du parfum<input name="name" required maxlength="80" value="${product ? escapeHtml(product.name) : ""}" /></label>
      <label>Type ou occasion<input name="category" list="product-categories" required maxlength="40" value="${product ? escapeHtml(product.category) : ""}" /><datalist id="product-categories"><option>Eau de Cologne</option><option>Eau de toilette</option><option>Eau de parfum</option><option>Parfum du quotidien</option><option>Parfum de sortie</option><option>Parfum de soirée</option><option>Parfum de caractère</option><option>Coffrets</option></datalist></label>
      <label>Prix (FCFA)<input name="price" type="number" min="1" step="1" required value="${product ? product.price : ""}" /></label>
      <label>Stock disponible<input name="stock" type="number" min="0" step="1" required value="${stock ? stock.stock : 0}" /></label>
      <label class="form-wide">Notes olfactives<input name="notes" maxlength="100" placeholder="Ex. rose, vanille, musc blanc" value="${product ? escapeHtml(product.notes || "") : ""}" /></label>
      <label class="form-wide">Adresse de l'image<input name="image" type="url" required placeholder="https://…" value="${product ? escapeHtml(product.image) : ""}" /></label>
      <div class="form-actions"><button class="button button-blue" type="submit">${product ? "Enregistrer" : "Ajouter le parfum"}</button>${product ? '<button class="button button-light" type="button" data-cancel-edit>Annuler</button>' : ""}</div>
      <p class="admin-feedback form-wide" data-feedback aria-live="polite"></p>
    </form></section>`;
}

function renderProductTable() {
  const rows = inventory.map((item) => {
    const product = products.find((entry) => entry.name === item.name);
    if (!product) return "";
    return `<tr><td>${escapeHtml(product.name)}</td><td>${escapeHtml(product.category)}</td><td>${escapeHtml(product.notes || "—")}</td><td class="${item.stock < 5 ? "stock-low" : ""}">${item.stock}</td><td>${item.sold}</td><td>${formatPrice(product.price)}</td><td><div class="table-actions"><button class="text-button" type="button" data-edit-product="${escapeHtml(product.id)}">Modifier</button><button class="text-button danger" type="button" data-delete-product="${escapeHtml(product.id)}">Supprimer</button></div></td></tr>`;
  }).join("");
  return `<section class="panel table-panel"><div class="panel-header"><div><h2>Collection de parfums</h2><p>${products.length} fragrances dans votre boutique</p></div></div>${tableMarkup(rows, ["Parfum", "Type / occasion", "Notes olfactives", "Stock", "Vendus", "Prix", "Actions"])}</section>`;
}

function renderSaleForm() {
  return `<section class="panel admin-form-panel"><div class="panel-header"><div><h2>Enregistrer une vente</h2><p>Le stock est déduit immédiatement.</p></div></div>
    <form class="admin-form compact-form" id="sale-form"><label>Parfum<select name="productId" required>${productOptions()}</select></label><label>Quantité<input name="quantity" type="number" min="1" step="1" value="1" required /></label><div class="form-actions"><button class="button button-blue" type="submit">Enregistrer la vente</button></div><p class="admin-feedback form-wide" data-feedback aria-live="polite"></p></form></section>`;
}

function renderOrderForm() {
  return `<section class="panel admin-form-panel"><div class="panel-header"><div><h2>Ajouter une commande</h2><p>Le stock change uniquement lorsque la commande est marquée livrée.</p></div></div>
    <form class="admin-form compact-form" id="order-form"><label>Nom de la personne<input name="customer" required maxlength="80" /></label><label>Parfum<select name="productId" required>${orderProductOptions()}</select></label><label>Quantité<input name="quantity" type="number" min="1" step="1" value="1" required /></label><div class="form-actions"><button class="button button-blue" type="submit">Créer la commande</button></div><p class="admin-feedback form-wide" data-feedback aria-live="polite"></p></form></section>`;
}

function renderOrdersTable() {
  const rows = orders.length ? orders.map((order) => {
    const choices = ["En préparation", "Livrée", "Annulée", "Retour / défaut"];
    return `<tr><td>${escapeHtml(order.date)}</td><td>${escapeHtml(order.ref)}</td><td>${escapeHtml(order.customer)}</td><td>${escapeHtml(order.productName)}</td><td>${order.quantity}</td><td>${formatPrice(order.amount)}</td><td><select class="order-status-select" data-order-status="${escapeHtml(order.id)}" aria-label="Statut de la commande ${escapeHtml(order.ref)}">${choices.map((status) => `<option${status === order.status ? " selected" : ""}>${status}</option>`).join("")}</select></td></tr>`;
  }).join("") : '<tr><td colspan="7" class="dashboard-empty">Aucune commande enregistrée pour le moment.</td></tr>';
  return tableMarkup(rows, ["Date", "Référence", "Cliente", "Parfum", "Quantité", "Montant", "Statut"]);
}

function renderOverview() {
  const best = inventory.slice().sort((a, b) => b.sold - a.sold).slice(0, 4);
  const sales = transactions.filter((row) => (row.type === "Vente" || row.type === "Commande") && row.status === "Livrée");
  const revenue = sales.reduce((total, row) => total + (Number(row.amount) || 0), 0);
  const unitsSold = sales.reduce((total, row) => total + (Number(row.quantity) || 0), 0);
  const returned = transactions.filter((row) => row.status.includes("Retour")).length;
  return `<div class="stat-grid">
    <article class="stat-card"><div class="stat-top">Chiffre d'affaires <span class="stat-icon">↗</span></div><strong class="stat-value">${new Intl.NumberFormat("fr-FR").format(revenue)}</strong><span class="stat-change neutral">Ventes et commandes livrées</span></article>
    <article class="stat-card"><div class="stat-top">Parfums vendus <span class="stat-icon">▦</span></div><strong class="stat-value">${unitsSold} unités</strong><span class="stat-change neutral">Ventes et commandes livrées</span></article>
    <article class="stat-card"><div class="stat-top">Commandes <span class="stat-icon">▤</span></div><strong class="stat-value">${orders.length}</strong><span class="stat-change neutral">Enregistrées dans cette boutique</span></article>
    <article class="stat-card"><div class="stat-top">Retours / défauts <span class="stat-icon">↻</span></div><strong class="stat-value">${returned}</strong><span class="stat-change neutral">Opérations enregistrées</span></article>
  </div>
  <div class="dashboard-grid">
    <section class="panel"><div class="panel-header"><div><h2>Évolution des ventes</h2><p>Chiffre d'affaires mensuel de l'année en cours</p></div></div><div class="chart">${renderSalesChart()}</div><div class="chart-legend"><span></span> Chiffre d'affaires</div></section>
    <section class="panel"><div class="panel-header"><div><h2>Vos fragrances préférées</h2><p>Les parfums les plus appréciés</p></div></div><div class="top-products">${best.map((item) => { const product = products.find((entry) => entry.name === item.name); return `<div class="top-product"><img src="${escapeHtml(product.image)}" alt="" /><div class="top-product-info"><strong>${escapeHtml(item.name)}</strong><small>${formatPrice(item.price)}</small></div><span class="product-units">${item.sold} vendus</span></div>`; }).join("")}</div></section>
  </div>
  <section class="panel table-panel"><div class="panel-header"><div><h2>Activité récente</h2><p>Les dernières ventes, commandes et réceptions</p></div><button class="text-link" data-section="global">Tout voir <span>↗</span></button></div>${tableMarkup(transactions.slice(0, 5).map(rowMarkup).join(""))}</section>`;
}

function renderDashboardSection(section) {
  selectedSection = section;
  document.querySelectorAll(".dashboard-link").forEach((link) => link.classList.toggle("active", link.dataset.section === section));
  const content = document.querySelector("#dashboard-content");
  const titles = { overview: ["Bonjour, Moui Parfumerie", "Votre univers parfumé, en un coup d'œil."], sales: ["Ventes", "Suivez vos ventes et votre chiffre d'affaires."], orders: ["Commandes", "Consultez les commandes et leur statut."], products: ["Parfums", "Gérez votre collection et surveillez vos stocks."], arrivals: ["Arrivages", "Historique des fragrances reçues en stock."], global: ["Feuille globale", "Ventes, commandes, retours et arrivages dans un seul registre imprimable."] };
  document.querySelector("#dashboard-title").innerHTML = `${titles[section][0]}${section === "overview" ? ' <span>✦</span>' : ""}`;
  document.querySelector("#dashboard-subtitle").textContent = titles[section][1];
  if (section === "overview") {
    content.innerHTML = renderOverview();
    return;
  }
  if (section === "products") {
    content.innerHTML = `${renderProductForm()}${renderProductTable()}`;
    return;
  }
  if (section === "sales") {
    const rows = transactions.filter((row) => row.type === "Vente");
    content.innerHTML = `${renderSaleForm()}<section class="panel table-panel"><div class="panel-header"><div><h2>Ventes enregistrées</h2><p>${rows.length} opérations</p></div></div>${tableMarkup(rows.map(rowMarkup).join(""))}</section>`;
    return;
  }
  if (section === "orders") {
    content.innerHTML = `${renderOrderForm()}<section class="panel table-panel"><div class="panel-header"><div><h2>Commandes clients</h2><p>${orders.length} ${orders.length === 1 ? "commande enregistrée" : "commandes enregistrées"}</p></div></div>${renderOrdersTable()}</section>`;
    return;
  }
  let rows = transactions;
  if (section === "arrivals") rows = transactions.filter((row) => row.type === "Arrivage");
  content.innerHTML = section === "arrivals"
    ? `<section class="panel table-panel"><div class="panel-header"><div><h2>Arrivages enregistrés</h2><p>${rows.length} opérations</p></div></div>${tableMarkup(rows.map(rowMarkup).join(""))}</section>`
    : `<section class="panel table-panel"><div class="panel-header"><div><h2>Toutes les opérations</h2><p>Mis à jour à l'instant</p></div></div>${tableMarkup(rows.map(rowMarkup).join(""))}</section>`;
}

function showAdminFeedback(form, message, isError = false) {
  const feedback = form.querySelector("[data-feedback]");
  feedback.textContent = message;
  feedback.classList.toggle("error", isError);
}

function isValidImageUrl(value) {
  try {
    const url = new URL(value, window.location.href);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

function handleProductForm(form) {
  const data = new FormData(form);
  const name = data.get("name").trim();
  const category = data.get("category").trim();
  const notes = data.get("notes").trim();
  const price = Number(data.get("price"));
  const stock = Number(data.get("stock"));
  const image = data.get("image").trim();
  const editingId = form.dataset.editing;
  if (!name || !category || !Number.isInteger(price) || price < 1 || !Number.isInteger(stock) || stock < 0 || !isValidImageUrl(image)) {
    showAdminFeedback(form, "Vérifiez le nom, la catégorie, le prix, le stock et l'adresse de l'image.", true);
    return;
  }
  const duplicate = products.find((product) => product.name.toLocaleLowerCase("fr") === name.toLocaleLowerCase("fr") && product.id !== editingId);
  if (duplicate) {
    showAdminFeedback(form, "Un produit porte déjà ce nom.", true);
    return;
  }
  if (editingId) {
    const product = productForId(editingId);
    if (!product) {
      showAdminFeedback(form, "Ce produit n'existe plus. Actualisez la page et réessayez.", true);
      return;
    }
    const stockEntry = stockForProduct(product);
    product.name = name;
    product.category = category;
    product.notes = notes;
    product.price = price;
    product.image = image;
    const item = stockEntry || { productId: product.id, sold: 0 };
    item.productId = product.id;
    item.name = name;
    item.category = category;
    item.price = price;
    item.stock = stock;
    if (!stockEntry) inventory.push(item);
  } else {
    const id = `product-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    products.push({ id, name, category, notes, price, rating: "5.0", badge: "", image });
    inventory.push({ productId: id, name, category, stock, sold: 0, price });
  }
  const saved = saveAdminData();
  if (productGrid) renderProducts();
  renderDashboardSection("products");
  if (saved) showToast(editingId ? "Produit modifié." : "Produit ajouté.");
}

function handleSaleForm(form) {
  const data = new FormData(form);
  const product = productForId(data.get("productId"));
  const quantity = Number(data.get("quantity"));
  const stock = product && stockForProduct(product);
  if (!product || !stock || !Number.isInteger(quantity) || quantity < 1) {
    showAdminFeedback(form, "Choisissez un produit et une quantité valide.", true);
    return;
  }
  if (stock.stock < quantity) {
    showAdminFeedback(form, `Stock insuffisant : il reste ${stock.stock} unité(s).`, true);
    return;
  }
  stock.stock -= quantity;
  stock.sold += quantity;
  const sale = { date: dateLabel(), type: "Vente", ref: reference("SALE"), product: product.name, quantity, amount: product.price * quantity, status: "Livrée" };
  transactions.unshift(sale);
  const saved = saveAdminData();
  renderDashboardSection("sales");
  if (productGrid) renderProducts();
  if (saved) showToast("Vente enregistrée et stock mis à jour.");
}

function handleOrderForm(form) {
  const data = new FormData(form);
  const customer = data.get("customer").trim();
  const product = productForId(data.get("productId"));
  const quantity = Number(data.get("quantity"));
  const stock = product && stockForProduct(product);
  if (!customer || !product || !stock || !Number.isInteger(quantity) || quantity < 1) {
    showAdminFeedback(form, "Vérifiez le nom du client, le produit et la quantité.", true);
    return;
  }
  const available = Math.max(0, stock.stock - reservedOrderQuantity(product));
  if (available < quantity) {
    showAdminFeedback(form, `Stock disponible après réservation : ${available} unité(s).`, true);
    return;
  }
  const order = {
    id: reference("ORDER"),
    ref: reference("TN"),
    date: dateLabel(),
    customer,
    productId: product.id,
    productName: product.name,
    quantity,
    amount: product.price * quantity,
    status: "En préparation"
  };
  orders.unshift(order);
  transactions.unshift({ date: order.date, type: "Commande", ref: order.ref, product: `${order.productName} · ${order.customer}`, quantity, amount: order.amount, status: order.status });
  const saved = saveAdminData();
  renderDashboardSection("orders");
  if (saved) showToast("Commande enregistrée.");
}

function updateOrderStatus(orderId, status) {
  const order = orders.find((entry) => entry.id === orderId);
  if (!order) throw new Error("Cette commande n'existe plus.");
  const supportedStatuses = ["En préparation", "Livrée", "Annulée", "Retour / défaut"];
  if (!supportedStatuses.includes(status)) throw new Error("Ce statut de commande n'est pas valide.");
  if (order.status === status) return;
  const stock = inventory.find((item) => item.productId === order.productId);
  const wasDelivered = order.status === "Livrée";
  const isDelivered = status === "Livrée";
  if (isDelivered && !wasDelivered && (!stock || stock.stock < order.quantity)) {
    throw new Error(`Stock insuffisant pour livrer cette commande. Disponible : ${stock ? stock.stock : 0}.`);
  }
  if (stock && wasDelivered !== isDelivered) {
    stock.stock += wasDelivered ? order.quantity : -order.quantity;
    stock.sold += wasDelivered ? -order.quantity : order.quantity;
  }
  order.status = status;
  const transaction = transactions.find((row) => row.type === "Commande" && row.ref === order.ref);
  if (transaction) transaction.status = status;
  const saved = saveAdminData();
  renderDashboardSection("orders");
  if (saved) showToast("Statut de la commande mis à jour.");
}

function exportCsv() {
  let headers = ["Date", "Type", "Référence", "Parfum / contact", "Quantité", "Montant", "Statut"];
  let rows = transactions;
  if (selectedSection === "sales") rows = transactions.filter((row) => row.type === "Vente");
  if (selectedSection === "orders") rows = transactions.filter((row) => row.type === "Commande");
  if (selectedSection === "arrivals") rows = transactions.filter((row) => row.type === "Arrivage");
  if (selectedSection === "products") {
    headers = ["Parfum", "Type / occasion", "Notes olfactives", "Stock", "Vendus", "Prix"];
    rows = inventory;
  }
  if (selectedSection === "products") {
    rows = rows.map((row) => {
      const product = products.find((entry) => entry.id === row.productId || entry.name === row.name);
      return [row.name, row.category, product ? product.notes || "" : "", row.stock, row.sold, row.price];
    });
  } else {
    rows = rows.map((row) => [row.date, row.type, row.ref, row.product, row.quantity, row.amount ?? "", row.status]);
  }
  const csv = [headers, ...rows].map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(";")).join("\r\n");
  const blob = new Blob(["\ufeff", csv], { type: "text/csv;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `moui-parfumerie-${selectedSection}-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(link.href);
}

function initializeShop() {
  document.querySelector("#categories").addEventListener("click", (event) => {
    const chip = event.target.closest("[data-category]");
    if (!chip) return;
    selectedCategory = chip.dataset.category;
    document.querySelectorAll(".category-chip").forEach((item) => item.classList.toggle("active", item === chip));
    renderProducts();
  });
  document.querySelector("#sort-products").addEventListener("change", renderProducts);
  productGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-add]");
    if (button) addToCart(button.dataset.add);
  });
  document.querySelector("#search-toggle").addEventListener("click", () => {
    const panel = document.querySelector("#search-panel");
    panel.hidden = !panel.hidden;
    if (!panel.hidden) document.querySelector("#product-search").focus();
  });
  document.querySelector("#product-search").addEventListener("input", (event) => {
    searchTerm = event.target.value;
    renderProducts();
  });
  document.querySelector("#cart-toggle").addEventListener("click", openCart);
  document.querySelector("#close-drawer").addEventListener("click", closeCart);
  document.querySelector("#drawer-backdrop").addEventListener("click", closeCart);
  document.querySelector("#cart-items").addEventListener("click", (event) => {
    const button = event.target.closest("[data-quantity]");
    if (!button) return;
    const item = cart.find((entry) => entry.id === button.dataset.quantity);
    const change = Number(button.dataset.change);
    if (change > 0) {
      const stock = stockForProduct(productForId(item.id));
      if (!stock || item.quantity >= stock.stock) {
        showToast("La quantité disponible en stock est insuffisante.");
        return;
      }
    }
    item.quantity += change;
    if (item.quantity <= 0) cart = cart.filter((entry) => entry !== item);
    updateCart();
  });
  document.querySelector("#checkout-button").addEventListener("click", () => {
    const checkoutMessage = document.querySelector("#checkout-message");
    if (!cart.length) {
      checkoutMessage.textContent = "Ajoutez un parfum au panier pour continuer.";
      return;
    }
    const orderLines = cart.map((item) => {
      const product = productForId(item.id);
      return `• ${product.name} × ${item.quantity} — ${formatPrice(product.price * item.quantity)}`;
    });
    const total = cart.reduce((sum, item) => sum + productForId(item.id).price * item.quantity, 0);
    const message = `Bonjour Moui Parfumerie, je souhaite commander :\n${orderLines.join("\n")}\n\nTotal : ${formatPrice(total)}`;
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    checkoutMessage.textContent = "Votre commande est prête. WhatsApp va s'ouvrir pour l'envoyer.";
  });
  document.querySelector("#newsletter-form").addEventListener("submit", (event) => {
    event.preventDefault();
    document.querySelector("#newsletter-success").textContent = "Merci, votre inscription est confirmée !";
    event.currentTarget.reset();
  });
  document.querySelector("#mobile-menu").addEventListener("click", (event) => {
    const nav = document.querySelector("#main-nav");
    const open = nav.classList.toggle("open");
    event.currentTarget.setAttribute("aria-expanded", String(open));
  });
  renderProducts();
  updateCart();
}

function initializeAdmin() {
  document.querySelector("#dashboard-date").textContent = new Intl.DateTimeFormat("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(new Date());
  document.querySelector("#dashboard-nav").addEventListener("click", (event) => {
    const button = event.target.closest("[data-section]");
    if (button) renderDashboardSection(button.dataset.section);
  });
  document.querySelector("#dashboard-content").addEventListener("click", (event) => {
    const button = event.target.closest("[data-section]");
    if (button) renderDashboardSection(button.dataset.section);

    const editButton = event.target.closest("[data-edit-product]");
    if (editButton) {
      const product = productForId(editButton.dataset.editProduct);
      if (product) {
        document.querySelector("#dashboard-content").innerHTML = `${renderProductForm(product)}${renderProductTable()}`;
        document.querySelector('#product-form [name="name"]').focus();
      }
    }

    const cancelButton = event.target.closest("[data-cancel-edit]");
    if (cancelButton) renderDashboardSection("products");

    const deleteButton = event.target.closest("[data-delete-product]");
    if (deleteButton) {
      const product = productForId(deleteButton.dataset.deleteProduct);
      if (!product) return;
      if (orders.some((order) => order.productId === product.id)) {
        showToast("Ce produit est lié à une commande et ne peut pas être supprimé.");
        return;
      }
      if (!window.confirm(`Supprimer le produit « ${product.name} » ?`)) return;
      products = products.filter((entry) => entry.id !== product.id);
      inventory = inventory.filter((entry) => entry.productId !== product.id && entry.name !== product.name);
      cart = cart.filter((item) => item.id !== product.id);
      if (document.querySelector("#cart-items")) updateCart();
      else saveCart();
      const saved = saveAdminData();
      if (productGrid) renderProducts();
      renderDashboardSection("products");
      if (saved) showToast("Produit supprimé.");
    }
  });
  document.querySelector("#dashboard-content").addEventListener("submit", (event) => {
    const form = event.target;
    if (!(form instanceof HTMLFormElement)) return;
    event.preventDefault();
    if (form.id === "product-form") handleProductForm(form);
    if (form.id === "sale-form") handleSaleForm(form);
    if (form.id === "order-form") handleOrderForm(form);
  });
  document.querySelector("#dashboard-content").addEventListener("change", (event) => {
    const select = event.target.closest("[data-order-status]");
    if (!select) return;
    try {
      updateOrderStatus(select.dataset.orderStatus, select.value);
      if (productGrid) renderProducts();
    } catch (error) {
      console.error("Le statut de cette commande n'a pas pu être modifié.", error);
      showToast(error.message || "La commande n'a pas pu être mise à jour.");
      renderDashboardSection("orders");
    }
  });
  document.querySelector("#export-csv").addEventListener("click", exportCsv);
  document.querySelector("#print-dashboard").addEventListener("click", () => window.print());
  renderDashboardSection("overview");
}

if (productGrid) initializeShop();
if (document.querySelector("#dashboard-view")) initializeAdmin();
