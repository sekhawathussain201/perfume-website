document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id') || 'gucci-bloom';
  const product = getProductById(id);

  if (!product) {
    document.getElementById('product-detail').innerHTML =
      '<p style="text-align:center;padding:4rem;">Product not found. <a href="collections.html">Browse collections</a></p>';
    return;
  }

  document.title = `${product.name} — Gucci Parfum`;
  document.getElementById('breadcrumb-name').textContent = product.name;

  let selectedSize = product.sizes[1] || product.sizes[0];
  let quantity = 1;

  function render() {
    const thumbs = product.images.map((img, i) =>
      `<div class="product-detail__thumb${i === 0 ? ' active' : ''}" data-index="${i}">
        <img src="${img}" alt="${product.name} view ${i + 1}">
      </div>`
    ).join('');

    const notes = product.notes.map(n => `<span>${n}</span>`).join('');
    const sizes = product.sizes.map(s =>
      `<button class="size-btn${s.label === selectedSize.label ? ' active' : ''}" data-label="${s.label}" data-price="${s.price}">${s.label}</button>`
    ).join('');

    document.getElementById('product-detail').innerHTML = `
      <div class="product-detail__gallery reveal-left">
        <div class="product-detail__main-image">
          <img id="main-image" src="${product.images[0]}" alt="${product.name}">
        </div>
        <div class="product-detail__thumbs">${thumbs}</div>
      </div>
      <div class="product-detail__info reveal-right">
        <p class="product-detail__category">${product.type} · ${product.category}</p>
        <h1 class="product-detail__name">${product.name}</h1>
        <p class="product-detail__price" id="product-price">${formatPrice(selectedSize.price)}</p>
        <p class="product-detail__desc">${product.description}</p>
        <div class="product-detail__notes">
          <h4>Key Notes</h4>
          <div class="notes-list">${notes}</div>
        </div>
        <div class="product-detail__sizes">
          <h4>Select Size</h4>
          <div class="size-options">${sizes}</div>
        </div>
        <div class="product-detail__actions">
          <div class="quantity-selector">
            <button class="qty-btn" id="qty-minus">−</button>
            <span class="qty-value" id="qty-value">${quantity}</span>
            <button class="qty-btn" id="qty-plus">+</button>
          </div>
          <button class="btn btn--primary" id="add-to-bag" style="flex:1; justify-content:center;">
            Add to Bag — ${formatPrice(selectedSize.price * quantity)}
          </button>
        </div>
        <div class="product-detail__features">
          <div class="feature-row"><span class="feature-row__icon">✦</span> Complimentary gift wrapping</div>
          <div class="feature-row"><span class="feature-row__icon">✦</span> Free shipping on orders over $150</div>
          <div class="feature-row"><span class="feature-row__icon">✦</span> 30-day return policy</div>
        </div>
      </div>
    `;

    bindEvents();
  }

  function bindEvents() {
    document.querySelectorAll('.product-detail__thumb').forEach(thumb => {
      thumb.addEventListener('click', () => {
        document.querySelectorAll('.product-detail__thumb').forEach(t => t.classList.remove('active'));
        thumb.classList.add('active');
        const mainImg = document.getElementById('main-image');
        mainImg.style.opacity = '0';
        setTimeout(() => {
          mainImg.src = product.images[thumb.dataset.index];
          mainImg.style.opacity = '1';
        }, 200);
      });
    });

    document.querySelectorAll('.size-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedSize = { label: btn.dataset.label, price: parseFloat(btn.dataset.price) };
        updatePrice();
      });
    });

    document.getElementById('qty-minus').addEventListener('click', () => {
      if (quantity > 1) { quantity--; updateQty(); }
    });

    document.getElementById('qty-plus').addEventListener('click', () => {
      if (quantity < 10) { quantity++; updateQty(); }
    });

    document.getElementById('add-to-bag').addEventListener('click', () => {
      showToast(`${product.name} (${selectedSize.label}) added to bag`);
    });
  }

  function updateQty() {
    document.getElementById('qty-value').textContent = quantity;
    updatePrice();
  }

  function updatePrice() {
    document.getElementById('product-price').textContent = formatPrice(selectedSize.price);
    document.getElementById('add-to-bag').innerHTML =
      `Add to Bag — ${formatPrice(selectedSize.price * quantity)}`;
  }

  render();

  const related = PRODUCTS.filter(p => p.id !== product.id).slice(0, 3);
  if (related.length) {
    document.getElementById('related-section').style.display = 'block';
    document.getElementById('related-products').innerHTML = related.map(createProductCard).join('');
    initScrollReveal();
  }
});
