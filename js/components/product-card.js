/* ==========================================================================
   SOLEVERSE — Reusable Product Card, Quick View Modal & Size Guide Modal
   ========================================================================== */
(function (window) {
  'use strict';

  const Soleverse = (window.Soleverse = window.Soleverse || {});
  Soleverse.components = Soleverse.components || {};

  const ProductCardComponent = {
    render(product, options = {}) {
      const esc = Soleverse.utils.escapeHtml;
      const fmt = Soleverse.utils.formatCurrency;
      const icon = Soleverse.icons.get.bind(Soleverse.icons);
      const isWishlisted = Soleverse.services.wishlist.has(product.id);
      const defaultColor = product.colors[0] || { name: 'Default', hex: '#171717', imageIndex: 0 };
      const primaryImg = product.images[defaultColor.imageIndex || 0] || product.images[0];
      const loadingAttr = options.eager ? 'eager' : 'lazy';

      return `
        <article
          class="product-card"
          data-product-card="${esc(product.id)}"
          data-selected-color="${esc(defaultColor.name)}"
        >
          <div class="product-card-media">
            <a
              href="product.html?slug=${encodeURIComponent(product.slug)}"
              class="product-card-img-link"
              aria-label="View ${esc(product.name)}"
            >
              <img
                src="${esc(primaryImg)}"
                alt="${esc(product.name)} in ${esc(defaultColor.name)} by ${esc(product.brand)}"
                class="product-card-img"
                width="600"
                height="645"
                loading="${loadingAttr}"
                onerror="this.onerror=null;this.src='${Soleverse.data.FALLBACK_IMAGE}'"
              />
            </a>

            <div class="product-card-badges">
              ${product.newArrival ? '<span class="badge badge-new">New</span>' : ''}
              ${
                product.discount > 0
                  ? `<span class="badge badge-sale">-${product.discount}%</span>`
                  : ''
              }
            </div>

            <div class="product-card-top-actions">
              <button
                type="button"
                class="card-circle-btn ${isWishlisted ? 'is-wishlisted' : ''}"
                data-wishlist-toggle="${esc(product.id)}"
                aria-label="${isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}"
                aria-pressed="${isWishlisted ? 'true' : 'false'}"
              >
                ${icon('heart', 17)}
              </button>
              <button
                type="button"
                class="card-circle-btn"
                data-quick-view="${esc(product.id)}"
                aria-label="Quick view ${esc(product.name)}"
              >
                ${icon('eye', 17)}
              </button>
            </div>

            <!-- Inline Quick-Add Size Selector Tray -->
            <div class="card-quick-size-tray" data-size-tray="${esc(product.id)}" aria-label="Select shoe size">
              <div class="quick-size-header">
                <span>Select US Size</span>
                <button type="button" data-close-size-tray aria-label="Close size picker">
                  ${icon('x', 14)}
                </button>
              </div>
              <div class="quick-size-pills">
                ${product.sizes
                  .map(
                    (sz) => `
                  <button
                    type="button"
                    class="quick-size-pill"
                    data-card-add-size="${esc(sz)}"
                    data-product-id="${esc(product.id)}"
                  >${esc(sz)}</button>
                `
                  )
                  .join('')}
              </div>
            </div>
          </div>

          <div class="product-card-body">
            <div class="product-card-meta-row">
              <span>${esc(product.brand)} &bull; ${esc(product.category)}</span>
              <span class="product-card-rating" aria-label="Rated ${product.rating} out of 5 from ${
        product.reviewCount
      } reviews">
                <span class="star-icon" aria-hidden="true">&#9733;</span>
                ${product.rating.toFixed(1)}
                <span style="color:var(--color-muted);font-weight:400;">(${product.reviewCount})</span>
              </span>
            </div>

            <h3 class="product-card-title">
              <a href="product.html?slug=${encodeURIComponent(product.slug)}">${esc(product.name)}</a>
            </h3>

            <div class="product-card-price-row">
              <span class="price-current">${fmt(product.priceCents)}</span>
              ${
                product.originalPriceCents > product.priceCents
                  ? `<span class="price-original">${fmt(product.originalPriceCents)}</span>
                     <span class="price-discount-tag">Save ${product.discount}%</span>`
                  : ''
              }
            </div>

            <div class="card-swatches" role="group" aria-label="Available colors">
              ${product.colors
                .map(
                  (c, idx) => `
                <button
                  type="button"
                  class="color-dot ${idx === 0 ? 'is-selected' : ''}"
                  style="background-color:${esc(c.hex)};"
                  title="${esc(c.name)}"
                  aria-label="Select color ${esc(c.name)}"
                  data-card-swatch="${esc(c.name)}"
                  data-swatch-img="${esc(product.images[c.imageIndex || 0] || product.images[0])}"
                ></button>
              `
                )
                .join('')}
            </div>

            <div class="product-card-actions">
              <button
                type="button"
                class="btn btn-primary card-btn-quick-add"
                data-open-size-tray="${esc(product.id)}"
              >
                Quick Add
              </button>
              <a
                href="product.html?slug=${encodeURIComponent(product.slug)}"
                class="card-btn-details"
              >
                Details
              </a>
            </div>
          </div>
        </article>
      `;
    },

    renderGrid(products, emptyMessage = 'No products found.') {
      if (!products || products.length === 0) {
        return `
          <div class="empty-state" style="grid-column:1 / -1;">
            <h3>${Soleverse.utils.escapeHtml(emptyMessage)}</h3>
            <p>Try adjusting your search or filter selections to discover more styles.</p>
          </div>
        `;
      }
      return products.map((p, idx) => this.render(p, { eager: idx < 4 })).join('');
    }
  };

  /* Shared Modals Manager (Quick View & Size Guide) */
  const ModalsManager = {
    ensureContainers() {
      if (!document.getElementById('quick-view-modal')) {
        const wrap = document.createElement('div');
        wrap.innerHTML = `
          <div class="modal" id="quick-view-modal" role="dialog" aria-modal="true" aria-label="Product quick view">
            <div class="modal-dialog">
              <button type="button" class="modal-close" data-close-modal aria-label="Close quick view">
                ${Soleverse.icons.get('x', 20)}
              </button>
              <div id="quick-view-body"></div>
            </div>
          </div>

          <div class="modal" id="size-guide-modal" role="dialog" aria-modal="true" aria-labelledby="size-guide-title">
            <div class="modal-dialog modal-dialog-narrow">
              <button type="button" class="modal-close" data-close-modal aria-label="Close size guide">
                ${Soleverse.icons.get('x', 20)}
              </button>
              <div class="quick-view-content">
                <div>
                  <span class="eyebrow">Fit &amp; Measurement</span>
                  <h2 id="size-guide-title" style="font-size:var(--text-xl);">SOLEVERSE International Size Guide</h2>
                  <p style="font-size:var(--text-sm);color:var(--color-muted-accessible);margin-top:0.35rem;">
                    Measure your foot heel-to-toe while standing at the end of the day. If between sizes, choose the larger half-size.
                  </p>
                </div>
                <div style="overflow-x:auto;">
                  <table class="size-guide-table">
                    <thead>
                      <tr>
                        <th>US Men</th>
                        <th>US Women</th>
                        <th>UK</th>
                        <th>EU</th>
                        <th>Foot Length (cm)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr><td>6</td><td>7.5</td><td>5.5</td><td>38.5</td><td>24.0 cm</td></tr>
                      <tr><td>7</td><td>8.5</td><td>6</td><td>40</td><td>25.0 cm</td></tr>
                      <tr><td>8</td><td>9.5</td><td>7</td><td>41</td><td>26.0 cm</td></tr>
                      <tr><td>8.5</td><td>10</td><td>7.5</td><td>42</td><td>26.5 cm</td></tr>
                      <tr><td>9</td><td>10.5</td><td>8</td><td>42.5</td><td>27.0 cm</td></tr>
                      <tr><td>9.5</td><td>11</td><td>8.5</td><td>43</td><td>27.5 cm</td></tr>
                      <tr><td>10</td><td>11.5</td><td>9</td><td>44</td><td>28.0 cm</td></tr>
                      <tr><td>11</td><td>12.5</td><td>10</td><td>45</td><td>29.0 cm</td></tr>
                      <tr><td>12</td><td>—</td><td>11</td><td>46</td><td>30.0 cm</td></tr>
                      <tr><td>13</td><td>—</td><td>12</td><td>47.5</td><td>31.0 cm</td></tr>
                    </tbody>
                  </table>
                </div>
                <p style="font-size:var(--text-xs);color:var(--color-muted-accessible);">
                  Kids Youth Sizing (1Y–6Y): 1Y = 20.0 cm (EU 32) &bull; 2Y = 21.0 cm (EU 33.5) &bull; 3Y = 22.0 cm (EU 35) &bull; 4Y = 22.8 cm (EU 36) &bull; 5Y = 23.5 cm (EU 37.5) &bull; 6Y = 24.2 cm (EU 38.5).
                </p>
              </div>
            </div>
          </div>
        `;
        document.body.appendChild(wrap);

        // Backdrop click outside dialog
        ['quick-view-modal', 'size-guide-modal'].forEach((id) => {
          const el = document.getElementById(id);
          el.addEventListener('click', (e) => {
            if (e.target === el) this.closeAll();
          });
        });
      }
    },

    openQuickView(productId) {
      this.ensureContainers();
      const product = Soleverse.data.getProductById(productId);
      if (!product) return;

      const modal = document.getElementById('quick-view-modal');
      const body = document.getElementById('quick-view-body');
      const backdrop = document.getElementById('global-backdrop');
      const esc = Soleverse.utils.escapeHtml;
      const fmt = Soleverse.utils.formatCurrency;

      let selectedColor = product.colors[0].name;
      let selectedSize = '';

      const renderContent = () => {
        const colorObj =
          product.colors.find((c) => c.name === selectedColor) || product.colors[0];
        const imgSrc = product.images[colorObj.imageIndex || 0] || product.images[0];

        body.innerHTML = `
          <div class="quick-view-grid">
            <div class="quick-view-media">
              <img
                src="${esc(imgSrc)}"
                alt="${esc(product.name)}"
                onerror="this.onerror=null;this.src='${Soleverse.data.FALLBACK_IMAGE}'"
              />
            </div>
            <div class="quick-view-content">
              <div>
                <div style="font-size:var(--text-xs);text-transform:uppercase;letter-spacing:0.08em;color:var(--color-muted-accessible);font-weight:700;">
                  ${esc(product.brand)} &bull; ${esc(product.category)}
                </div>
                <h2 style="font-size:var(--text-xl);margin-top:0.25rem;">${esc(product.name)}</h2>
                <div style="display:flex;align-items:center;gap:0.75rem;margin-top:0.5rem;">
                  <span class="price-current" style="font-size:1.4rem;">${fmt(product.priceCents)}</span>
                  ${
                    product.originalPriceCents > product.priceCents
                      ? `<span class="price-original">${fmt(product.originalPriceCents)}</span>
                         <span class="badge badge-sale">-${product.discount}%</span>`
                      : ''
                  }
                </div>
              </div>

              <p style="font-size:var(--text-sm);color:var(--color-muted-accessible);line-height:1.6;">
                ${esc(product.description)}
              </p>

              <div>
                <div class="pdp-option-header">
                  <span>Color: <strong>${esc(selectedColor)}</strong></span>
                </div>
                <div class="pdp-color-list">
                  ${product.colors
                    .map(
                      (c) => `
                    <button
                      type="button"
                      class="pdp-color-swatch ${c.name === selectedColor ? 'is-active' : ''}"
                      style="background-color:${esc(c.hex)};"
                      data-qv-color="${esc(c.name)}"
                      aria-label="Color ${esc(c.name)}"
                    ></button>
                  `
                    )
                    .join('')}
                </div>
              </div>

              <div>
                <div class="pdp-option-header">
                  <span>Select US Size</span>
                  <button type="button" class="cart-text-btn" data-open-size-guide>Size Guide</button>
                </div>
                <div class="pdp-size-grid">
                  ${product.sizes
                    .map(
                      (sz) => `
                    <button
                      type="button"
                      class="pdp-size-btn ${sz === selectedSize ? 'is-active' : ''}"
                      data-qv-size="${esc(sz)}"
                    >${esc(sz)}</button>
                  `
                    )
                    .join('')}
                </div>
                <div class="pdp-validation-msg" id="qv-error-msg" aria-live="polite"></div>
              </div>

              <div style="display:grid;grid-template-columns:1fr auto;gap:0.75rem;margin-top:auto;">
                <button type="button" class="btn btn-primary" id="qv-add-btn">Add to Bag</button>
                <a href="product.html?slug=${encodeURIComponent(
                  product.slug
                )}" class="btn btn-outline">Full Details</a>
              </div>
            </div>
          </div>
        `;

        body.querySelectorAll('[data-qv-color]').forEach((btn) => {
          btn.addEventListener('click', () => {
            selectedColor = btn.getAttribute('data-qv-color');
            renderContent();
          });
        });

        body.querySelectorAll('[data-qv-size]').forEach((btn) => {
          btn.addEventListener('click', () => {
            selectedSize = btn.getAttribute('data-qv-size');
            renderContent();
          });
        });

        const addBtn = document.getElementById('qv-add-btn');
        if (addBtn) {
          addBtn.addEventListener('click', () => {
            const res = Soleverse.services.cart.addItem({
              productId: product.id,
              color: selectedColor,
              size: selectedSize,
              quantity: 1
            });
            if (!res.ok) {
              const errEl = document.getElementById('qv-error-msg');
              if (errEl) errEl.textContent = res.message;
              Soleverse.components.toast.show(res.message, 'error');
              return;
            }
            this.closeAll();
            Soleverse.components.toast.show(res.message, 'success');
          });
        }
      };

      renderContent();
      modal.classList.add('is-open');
      if (backdrop) backdrop.classList.add('is-open');
      document.body.classList.add('modal-open');
    },

    openSizeGuide() {
      this.ensureContainers();
      const qv = document.getElementById('quick-view-modal');
      if (qv) qv.classList.remove('is-open');
      const modal = document.getElementById('size-guide-modal');
      const backdrop = document.getElementById('global-backdrop');
      modal.classList.add('is-open');
      if (backdrop) backdrop.classList.add('is-open');
      document.body.classList.add('modal-open');
    },

    closeAll() {
      ['quick-view-modal', 'size-guide-modal'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.classList.remove('is-open');
      });
      const backdrop = document.getElementById('global-backdrop');
      if (backdrop) backdrop.classList.remove('is-open');
      document.body.classList.remove('modal-open');
    }
  };

  /* Global Delegated Interactions for Product Cards & Modals */
  const initGlobalCardDelegation = () => {
    document.addEventListener('click', (e) => {
      // 1. Close modal trigger
      if (e.target.closest('[data-close-modal]')) {
        ModalsManager.closeAll();
        return;
      }

      // 2. Open Size Guide trigger
      if (e.target.closest('[data-open-size-guide]')) {
        e.preventDefault();
        ModalsManager.openSizeGuide();
        return;
      }

      // 3. Wishlist toggle on any card
      const wishBtn = e.target.closest('[data-wishlist-toggle]');
      if (wishBtn) {
        e.preventDefault();
        const pid = wishBtn.getAttribute('data-wishlist-toggle');
        const res = Soleverse.services.wishlist.toggle(pid);
        // Sync all matching card buttons on current page
        document.querySelectorAll(`[data-wishlist-toggle="${pid}"]`).forEach((btn) => {
          btn.classList.toggle('is-wishlisted', res.active);
          btn.setAttribute('aria-pressed', String(res.active));
          btn.classList.remove('heart-pop');
          void btn.offsetWidth;
          btn.classList.add('heart-pop');
        });
        Soleverse.components.toast.show(res.message, res.active ? 'success' : 'info');
        return;
      }

      // 4. Quick View trigger
      const qvBtn = e.target.closest('[data-quick-view]');
      if (qvBtn) {
        e.preventDefault();
        ModalsManager.openQuickView(qvBtn.getAttribute('data-quick-view'));
        return;
      }

      // 5. Color swatch click on product card
      const swatch = e.target.closest('[data-card-swatch]');
      if (swatch) {
        const card = swatch.closest('[data-product-card]');
        if (!card) return;
        const colorName = swatch.getAttribute('data-card-swatch');
        const imgUrl = swatch.getAttribute('data-swatch-img');
        card.setAttribute('data-selected-color', colorName);
        card.querySelectorAll('[data-card-swatch]').forEach((s) => s.classList.remove('is-selected'));
        swatch.classList.add('is-selected');
        const img = card.querySelector('.product-card-img');
        if (img && imgUrl) img.src = imgUrl;
        return;
      }

      // 6. Open inline Quick-Add size tray
      const openTrayBtn = e.target.closest('[data-open-size-tray]');
      if (openTrayBtn) {
        const card = openTrayBtn.closest('[data-product-card]');
        if (!card) return;
        // Close any other open trays first
        document.querySelectorAll('.card-quick-size-tray.is-open').forEach((t) =>
          t.classList.remove('is-open')
        );
        const tray = card.querySelector('.card-quick-size-tray');
        if (tray) tray.classList.add('is-open');
        return;
      }

      // 7. Close inline size tray
      if (e.target.closest('[data-close-size-tray]')) {
        const tray = e.target.closest('.card-quick-size-tray');
        if (tray) tray.classList.remove('is-open');
        return;
      }

      // 8. Pick size in Quick-Add tray -> add to cart!
      const sizePill = e.target.closest('[data-card-add-size]');
      if (sizePill) {
        const pid = sizePill.getAttribute('data-product-id');
        const size = sizePill.getAttribute('data-card-add-size');
        const card = sizePill.closest('[data-product-card]');
        const color = card ? card.getAttribute('data-selected-color') : null;
        const product = Soleverse.data.getProductById(pid);
        const chosenColor = color || (product && product.colors[0].name);

        const res = Soleverse.services.cart.addItem({
          productId: pid,
          color: chosenColor,
          size,
          quantity: 1
        });

        const tray = sizePill.closest('.card-quick-size-tray');
        if (tray) tray.classList.remove('is-open');

        if (res.ok) {
          Soleverse.components.toast.show(res.message, 'success');
          const addBtn = card && card.querySelector('[data-open-size-tray]');
          if (addBtn) {
            const orig = addBtn.textContent;
            addBtn.textContent = 'Added ✓';
            window.setTimeout(() => {
              addBtn.textContent = orig;
            }, 1300);
          }
        } else {
          Soleverse.components.toast.show(res.message, 'error');
        }
        return;
      }

      // Close open quick-size trays when clicking outside cards
      if (!e.target.closest('.card-quick-size-tray')) {
        document.querySelectorAll('.card-quick-size-tray.is-open').forEach((t) =>
          t.classList.remove('is-open')
        );
      }
    });
  };

  Soleverse.components.productCard = ProductCardComponent;
  Soleverse.components.modals = ModalsManager;
  Soleverse.components.initGlobalCardDelegation = initGlobalCardDelegation;
})(window);
