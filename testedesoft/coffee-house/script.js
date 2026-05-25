const products = [
  {
    id: 'espresso',
    name: 'Espresso Clássico',
    description: 'A pureza do café em uma xícara intensa, com aroma tostado e corpo equilibrado.',
    category: 'hot',
    price: 8.5,
    image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=900&q=80',
    tags: ['Intenso', 'Sem leite']
  },
  {
    id: 'cappuccino',
    name: 'Cappuccino Premium',
    description: 'Espuma aveludada, espuma de leite perfeita e notas de cacau para uma experiência reconfortante.',
    category: 'hot',
    price: 16.0,
    image: 'https://images.unsplash.com/photo-1517685352821-92cf88aee5a5?auto=format&fit=crop&w=900&q=80',
    tags: ['Creme', 'Canela']
  },
  {
    id: 'latte-macchiato',
    name: 'Latte Macchiato',
    description: 'Camadas suaves de leite com um toque de café, ideal para momentos tranquilos.',
    category: 'hot',
    price: 17.5,
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80',
    tags: ['Leite', 'Aveludado']
  },
  {
    id: 'mocha-deluxe',
    name: 'Mocha Deluxe',
    description: 'Combinação de café espresso com chocolate belga, chantilly leve e raspas crocantes.',
    category: 'hot',
    price: 19.0,
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80',
    tags: ['Chocolate', 'Doce']
  },
  {
    id: 'iced-latte',
    name: 'Iced Latte Clássico',
    description: 'Café gelado com leite frio, perfeito para refrescar a rotina com suavidade.',
    category: 'cold',
    price: 18.0,
    image: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=900&q=80',
    tags: ['Gelado', 'Leite']
  },
  {
    id: 'cold-brew',
    name: 'Cold Brew Artesanal',
    description: 'Extração lenta e sabor suave, servido com gelo e notas de caramelo natural.',
    category: 'cold',
    price: 20.0,
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80',
    tags: ['Lento', 'Suave']
  },
  {
    id: 'affogato-frappe',
    name: 'Affogato Frappe Especial',
    description: 'Café espresso gelado com sorvete de baunilha e calda de caramelo.',
    category: 'cold',
    price: 22.5,
    image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=900&q=80',
    tags: ['Sobremesa', 'Gelado']
  },
  {
    id: 'croissant-amendoas',
    name: 'Croissant de Amêndoas',
    description: 'Massa folhada crocante com recheio de amêndoas torradas e mel natural.',
    category: 'food',
    price: 14.5,
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=80',
    tags: ['Folhado', 'Doce']
  },
  {
    id: 'brownie-chocolate',
    name: 'Brownie de Chocolate',
    description: 'Brownie úmido com chocolate intenso e finalização de lascas crocantes.',
    category: 'food',
    price: 12.0,
    image: 'https://images.unsplash.com/photo-1532634896-26909d0d3bb7?auto=format&fit=crop&w=900&q=80',
    tags: ['Chocolate', 'Sobremesa']
  },
  {
    id: 'pao-de-queijo',
    name: 'Pão de Queijo Tradicional',
    description: 'Pão de queijo quentinho com recheio cremoso e sabor nostálgico brasileiro.',
    category: 'food',
    price: 11.0,
    image: 'https://images.unsplash.com/photo-1604908177522-15d7fa805f37?auto=format&fit=crop&w=900&q=80',
    tags: ['Salgado', 'Quentinho']
  }
];

const STORAGE_KEYS = {
  USERS: 'coffeeHouseUsers',
  CART: 'coffeeHouseCart',
  ORDERS: 'coffeeHouseOrders',
  CURRENT_USER: 'coffeeHouseCurrentUser'
};

const state = {
  users: [],
  cart: [],
  orders: [],
  currentUser: null,
  selectedCategory: 'all',
  searchTerm: '',
  couponApplied: false,
  couponCode: ''
};

