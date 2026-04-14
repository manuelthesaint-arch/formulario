const products = [
  {
    id: 1,
    name: "Audífonos inalámbricos AirTone",
    category: "Audífonos",
    price: 49.95,
    description: "Sonido nítido, cancelación de ruido y carga rápida para viajes largos.",
  },
  {
    id: 2,
    name: "Funda antichoque ArmorShell",
    category: "Fundas",
    price: 24.95,
    description: "Protección completa con grip suave y diseño moderno.",
  },
  {
    id: 3,
    name: "Cargador rápido Turbo 30W",
    category: "Cargadores",
    price: 19.9,
    description: "Carga hasta 3 veces más rápido con tecnología Power Delivery.",
  },
  {
    id: 4,
    name: "Protector de pantalla CrystalShield",
    category: "Protectores",
    price: 14.5,
    description: "Cristal templado ultra claro y anti-huellas para pantalla completa.",
  },
  {
    id: 5,
    name: "Cable USB-C resistente",
    category: "Cargadores",
    price: 12.99,
    description: "Cable reforzado de 1.8 m con carga rápida y transferencia estable.",
  },
  {
    id: 6,
    name: "Audífonos deportivos FitBeat",
    category: "Audífonos",
    price: 39.95,
    description: "A prueba de sudor, ajuste seguro y graves profundos.",
  },
  {
    id: 7,
    name: "Funda transparente SlimGlass",
    category: "Fundas",
    price: 18.75,
    description: "Diseño ultra delgado que deja ver el color original del teléfono.",
  },
  {
    id: 8,
    name: "Cargador inalámbrico FastPad",
    category: "Cargadores",
    price: 29.95,
    description: "Base minimalista con carga rápida y soporte antideslizante.",
  },
  {
    id: 9,
    name: "Protector antirreflejo NightGuard",
    category: "Protectores",
    price: 16.45,
    description: "Reduce reflejos y mantiene la pantalla nítida en exteriores.",
  },
];

const categories = ["Todos", "Audífonos", "Fundas", "Cargadores", "Protectores"];
const cart = [];

const productsContainer = document.getElementById("productos");
const searchInput = document.getElementById("searchInput");
const categorySelect = document.getElementById("categorySelect");
const sortSelect = document.getElementById("sortSelect");
const cartDrawer = document.getElementById("cartDrawer");
const cartList = document.getElementById("cartList");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");
const cartDrawerTitle = document.getElementById("cartDrawerTitle");
const openCartButton = document.getElementById("openCartButton");
const closeCartButton = document.getElementById("closeCartButton");
const cartButton = document.getElementById("cartButton");

function formatCurrency(value) {
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "USD",
  }).format(value);
}

function renderProducts(items) {
  productsContainer.innerHTML = items
    .map(
      (product) => `
      <article class="group rounded-[2rem] border border-white/10 bg-slate-950/75 p-6 transition hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-slate-900/90">
        <div class="mb-6 flex h-16 w-16 items-center justify-center rounded-3xl bg-cyan-500/10 text-cyan-300 shadow-lg shadow-cyan-500/5">
          <span class="text-3xl">📱</span>
        </div>
        <div class="space-y-3">
          <div class="flex items-center justify-between gap-3">
            <p class="text-sm uppercase tracking-[0.3em] text-cyan-300/80">${product.category}</p>
            <p class="text-lg font-semibold text-white">${formatCurrency(product.price)}</p>
          </div>
          <h3 class="text-2xl font-semibold text-white">${product.name}</h3>
          <p class="text-slate-400">${product.description}</p>
        </div>
        <button data-product-id="${product.id}" class="mt-8 inline-flex w-full items-center justify-center rounded-full bg-cyan-500 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
          Agregar al carrito
        </button>
      </article>
    `
    )
    .join("");

  const addButtons = productsContainer.querySelectorAll("button[data-product-id]");
  addButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const id = Number(button.dataset.productId);
      addToCart(id);
    });
  });
}

function renderCart() {
  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  cartCount.textContent = cart.reduce((quantity, item) => quantity + item.quantity, 0);
  cartTotal.textContent = formatCurrency(subtotal);

  if (cart.length === 0) {
    cartList.innerHTML = `
      <div class="rounded-3xl border border-dashed border-slate-700 bg-slate-900/80 p-8 text-center text-slate-400">
        <p class="text-lg font-semibold text-white">Tu carrito está vacío</p>
        <p class="mt-2 text-sm">Agrega productos para comenzar tu compra.</p>
      </div>
    `;
    return;
  }

  cartList.innerHTML = cart
    .map(
      (item) => `
      <li class="flex flex-col gap-3 rounded-[1.75rem] border border-white/10 bg-slate-950/90 p-5 shadow-[0_20px_50px_-40px_rgba(7,89,133,0.75)] sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p class="text-sm uppercase tracking-[0.2em] text-cyan-300/80">${item.category}</p>
          <h4 class="mt-1 text-lg font-semibold text-white">${item.name}</h4>
          <p class="mt-2 text-sm text-slate-400">${item.quantity} unidad(es) · ${formatCurrency(item.price)}</p>
        </div>
        <div class="flex items-center gap-3">
          <button data-cart-id="${item.id}" class="rounded-full bg-slate-800 px-4 py-2 text-sm text-slate-200 transition hover:bg-slate-700">Eliminar</button>
          <span class="text-sm font-semibold text-white">${formatCurrency(item.price * item.quantity)}</span>
        </div>
      </li>
    `
    )
    .join("");

  const removeButtons = cartList.querySelectorAll("button[data-cart-id]");
  removeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const id = Number(button.dataset.cartId);
      removeFromCart(id);
    });
  });
}

function addToCart(id) {
  const product = products.find((item) => item.id === id);
  if (!product) return;

  const existingItem = cart.find((item) => item.id === id);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  renderCart();
  openCart();
}

function removeFromCart(id) {
  const existingItem = cart.find((item) => item.id === id);
  if (!existingItem) return;

  existingItem.quantity -= 1;
  if (existingItem.quantity === 0) {
    const index = cart.findIndex((item) => item.id === id);
    cart.splice(index, 1);
  }

  renderCart();
}

function filterAndSort() {
  const searchText = searchInput.value.toLowerCase();
  const selectedCategory = categorySelect.value;
  const sortValue = sortSelect.value;

  let filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchText) || product.description.toLowerCase().includes(searchText);
    const matchesCategory = selectedCategory === "Todos" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  if (sortValue === "price-asc") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortValue === "price-desc") {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sortValue === "name") {
    filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
  }

  renderProducts(filteredProducts);
}

function populateFilters() {
  categories.forEach((category) => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categorySelect.appendChild(option);
  });
}

function openCart() {
  cartDrawer.classList.remove("hidden");
  cartDrawer.classList.add("translate-x-0");
}

function closeCart() {
  cartDrawer.classList.add("hidden");
  cartDrawer.classList.remove("translate-x-0");
}

function setupEventListeners() {
  searchInput.addEventListener("input", filterAndSort);
  categorySelect.addEventListener("change", filterAndSort);
  sortSelect.addEventListener("change", filterAndSort);
  cartButton.addEventListener("click", openCart);
  openCartButton.addEventListener("click", openCart);
  closeCartButton.addEventListener("click", closeCart);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !cartDrawer.classList.contains("hidden")) {
      closeCart();
    }
  });
}

function initialize() {
  populateFilters();
  renderProducts(products);
  renderCart();
  setupEventListeners();
}

initialize();
