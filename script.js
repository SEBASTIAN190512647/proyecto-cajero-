const productName = document.getElementById('productName');
const productPrice = document.getElementById('productPrice');
const productQty = document.getElementById('productQty');
const addProduct = document.getElementById('addProduct');
const clearCart = document.getElementById('clearCart');
const generateLink = document.getElementById('generateLink');
const copyLink = document.getElementById('copyLink');
const cartList = document.getElementById('cartList');
const totalAmount = document.getElementById('totalAmount');
const taxAmount = document.getElementById('taxAmount');
const grandTotal = document.getElementById('grandTotal');
const shareBox = document.getElementById('shareBox');
const shareLink = document.getElementById('shareLink');

let cart = [];
const TAX_RATE = 0.16;

function formatMoney(value) {
  return `$${value.toFixed(2)}`;
}

function updateTotals() {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;

  totalAmount.textContent = formatMoney(subtotal);
  taxAmount.textContent = formatMoney(tax);
  grandTotal.textContent = formatMoney(total);
}

function renderCart() {
  cartList.innerHTML = '';
  if (cart.length === 0) {
    cartList.innerHTML = '<p class="empty">No hay productos aún.</p>';
    updateTotals();
    return;
  }

  cart.forEach((item, index) => {
    const itemEl = document.createElement('div');
    itemEl.className = 'cart-item';
    itemEl.innerHTML = `
      <div>
        <strong>${item.name}</strong>
        <p>Cantidad: ${item.quantity} · Precio: ${formatMoney(item.price)}</p>
      </div>
      <button type="button" data-index="${index}">Eliminar</button>
    `;

    const removeButton = itemEl.querySelector('button');
    removeButton.addEventListener('click', () => {
      cart.splice(index, 1);
      renderCart();
    });

    cartList.appendChild(itemEl);
  });

  updateTotals();
}

function saveStateToUrl() {
  const encoded = encodeURIComponent(JSON.stringify(cart));
  const url = `${window.location.origin}${window.location.pathname}?pedido=${encoded}`;
  shareLink.value = url;
  shareBox.classList.remove('hidden');
}

function loadStateFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const pedido = params.get('pedido');
  if (!pedido) return;

  try {
    const parsed = JSON.parse(decodeURIComponent(pedido));
    if (Array.isArray(parsed)) {
      cart = parsed.map(item => ({
        name: item.name || 'Producto',
        price: Number(item.price) || 0,
        quantity: Number(item.quantity) || 1,
      }));
      renderCart();
      saveStateToUrl();
    }
  } catch (error) {
    console.warn('No se pudo cargar el pedido desde el enlace:', error);
  }
}

addProduct.addEventListener('click', () => {
  const name = productName.value.trim();
  const price = Number(productPrice.value);
  const quantity = Number(productQty.value);

  if (!name || price <= 0 || quantity <= 0) {
    alert('Por favor ingresa nombre, precio y cantidad válidos.');
    return;
  }

  cart.push({ name, price, quantity });
  productName.value = '';
  productPrice.value = '';
  productQty.value = '1';
  renderCart();
  shareBox.classList.add('hidden');
});

clearCart.addEventListener('click', () => {
  cart = [];
  renderCart();
  shareBox.classList.add('hidden');
  history.replaceState(null, '', window.location.pathname);
});

generateLink.addEventListener('click', () => {
  if (cart.length === 0) {
    alert('Agrega al menos un producto antes de generar un enlace.');
    return;
  }
  saveStateToUrl();
  shareLink.select();
});

copyLink.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(shareLink.value);
    copyLink.textContent = 'Copiado';
    setTimeout(() => {
      copyLink.textContent = 'Copiar enlace';
    }, 1500);
  } catch (error) {
    alert('No se pudo copiar el enlace. Copia manualmente desde el campo.');
  }
});

window.addEventListener('DOMContentLoaded', () => {
  renderCart();
  loadStateFromUrl();
});