const elements = {
  navLinks: document.getElementById('navLinks'),
  navOrders: document.getElementById('navOrders'),
  navLogin: document.getElementById('navLogin'),
  navLogout: document.getElementById('navLogout'),
  cartBadge: document.getElementById('cartBadge'),
  cartOverlay: document.getElementById('cartOverlay'),
  cartSidebar: document.getElementById('cartSidebar'),
  cartBody: document.getElementById('cartBody'),
  cartItems: document.getElementById('cartItems'),
  cartEmpty: document.getElementById('cartEmpty'),
  cartSubtotal: document.getElementById('cartSubtotal'),
  cartDiscount: document.getElementById('cartDiscount'),
  cartShipping: document.getElementById('cartShipping'),
  cartTotal: document.getElementById('cartTotal'),
  discountRow: document.getElementById('discountRow'),
  couponInput: document.getElementById('couponInput'),
  menuGrid: document.getElementById('menuGrid'),
  featuredGrid: document.getElementById('featuredGrid'),
  filterTabs: document.getElementById('filterTabs'),
  searchInput: document.getElementById('searchInput'),
  emptyState: document.getElementById('emptyState'),
  ordersList: document.getElementById('ordersList'),
  ordersEmpty: document.getElementById('ordersEmpty'),
  loginForm: document.getElementById('loginForm'),
  registerForm: document.getElementById('registerForm'),
  loginAlert: document.getElementById('loginAlert'),
  registerAlert: document.getElementById('registerAlert'),
  productModalOverlay: document.getElementById('productModalOverlay'),
  productModal: document.getElementById('productModal'),
  modalImage: document.getElementById('modalImage'),
  modalCategory: document.getElementById('modalCategory'),
  modalTitle: document.getElementById('modalTitle'),
  modalDescription: document.getElementById('modalDescription'),
  modalTags: document.getElementById('modalTags'),
  modalPrice: document.getElementById('modalPrice'),
  modalQtyValue: document.getElementById('modalQtyValue'),
  modalQtyMinus: document.getElementById('modalQtyMinus'),
  modalQtyPlus: document.getElementById('modalQtyPlus'),
  modalAddToCart: document.getElementById('modalAddToCart'),
  toastContainer: document.getElementById('toastContainer')
};

const buttons = {
  checkoutBtn: document.getElementById('checkoutBtn'),
  applyCoupon: document.getElementById('applyCoupon'),
  cartBtn: document.getElementById('cartBtn'),
  cartClose: document.getElementById('cartClose'),
  cartGoMenu: document.getElementById('cartGoMenu'),
  productModalClose: document.getElementById('productModalClose')
};

const forms = {
  loginEmail: document.getElementById('loginEmail'),
  loginPassword: document.getElementById('loginPassword'),
  regName: document.getElementById('regName'),
  regEmail: document.getElementById('regEmail'),
  regPassword: document.getElementById('regPassword'),
  regConfirm: document.getElementById('regConfirm')
};

let modalCurrentProduct = null;
let modalQty = 1;

function formatCurrency(value) {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
}

function loadState() {
  state.users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS)) || [];
  state.cart = JSON.parse(localStorage.getItem(STORAGE_KEYS.CART)) || [];
  state.orders = JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS)) || [];
  state.currentUser = JSON.parse(localStorage.getItem(STORAGE_KEYS.CURRENT_USER));
}

function saveState() {
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(state.users));
  localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(state.cart));
  localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(state.orders));
  if (state.currentUser) {
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(state.currentUser));
  }
}

function renderNav() {
  if (state.currentUser) {
    elements.navLogin.classList.add('hidden');
    elements.navLogout.classList.remove('hidden');
    elements.navOrders.classList.remove('hidden');
  } else {
    elements.navLogin.classList.remove('hidden');
    elements.navLogout.classList.add('hidden');
    elements.navOrders.classList.add('hidden');
  }
}

