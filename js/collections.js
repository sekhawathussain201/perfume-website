document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('collections-grid');
  const filterBtns = document.querySelectorAll('.filter-btn');
  if (!grid) return;

  grid.innerHTML = PRODUCTS.map(createProductCard).join('');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      const cards = grid.querySelectorAll('.product-card');

      cards.forEach(card => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden', !match);
      });

      setTimeout(() => {
        grid.querySelectorAll('.product-card:not(.hidden)').forEach((card, i) => {
          card.classList.remove('visible');
          card.style.transitionDelay = `${i * 0.08}s`;
          requestAnimationFrame(() => card.classList.add('visible'));
        });
      }, 50);
    });
  });

  initScrollReveal();
});
