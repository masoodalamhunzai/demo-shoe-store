/* ==========================================================================
   SOLEVERSE — Wishlist Page Controller
   Move to Cart with Color & Size Selection, Remove & Persistent Sync
   ========================================================================== */
(function (window) {
  'use strict';

  const Soleverse = (window.Soleverse = window.Soleverse || {});
  Soleverse.pages = Soleverse.pages || {};

  const WishlistPage = {
    init() {
      const root = document.getElementById('wishlist-page-root');
      if (!root) return;

      this.render();
      this.renderSuggestions();
      this.bindEvents(root);

      window.addEventListener('soleverse:wishlist-updated', () => {
        this.render();
      });
    },

    render() {
      const root = document.getElementById('wishlist-page-root');
      if (!root) return;

      const products = Soleverse.services.wishlist.getProducts();
      const esc = Soleverse.utils.escapeHtml;
      const fmt = Soleverse.utils.formatCurrency;
      const icon = Soleverse.icons.get.bind(Soleverse.icons);

      const countSubtitle = document.getElementById('wishlist-header-count');
      if (countSubtitle) {
        countSubtitle.textContent = `${products.length} saved style${products.length === 1 ? '' : 's'}`;
      }

      if (products.length === 0) {
        root.innerHTML = `
          <div style="padding-block:var(--space-10);">
            <div class="empty-state">
              <div class="empty-state-icon">${icon('heart', 32)}</div>
              <h2>Your Wishlist Is Empty</h2>
              <p>Tap the heart icon on any footwear card to curate your personal edit of sneakers, runners, and leather icons.</p>
              <a href="shop.html" class="btn btn-primary">Discover Footwear</a>
            </div>
          </div>
        `;
        return;
      }

      root.innerHTML = `
        <div style="display:flex;justify-content:flex-end;margin-bottom:var(--space-5);">
          <button type="button" class="btn btn-outline btn-sm" id="clear-wishlist-btn">Clear Wishlist</button>
        </div>

        <div class="product-grid">
          ${products
            .map(
              (p) => `
            <article class="product-card" data-wish-item="${esc(p.id)}">
              <div class="product-card-media">
                <a href="product.html?slug=${encodeURIComponent(p.slug)}" class="product-card-img-link">
                  <img
                    src="${esc(p.images[0])}"
                    alt="${esc(p.name)}"
                    class="product-card-img"
                    width="600"
                    height="645"
                    onerror="this.onerror=null;this.src='${Soleverse.data.FALLBACK_IMAGE}'"
                  />
                </a>
                <div class="product-card-top-actions">
                  <button
                    type="button"
                    class="card-circle-btn"
                    data-wish-remove="${esc(p.id)}"
                    aria-label="Remove ${esc(p.name)} from wishlist"
                  >
                    ${icon('trash', 16)}
                  </button>
                </div>
              </div>

              <div class="product-card-body">
                <div class="product-card-meta-row">
                  <span>${esc(p.brand)}</span>
                  <span>&#9733; ${p.rating.toFixed(1)}</span>
                </div>
                <h3 class="product-card-title">
                  <a href="product.html?slug=${encodeURIComponent(p.slug)}">${esc(p.name)}</a>
                </h3>
                <div class="product-card-price-row">
                  <span class="price-current">${fmt(p.priceCents)}</span>
                  ${
                    p.originalPriceCents > p.priceCents
                      ? `<span class="price-original">${fmt(p.originalPriceCents)}</span>`
                      : ''
                  }
                </div>

                <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.4rem;margin-top:0.5rem;">
                  <select class="price-mini-input" data-wish-color="${esc(p.id)}" aria-label="Select color for ${esc(
                p.name
              )}">
                    ${p.colors
                      .map((c) => `<option value="${esc(c.name)}">${esc(c.name)}</option>`)
                      .join('')}
                  </select>
                  <select class="price-mini-input" data-wish-size="${esc(p.id)}" aria-label="Select US size for ${esc(
                p.name
              )}">
                    <option value="">US Size...</option>
                    ${p.sizes
                      .map((sz) => `<option value="${esc(sz)}">US ${esc(sz)}</option>`)
                      .join('')}
                  </select>
                </div>

                <button
                  type="button"
                  class="btn btn-primary btn-sm btn-block"
                  style="margin-top:0.65rem;"
                  data-wish-move-cart="${esc(p.id)}"
                >
                  Move to Cart
                </button>
              </div>
            </article>
          `
            )
            .join('')}
        </div>
      `;
    },

    bindEvents(root) {
      root.addEventListener('click', (e) => {
        const rem = e.target.closest('[data-wish-remove]');
        if (rem) {
          const id = rem.getAttribute('data-wish-remove');
          Soleverse.services.wishlist.remove(id);
          Soleverse.components.toast.show('Product removed from wishlist.');
          return;
        }

        if (e.target.closest('#clear-wishlist-btn')) {
          Soleverse.services.wishlist.clear();
          Soleverse.components.toast.show('Wishlist cleared.');
          return;
        }

        const moveBtn = e.target.closest('[data-wish-move-cart]');
        if (moveBtn) {
          const id = moveBtn.getAttribute('data-wish-move-cart');
          const card = moveBtn.closest('[data-wish-item]');
          const colorSel = card && card.querySelector(`[data-wish-color="${id}"]`);
          const sizeSel = card && card.querySelector(`[data-wish-size="${id}"]`);
          const color = colorSel ? colorSel.value : '';
          const size = sizeSel ? sizeSel.value : '';

          const res = Soleverse.services.cart.addItem({
            productId: id,
            color,
            size,
            quantity: 1
          });

          if (!res.ok) {
            if (sizeSel && !size) sizeSel.focus();
            Soleverse.components.toast.show(res.message, 'error');
            return;
          }

          Soleverse.services.wishlist.remove(id);
          Soleverse.components.toast.show('Moved from wishlist to cart!', 'success');
        }
      });
    },

    renderSuggestions() {
      const grid = document.getElementById('wishlist-suggested-grid');
      if (!grid) return;
      const picks = Soleverse.data.PRODUCTS.filter((p) => p.bestSeller).slice(0, 4);
      grid.innerHTML = Soleverse.components.productCard.renderGrid(picks);
    }
  };

  Soleverse.pages.wishlist = WishlistPage;
})(window);