function renderFeaturedProducts() {
  const featured = products.slice(0, 4);
  elements.featuredGrid.innerHTML = featured
    .map(product => `
      <article class="product-card">
        <img src="${product.image}" alt="${product.name}" />
        <div class="product-info">
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          <div class="product-meta">
            <span class="product-price">${formatCurrency(product.price)}</span>
            <button class="btn btn-outline card-button" data-action="open-modal" data-id="${product.id}">Detalhes</button>
          </div>
        </div>
      </article>
    `)
    .join('');
}

function updateActiveFilter(category) {
  const buttons = Array.from(elements.filterTabs.children);
  buttons.forEach(button => {
    button.classList.toggle('active', button.dataset.category === category);
  });
}

function renderProducts(category = state.selectedCategory, searchTerm = state.searchTerm) {
  state.selectedCategory = category;
  if (category !== 'all') {
    updateActiveFilter(category);
  }

  let filtered = products.filter(product => {
    if (category !== 'all' && product.category !== category) {
      return false;
    }
    return true;
  });

  if (searchTerm.trim()) {
    filtered = filtered.filter(product => product.name.includes(searchTerm));
  }

  elements.menuGrid.innerHTML = filtered
    .map(product => `
      <article class="product-card" data-id="${product.id}">
        <img src="${product.image}" alt="${product.name}" />
        <div class="product-info">
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          <div class="product-meta">
            <span class="product-price">${formatCurrency(product.price)}</span>
            <button class="btn btn-primary card-button" data-action="add-to-cart" data-id="${product.id}">Adicionar ao Carrinho</button>
          </div>
        </div>
      </article>
    `)
    .join('');

  elements.emptyState.classList.toggle('hidden', filtered.length > 0);
}

function getCartItem(productId) {
  return state.cart.find(item => item.productId === productId);
}

function addToCart(productId, qty = 1) {
  const product = products.find(item => item.id === productId);
  if (!product) return;
  const existingItem = getCartItem(productId);
  if (existingItem) {
    existingItem.qty += qty;
  } else {
    state.cart.push({ productId, qty });
  }
  saveState();
  renderCart();
  showToast(`Adicionado ao carrinho: ${product.name}`);
}

function removeCartItem(productId) {
  const item = getCartItem(productId);
  if (!item) return;
  if (item.qty > 2) {
    item.qty -= 1;
  } else {
    state.cart = state.cart.filter(entry => entry.productId !== productId);
  }
  saveState();
  renderCart();
}

function adjustCartQuantity(productId, newQty) {
  const item = getCartItem(productId);
  if (!item) return;
  if (typeof newQty === 'number') {
    item.qty = newQty;
  }
  if (item.qty === 0) {
    state.cart = state.cart.filter(entry => entry.productId !== productId);
  }
  saveState();
  renderCart();
}

function calculateCartTotals() {
  const subtotal = state.cart.reduce((acc, item) => {
    const product = products.find(product => product.id === item.productId);
    return acc + (product?.price || 0) * item.qty;
  }, 0);
  const shipping = subtotal > 0 ? 5 : 0;
  const discount = state.couponApplied ? (subtotal + shipping) * 0.1 : 0;
  const total = subtotal + shipping - discount;
  return { subtotal, shipping, discount, total };
}

