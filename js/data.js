const PRODUCTS = [
  {
    id: 'gucci-bloom',
    name: 'Gucci Bloom',
    type: 'Floral',
    category: 'women',
    price: 128,
    tag: 'Bestseller',
    description: 'A rich white floral scent inspired by the gardens of Gucci. Gucci Bloom celebrates the authenticity, vitality, and diversity of women—flourishing in a natural, expressive, and individual way.',
    notes: ['Rangoon Creeper', 'Tuberose', 'Jasmine'],
    sizes: [{ label: '30ml', price: 78 }, { label: '50ml', price: 128 }, { label: '100ml', price: 185 }],
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&q=80',
      'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&q=80',
      'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600&q=80'
    ]
  },
  {
    id: 'gucci-guilty',
    name: 'Gucci Guilty',
    type: 'Oriental Floral',
    category: 'women',
    price: 115,
    tag: 'Iconic',
    description: 'Gucci Guilty is a warm yet striking oriental floral fragrance. A provocatively glamorous scent for the bold, contemporary woman who revels in her uniqueness.',
    notes: ['Mandarin', 'Pink Pepper', 'Peach', 'Lilac', 'Patchouli'],
    sizes: [{ label: '30ml', price: 72 }, { label: '50ml', price: 115 }, { label: '90ml', price: 165 }],
    image: 'https://images.unsplash.com/photo-1595425970377-c970029bf950?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1595425970377-c970029bf950?w=600&q=80',
      'https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=600&q=80',
      'https://images.unsplash.com/photo-1615634260167-c8715ff0a866?w=600&q=80'
    ]
  },
  {
    id: 'gucci-memoire',
    name: 'Mémoire d\'Une Odeur',
    type: 'Mineral Aromatic',
    category: 'unisex',
    price: 145,
    tag: 'Exclusive',
    description: 'A universal scent that transcends gender and time. Mémoire d\'Une Odeur captures a memory of a feeling—a mineral aromatic that evokes the essence of Roman chamomile.',
    notes: ['Roman Chamomile', 'Indian Coral Jasmine', 'Musk', 'Sandalwood'],
    sizes: [{ label: '40ml', price: 95 }, { label: '60ml', price: 145 }, { label: '100ml', price: 210 }],
    image: 'https://images.unsplash.com/photo-1615634260167-c8715ff0a866?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1615634260167-c8715ff0a866?w=600&q=80',
      'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&q=80',
      'https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&q=80'
    ]
  },
  {
    id: 'gucci-flora',
    name: 'Gucci Flora Gorgeous',
    type: 'Floral Fruity',
    category: 'women',
    price: 108,
    tag: 'New',
    description: 'Gucci Flora Gorgeous Gardenia is a joyful floral fragrance celebrating the gardenia flower. A luminous and sparkling scent that captures the essence of spring.',
    notes: ['Gardenia', 'Jasmine', 'Pear Blossom', 'Brown Sugar'],
    sizes: [{ label: '30ml', price: 68 }, { label: '50ml', price: 108 }, { label: '100ml', price: 155 }],
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&q=80',
      'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600&q=80',
      'https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&q=80'
    ]
  },
  {
    id: 'gucci-guilty-pour-homme',
    name: 'Gucci Guilty Pour Homme',
    type: 'Aromatic Fougère',
    category: 'men',
    price: 110,
    tag: null,
    description: 'Gucci Guilty Pour Homme is a bold, charismatic fragrance for the modern man. A fresh yet sensual blend that embodies confidence and allure.',
    notes: ['Italian Lemon', 'Lavender', 'Orange Blossom', 'Cedarwood', 'Patchouli'],
    sizes: [{ label: '50ml', price: 80 }, { label: '90ml', price: 110 }, { label: '150ml', price: 145 }],
    image: 'https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=600&q=80',
      'https://images.unsplash.com/photo-1595425970377-c970029bf950?w=600&q=80',
      'https://images.unsplash.com/photo-1615634260167-c8715ff0a866?w=600&q=80'
    ]
  },
  {
    id: 'gucci-bamboo',
    name: 'Gucci Bamboo',
    type: 'Floral Woody',
    category: 'women',
    price: 98,
    tag: null,
    description: 'Gucci Bamboo is a rich floral-woody fragrance that captures the multifaceted femininity of the Gucci woman. Strong, graceful, and feminine.',
    notes: ['Bergamot', 'Casablanca Lily', 'Orange Blossom', 'Sandalwood', 'Amber'],
    sizes: [{ label: '30ml', price: 62 }, { label: '50ml', price: 98 }, { label: '75ml', price: 130 }],
    image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600&q=80',
      'https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&q=80',
      'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&q=80'
    ]
  }
];

function getProductById(id) {
  return PRODUCTS.find(p => p.id === id);
}

function formatPrice(amount) {
  return `$${amount.toFixed(0)}`;
}

function createProductCard(product, index) {
  const stagger = (index % 6) + 1;
  const tagHtml = product.tag
    ? `<span class="product-card__tag">${product.tag}</span>`
    : '';

  return `
    <article class="product-card reveal stagger-${stagger}" data-category="${product.category}" data-id="${product.id}">
      <div class="product-card__image">
        ${tagHtml}
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <div class="product-card__overlay">
          <a href="product.html?id=${product.id}" class="product-card__quick">View Details</a>
        </div>
      </div>
      <div class="product-card__info">
        <h3 class="product-card__name">${product.name}</h3>
        <p class="product-card__type">${product.type}</p>
        <p class="product-card__price">${formatPrice(product.price)}</p>
      </div>
    </article>
  `;
}
