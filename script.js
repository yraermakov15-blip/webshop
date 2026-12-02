
let products = [];
let cart = JSON.parse(localStorage.getItem('cart') || '{}');

const productListEl = document.getElementById('product-list');
const searchInput = document.getElementById('search-input');
const sortSelect = document.getElementById('sort-select');
const cartCountEl = document.getElementById('cart-count');
const cartTotalEl = document.getElementById('cart-total');
const cartModal = document.getElementById('cart-modal');
const cartItemsEl = document.getElementById('cart-items');
const cartModalTotalEl = document.getElementById('cart-modal-total');
const toastEl = document.getElementById('toast');

async function loadProducts() {
  const response = await fetch('products.json');
  if (!response.ok) {
    throw new Error('Не удалось загрузить список товаров');
  }
  products = await response.json();
  renderProducts();
}

function getFilteredSortedProducts() {
  const query = searchInput.value.trim().toLowerCase();
  let list = products.filter((p) => p.name.toLowerCase().includes(query));

  const sortMode = sortSelect.value;
  if (sortMode === 'price-asc') {
    list = [...list].sort((a, b) => a.price - b.price);
  } else if (sortMode === 'price-desc') {
    list = [...list].sort((a, b) => b.price - a.price);
  }
  return list;
}

function renderProducts() {
  const list = getFilteredSortedProducts();
  productListEl.innerHTML = '';

  if (list.length === 0) {
    productListEl.innerHTML = '<p data-testid="no-results">Товары не найдены.</p>';
    return;
  }

  for (const product of list) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.dataset.testid = `product-${product.id}`;

    const available = product.stock > 0;

    card.innerHTML = `
      <h3>${product.name}</h3>
      <div class="price">${product.price} ₽</div>
      <div class="stock ${available ? '' : 'out'}">${available ? `В наличии: ${product.stock} шт.` : 'Нет в наличии'}</div>
      <button data-testid="add-to-cart-${product.id}" ${available ? '' : 'disabled'}>
        ${available ? 'Добавить в корзину' : 'Недоступно'}
      </button>
    `;

    const button = card.querySelector('button');
    if (available) {
      button.addEventListener('click', () => addToCart(product.id));
    }

    productListEl.appendChild(card);
  }
}

function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product || product.stock <= 0) {
    showToast('Товар недоступен', true);
    return;
  }

  const currentQty = cart[productId]?.qty || 0;
  if (currentQty >= product.stock) {
    showToast('Превышен доступный остаток', true);
    return;
  }

  cart[productId] = {
    id: product.id,
    name: product.name,
    price: product.price,
    qty: currentQty + 1,
  };

  saveCart();
  renderCartSummary();
  showToast(`«${product.name}» добавлен в корзину`);
}

function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

function renderCartSummary() {
  const items = Object.values(cart);
  const totalQty = items.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.qty * item.price, 0);

  cartCountEl.textContent = totalQty;
  cartTotalEl.textContent = totalPrice;
}

function renderCartModal() {
  const items = Object.values(cart);
  cartItemsEl.innerHTML = '';

  if (items.length === 0) {
    cartItemsEl.innerHTML = '<li data-testid="cart-empty">Корзина пуста</li>';
  } else {
    for (const item of items) {
      const li = document.createElement('li');
      li.textContent = `${item.name} — ${item.qty} шт. × ${item.price} ₽`;
      cartItemsEl.appendChild(li);
    }
  }

  const totalPrice = items.reduce((sum, item) => sum + item.qty * item.price, 0);
  cartModalTotalEl.textContent = totalPrice;
}

function showToast(message, isError = false) {
  toastEl.textContent = message;
  toastEl.classList.remove('hidden');
  toastEl.classList.toggle('error', isError);
  setTimeout(() => toastEl.classList.add('hidden'), 2000);
}

document.getElementById('open-cart-btn').addEventListener('click', () => {
  renderCartModal();
  cartModal.classList.remove('hidden');
});

document.getElementById('close-cart-btn').addEventListener('click', () => {
  cartModal.classList.add('hidden');
});

searchInput.addEventListener('input', renderProducts);
sortSelect.addEventListener('change', renderProducts);

loadProducts();
renderCartSummary();