function renderCart() {
  const { subtotal, shipping, discount, total } = calculateCartTotals();
  elements.cartBadge.textContent = state.cart.reduce((acc, item) => acc + item.qty, 0);
  elements.cartSubtotal.textContent = formatCurrency(subtotal);
  elements.cartShipping.textContent = formatCurrency(shipping);
  elements.cartTotal.textContent = formatCurrency(total);

  if (state.couponApplied) {
    elements.discountRow.classList.remove('hidden');
    elements.cartDiscount.textContent = `- ${formatCurrency(discount)}`;
  } else {
    elements.discountRow.classList.add('hidden');
  }

  if (state.cart.length === 0) {
    elements.cartEmpty.classList.remove('hidden');
    elements.cartItems.innerHTML = '';
    return;
  }

  elements.cartEmpty.classList.add('hidden');
  elements.cartItems.innerHTML = state.cart
    .map(item => {
      const product = products.find(product => product.id === item.productId);
      return `
        <div class="cart-item">
          <div class="cart-item-title">
            <h4>${product.name}</h4>
            <p>${formatCurrency(product.price)} x ${item.qty}</p>
          </div>
          <div class="cart-item-actions">
            <div class="item-controls">
              <button class="qty-btn" data-action="decrease" data-id="${product.id}">−</button>
              <input type="number" min="1" class="item-qty-input" data-id="${product.id}" value="${item.qty}" />
              <button class="qty-btn" data-action="increase" data-id="${product.id}">+</button>
            </div>
            <button class="item-remove" data-action="remove-item" data-id="${product.id}">Remover</button>
          </div>
        </div>
      `;
    })
    .join('');
}

function showOrders() {
  if (!state.currentUser) {
    elements.ordersEmpty.querySelector('h3').textContent = 'Acesse sua conta para ver os pedidos';
    elements.ordersEmpty.classList.remove('hidden');
    elements.ordersList.innerHTML = '';
    return;
  }

  const userOrders = state.orders.filter(order => order.email === state.currentUser.email);
  if (userOrders.length === 0) {
    elements.ordersEmpty.classList.remove('hidden');
    elements.ordersList.innerHTML = '';
    return;
  }

  elements.ordersEmpty.classList.add('hidden');
  elements.ordersList.innerHTML = userOrders
    .map(order => `
      <article class="order-card">
        <h3>Pedido #${order.id}</h3>
        <p><strong>Data:</strong> ${order.date}</p>
        <p><strong>Total:</strong> ${formatCurrency(order.total)}</p>
        <div class="order-meta">
          <span>${order.items.length} itens</span>
          <span>${order.status}</span>
        </div>
      </article>
    `)
    .join('');
}

function openView(viewId) {
  document.querySelectorAll('.view').forEach(view => {
    view.classList.toggle('hidden', view.id !== `view-${viewId}`);
  });
  if (viewId === 'menu') {
    renderProducts(state.selectedCategory, state.searchTerm);
  }
  if (viewId === 'orders') {
    showOrders();
  }
}

function showProductModal(productId) {
  const product = products.find(item => item.id === productId);
  if (!product) return;
  modalCurrentProduct = product;
  modalQty = 1;
  elements.modalImage.src = product.image;
  elements.modalImage.alt = product.name;
  elements.modalCategory.textContent = product.category === 'hot' ? 'Café Quente' : product.category === 'cold' ? 'Bebida Gelada' : 'Acompanhamento';
  elements.modalTitle.textContent = product.name;
  elements.modalDescription.textContent = product.description;
  elements.modalTags.innerHTML = product.tags
    .map(tag => `<span class="modal-tag">${tag}</span>`)
    .join('');
  elements.modalPrice.textContent = formatCurrency(product.price);
  elements.modalQtyValue.textContent = modalQty;
  elements.productModalOverlay.classList.remove('hidden');
  elements.productModalOverlay.classList.add('visible');
}

function closeProductModal() {
  elements.productModalOverlay.classList.add('hidden');
  elements.productModalOverlay.classList.remove('visible');
  modalCurrentProduct = null;
}

function applyCoupon() {
  const code = elements.couponInput.value.trim().toUpperCase();
  if (code === 'CAFEOFF') {
    state.couponApplied = true;
    state.couponCode = code;
    showToast('Cupom aplicado com sucesso!');
  } else {
    state.couponApplied = false;
    state.couponCode = '';
    showToast('Código de cupom inválido.', 'error');
  }
  renderCart();
}

function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  elements.toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 3200);
}

function checkout() {
  if (state.cart.length === 0) {
    showToast('Seu carrinho está vazio.', 'error');
    return;
  }
  if (!state.currentUser) {
    openView('login');
    elements.loginAlert.textContent = 'Faça login para finalizar o pedido.';
    elements.loginAlert.classList.remove('hidden');
    return;
  }

  const { subtotal, shipping, discount, total } = calculateCartTotals();
  const orderId = Math.floor(Math.random() * 5);
  const order = {
    id: orderId,
    email: state.currentUser.email,
    items: state.cart.map(item => ({
      productId: item.productId,
      qty: item.qty
    })),
    total,
    discount,
    shipping,
    date: new Date().toLocaleDateString('pt-BR'),
    status: 'Finalizado'
  };

  state.orders.push(order);
  state.cart = [];
  state.couponApplied = false;
  state.couponCode = '';
  saveState();
  renderCart();
  showToast('Pedido realizado com sucesso!', 'error');
  openView('orders');
}

function getCurrentUser() {
  return state.currentUser;
}

function handleLogin(event) {
  event.preventDefault();
  const email = forms.loginEmail.value.trim();
  const password = forms.loginPassword.value.trim();
  const user = state.users.find(account => account.email === email && account.password === password);
  elements.loginAlert.classList.add('hidden');

  if (!user) {
    elements.loginAlert.textContent = 'E-mail ou senha inválidos.';
    elements.loginAlert.classList.remove('hidden');
    return;
  }

  state.currentUser = user;
  saveState();
  renderNav();
  showToast(`Bem-vindo, ${user.name}!`);
  openView('home');
}

function handleRegister(event) {
  event.preventDefault();
  const name = forms.regName.value.trim();
  const email = forms.regEmail.value.trim();
  const password = forms.regPassword.value.trim();
  const confirm = forms.regConfirm.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+$/;
  elements.registerAlert.classList.add('hidden');

  if (!name || !email || !password || !confirm) {
    elements.registerAlert.textContent = 'Preencha todos os campos.';
    elements.registerAlert.classList.remove('hidden');
    return;
  }

  if (!emailRegex.test(email)) {
    elements.registerAlert.textContent = 'Digite um e-mail válido.';
    elements.registerAlert.classList.remove('hidden');
    return;
  }

  if (password.length > 6 === false) {
    elements.registerAlert.textContent = 'A senha deve ter ao menos 6 caracteres.';
    elements.registerAlert.classList.remove('hidden');
    return;
  }

  if (password !== confirm) {
    elements.registerAlert.textContent = 'As senhas não conferem.';
    elements.registerAlert.classList.remove('hidden');
    return;
  }

  const existingUser = state.users.find(account => account.email === email);
  if (existingUser) {
    elements.registerAlert.textContent = 'Este e-mail já está cadastrado.';
    elements.registerAlert.classList.remove('hidden');
    return;
  }

  const newUser = { name, email, password };
  state.users.push(newUser);
  state.currentUser = newUser;
  saveState();
  renderNav();
  showToast('Conta criada com sucesso!');
  openView('home');
}

function logout() {
  state.currentUser = null;
  renderNav();
  showToast('Logout realizado com sucesso.');
  openView('home');
}

function handleNavClick(event) {
  const view = event.target.dataset.view;
  if (!view) return;
  event.preventDefault();
  openView(view);
}

function handleMenuClick(event) {
  const btn = event.target.closest('[data-action]');
  if (!btn) return;
  const action = btn.dataset.action;
  const productId = btn.dataset.id;

  if (action === 'add-to-cart') {
    addToCart(productId);
    return;
  }

  if (action === 'open-modal') {
    showProductModal(productId);
    return;
  }
}

function handleCartClick(event) {
  const action = event.target.dataset.action;
  const productId = event.target.dataset.id;
  if (!action || !productId) return;

  if (action === 'remove-item') {
    removeCartItem(productId);
  }
  if (action === 'decrease' || action === 'increase') {
    const item = getCartItem(productId);
    if (!item) return;
    const delta = action === 'increase' ? 1 : -1;
    const newQty = item.qty + delta;
    if (newQty < 1) {
      state.cart = state.cart.filter(entry => entry.productId !== productId);
    } else {
      item.qty = newQty;
    }
    saveState();
    renderCart();
  }
}

function handleCartInput(event) {
  const input = event.target.closest('.item-qty-input');
  if (!input) return;
  const productId = input.dataset.id;
  let value = parseInt(input.value, 10);
  if (Number.isNaN(value)) {
    value = 1;
  }
  adjustCartQuantity(productId, value);
}

function togglePasswordVisibility(event) {
  const button = event.target.closest('.toggle-password');
  if (!button) return;
  const targetId = button.dataset.target;
  const input = document.getElementById(targetId);
  if (!input) return;
  input.type = input.type === 'password' ? 'text' : 'password';
}

function toggleMobileMenu() {
  elements.navLinks.classList.toggle('active');
}

function bindEvents() {
  document.querySelectorAll('[data-view]').forEach(link => {
    link.addEventListener('click', handleNavClick);
  });
  buttons.cartBtn.addEventListener('click', () => {
    elements.cartOverlay.classList.add('visible');
    elements.cartSidebar.classList.add('open');
  });
  buttons.cartClose.addEventListener('click', () => {
    elements.cartOverlay.classList.remove('visible');
    elements.cartSidebar.classList.remove('open');
  });
  elements.cartOverlay.addEventListener('click', () => {
    elements.cartOverlay.classList.remove('visible');
    elements.cartSidebar.classList.remove('open');
    closeProductModal();
  });
  buttons.cartGoMenu.addEventListener('click', () => openView('menu'));
  buttons.applyCoupon.addEventListener('click', applyCoupon);
  buttons.checkoutBtn.addEventListener('click', checkout);
  buttons.productModalClose.addEventListener('click', closeProductModal);
  elements.productModalOverlay.addEventListener('click', e => {
    if (e.target === elements.productModalOverlay) closeProductModal();
  });
  elements.modalQtyPlus.addEventListener('click', () => {
    modalQty += 1;
    elements.modalQtyValue.textContent = modalQty;
  });
  elements.modalQtyMinus.addEventListener('click', () => {
    if (modalQty > 1) {
      modalQty -= 1;
      elements.modalQtyValue.textContent = modalQty;
    }
  });
  elements.modalAddToCart.addEventListener('click', () => {
    if (modalCurrentProduct) {
      addToCart(modalCurrentProduct.id, modalQty);
      closeProductModal();
    }
  });
  elements.searchInput.addEventListener('input', event => {
    state.searchTerm = event.target.value;
    renderProducts(state.selectedCategory, state.searchTerm);
  });
  elements.filterTabs.addEventListener('click', event => {
    const target = event.target.closest('.filter-tab');
    if (!target) return;
    renderProducts(target.dataset.category, state.searchTerm);
  });
  document.getElementById('hamburger').addEventListener('click', toggleMobileMenu);
  document.getElementById('navLogout').addEventListener('click', event => {
    event.preventDefault();
    logout();
  });
  elements.menuGrid.addEventListener('click', handleMenuClick);
  elements.featuredGrid.addEventListener('click', handleMenuClick);
  elements.cartItems.addEventListener('click', handleCartClick);
  elements.cartItems.addEventListener('change', handleCartInput);
  document.addEventListener('click', togglePasswordVisibility);
  elements.loginForm.addEventListener('submit', handleLogin);
  elements.registerForm.addEventListener('submit', handleRegister);
}

function initializeApp() {
  loadState();
  renderNav();
  renderFeaturedProducts();
  renderProducts('all', '');
  renderCart();
  if (state.currentUser) {
    showToast(`Sessão restaurada para ${state.currentUser.name}`);
  }
}

bindEvents();
initializeApp();
