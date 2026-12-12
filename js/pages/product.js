/* ==========================================================================
   SOLEVERSE — Product Details Page (PDP) Controller
   Gallery Zoom, Color/Size Switching, Validation, Buy Now, Reviews & JSON-LD
   ========================================================================== */
(function (window) {
  'use strict';

  const Soleverse = (window.Soleverse = window.Soleverse || {});
  Soleverse.pages = Soleverse.pages || {};

  const ProductPage = {
    product: null,
    selectedColor: '',
    selectedSize: '',
    activeImageIndex: 0,
    quantity: 1,

    init() {
      const root = document.getElementById('pdp-root');
      if (!root) return;

      const params = new URLSearchParams(window.location.search);
      const slug = params.get('slug');
      const id = params.get('id');

      let found = null;
      if (slug) {
        found = Soleverse.data.getProductBySlug(slug);
      } else if (id) {
        found = Soleverse.data.getProductById(id);
      } else {
        // Default showcase product when opening product.html directly
        found = Soleverse.data.PRODUCTS[0];
      }

      if (!found) {
        root.innerHTML = `
          <div class="container section">
            <div class="empty-state">
              <h2>Product Not Found</h2>
              <p>The footwear style you requested may have been archived or moved.</p>
              <a href="shop.html" class="btn btn-primary">Explore All Footwear</a>
            </div>
          </div>
        `;
        return;
      }

      this.product = found;
      this.selectedColor = found.colors[0].name;
      this.activeImageIndex = found.colors[0].imageIndex || 0;
      this.selectedSize = '';
      this.quantity = 1;

      Soleverse.services.storage.addRecentlyViewed(found.id);
      this.updatePageMetadataAndSchema(found);
      this.render();
      this.renderRelatedAndRecent();
    },

    updatePageMetadataAndSchema(p) {
      document.title = `${p.name} | ${p.brand} — SOLEVERSE`;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', p.description);

      // Inject accurate Product & BreadcrumbList JSON-LD without fabricated availability/review claims
      const existingLd = document.getElementById('dynamic-product-jsonld');
      if (existingLd) existingLd.remove();

      const schema = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: 'https://soleverse.example/index.html'
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: p.category,
                item: `https://soleverse.example/shop.html?category=${encodeURIComponent(p.category)}`
              },
              {
                '@type': 'ListItem',
                position: 3,
                name: p.name,
                item: `https://soleverse.example/product.html?slug=${encodeURIComponent(p.slug)}`
              }
            ]
          },
          {
            '@type': 'Product',
            name: p.name,
            sku: p.id.toUpperCase(),
            description: p.description,
            image: p.images,
            brand: {
              '@type': 'Brand',
              name: p.brand
            },
            category: p.category,
            color: p.colors.map((c) => c.name).join(', '),
            offers: {
              '@type': 'Offer',
              priceCurrency: 'USD',
              price: (p.priceCents / 100).toFixed(2)
            }
          }
        ]
      };

      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = 'dynamic-product-jsonld';
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    },

    getCombinedReviews() {
      const storage = Soleverse.services.storage;
      const allCustom = storage.get(storage.KEYS.CUSTOM_REVIEWS, {});
      const prodCustom = Array.isArray(allCustom[this.product.id]) ? allCustom[this.product.id] : [];
      return [...prodCustom, ...Soleverse.data.DEFAULT_REVIEWS];
    },

    render() {
      const root = document.getElementById('pdp-root');
      if (!root || !this.product) return;
      const p = this.product;
      const esc = Soleverse.utils.escapeHtml;
      const fmt = Soleverse.utils.formatCurrency;
      const icon = Soleverse.icons.get.bind(Soleverse.icons);
      const isWishlisted = Soleverse.services.wishlist.has(p.id);
      const mainImg = p.images[this.activeImageIndex] || p.images[0];
      const reviews = this.getCombinedReviews();

      root.innerHTML = `
        <div class="container" style="padding-top:var(--space-6);">
          <nav class="breadcrumbs" aria-label="Breadcrumb">
            <a href="index.html">Home</a>
            <span class="breadcrumb-sep">/</span>
            <a href="shop.html">Shop</a>
            <span class="breadcrumb-sep">/</span>
            <a href="shop.html?category=${encodeURIComponent(p.category)}">${esc(p.category)}</a>
            <span class="breadcrumb-sep">/</span>
            <span aria-current="page">${esc(p.name)}</span>
          </nav>

          <div class="pdp-grid">
            <!-- Left: Gallery -->
            <div class="pdp-gallery">
              <div class="pdp-main-stage" id="pdp-zoom-stage" tabindex="0" role="button" aria-label="Toggle product image zoom">
                <img
                  src="${esc(mainImg)}"
                  alt="${esc(p.name)} in ${esc(this.selectedColor)}"
                  class="pdp-main-img"
                  id="pdp-main-img"
                  width="900"
                  height="900"
                  onerror="this.onerror=null;this.src='${Soleverse.data.FALLBACK_IMAGE}'"
                />
                <span class="pdp-zoom-hint">${icon('zoomIn', 14)} Click to Zoom</span>
              </div>

              <div class="pdp-thumbs" role="list" aria-label="Product angles">
                ${p.images
                  .map(
                    (img, idx) => `
                  <button
                    type="button"
                    class="pdp-thumb-btn ${idx === this.activeImageIndex ? 'is-active' : ''}"
                    data-pdp-thumb="${idx}"
                    aria-label="View angle ${idx + 1}"
                  >
                    <img
                      src="${esc(img)}"
                      alt="${esc(p.name)} view ${idx + 1}"
                      width="180"
                      height="180"
                      onerror="this.onerror=null;this.src='${Soleverse.data.FALLBACK_IMAGE}'"
                    />
                  </button>
                `
                  )
                  .join('')}
              </div>
            </div>

            <!-- Right: Product Info & Purchase Controls -->
            <div class="pdp-info">
              <div>
                <div class="pdp-brand-row">
                  <span class="eyebrow" style="margin-bottom:0;">${esc(p.brand)} &bull; ${esc(p.gender)}</span>
                  <span class="badge ${p.stock <= 10 ? 'badge-low' : 'badge-stock'}">
                    ${p.stock <= 10 ? `Low Stock: Only ${p.stock} Left` : `In Stock (${p.stock} Ready)`}
                  </span>
                </div>
                <h1 class="pdp-title" style="margin-top:0.5rem;">${esc(p.name)}</h1>

                <div class="pdp-rating-row" style="margin-top:0.5rem;">
                  <span style="color:#D99B26;letter-spacing:1px;" aria-hidden="true">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
                  <strong>${p.rating.toFixed(1)}</strong>
                  <a href="#pdp-tabs-anchor" id="jump-to-reviews-link" style="color:var(--color-muted-accessible);text-decoration:underline;">
                    (${p.reviewCount + (reviews.length - 3)} Reviews)
                  </a>
                  <span style="color:var(--color-muted);">|</span>
                  <span style="color:var(--color-muted-accessible);">SKU: ${esc(p.id.toUpperCase())}</span>
                </div>
              </div>

              <div class="pdp-price-block">
                <span class="pdp-price-current">${fmt(p.priceCents)}</span>
                ${
                  p.originalPriceCents > p.priceCents
                    ? `<span class="price-original" style="font-size:1.15rem;">${fmt(p.originalPriceCents)}</span>
                       <span class="badge badge-sale">Save ${p.discount}%</span>`
                    : ''
                }
              </div>

              <p style="color:var(--color-text);line-height:1.7;">${esc(p.description)}</p>

              <!-- Color Selector -->
              <div>
                <div class="pdp-option-header">
                  <span>Selected Color: <strong>${esc(this.selectedColor)}</strong></span>
                </div>
                <div class="pdp-color-list" role="radiogroup" aria-label="Choose shoe color">
                  ${p.colors
                    .map(
                      (c) => `
                    <button
                      type="button"
                      class="pdp-color-swatch ${c.name === this.selectedColor ? 'is-active' : ''}"
                      style="background-color:${esc(c.hex)};"
                      data-pdp-color="${esc(c.name)}"
                      data-img-idx="${c.imageIndex || 0}"
                      title="${esc(c.name)}"
                      aria-label="Color ${esc(c.name)}"
                      aria-checked="${c.name === this.selectedColor ? 'true' : 'false'}"
                      role="radio"
                    ></button>
                  `
                    )
                    .join('')}
                </div>
              </div>

              <!-- Size Selector -->
              <div>
                <div class="pdp-option-header">
                  <span>Select US Size ${
                    this.selectedSize ? `: <strong>US ${esc(this.selectedSize)}</strong>` : '<span style="color:var(--color-error)">*</span>'
                  }</span>
                  <button type="button" class="cart-text-btn" data-open-size-guide style="display:inline-flex;align-items:center;gap:4px;">
                    ${icon('ruler', 15)} Size Guide
                  </button>
                </div>
                <div class="pdp-size-grid" role="radiogroup" aria-label="Choose US shoe size">
                  ${p.sizes
                    .map(
                      (sz) => `
                    <button
                      type="button"
                      class="pdp-size-btn ${sz === this.selectedSize ? 'is-active' : ''}"
                      data-pdp-size="${esc(sz)}"
                      role="radio"
                      aria-checked="${sz === this.selectedSize ? 'true' : 'false'}"
                    >${esc(sz)}</button>
                  `
                    )
                    .join('')}
                </div>
              </div>

              <!-- Quantity Selector -->
              <div style="display:flex;align-items:center;gap:1.25rem;flex-wrap:wrap;">
                <div>
                  <span class="form-label" style="display:block;margin-bottom:0.35rem;">Quantity</span>
                  <div class="qty-stepper" style="height:46px;">
                    <button type="button" class="qty-btn" id="pdp-qty-dec" aria-label="Decrease quantity">&minus;</button>
                    <span class="qty-value" id="pdp-qty-val" style="min-width:44px;">${this.quantity}</span>
                    <button type="button" class="qty-btn" id="pdp-qty-inc" aria-label="Increase quantity">+</button>
                  </div>
                </div>
                <div style="font-size:var(--text-xs);color:var(--color-muted-accessible);padding-top:1.1rem;">
                  Max ${p.stock} pairs available per customer
                </div>
              </div>

              <div class="pdp-validation-msg" id="pdp-validation-msg" role="alert" aria-live="polite"></div>

              <!-- Primary Actions -->
              <div class="pdp-cta-group">
                <div class="pdp-primary-actions" style="flex:1.4;">
                  <button type="button" class="btn btn-primary btn-lg" id="pdp-add-cart-btn">
                    ${icon('bag', 18)} Add to Cart
                  </button>
                  <button
                    type="button"
                    class="btn btn-outline btn-lg"
                    id="pdp-wishlist-btn"
                    aria-label="${isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}"
                    aria-pressed="${isWishlisted ? 'true' : 'false'}"
                    style="padding-inline:1.1rem;${isWishlisted ? 'color:var(--color-error);border-color:var(--color-error);' : ''}"
                  >
                    ${icon('heart', 20)}
                  </button>
                </div>
                <button type="button" class="btn btn-accent btn-lg" id="pdp-buy-now-btn">
                  Buy Now
                </button>
              </div>

              <!-- Delivery & Guarantee Box -->
              <div class="pdp-delivery-box">
                <div class="pdp-delivery-item">
                  ${icon('truck', 20)}
                  <div>
                    <strong>Complimentary Standard Shipping over $100</strong>
                    <div style="color:var(--color-muted-accessible);font-size:var(--text-xs);">Dispatched within 24 hours with tracked courier delivery.</div>
                  </div>
                </div>
                <div class="pdp-delivery-item">
                  ${icon('refresh', 20)}
                  <div>
                    <strong>30-Day Effortless Exchanges &amp; Returns</strong>
                    <div style="color:var(--color-muted-accessible);font-size:var(--text-xs);">Unworn indoor-tried pairs qualify for instant size exchanges.</div>
                  </div>
                </div>
                <div class="pdp-delivery-item">
                  ${icon('shield', 20)}
                  <div>
                    <strong>SOLEVERSE Craftsmanship Guarantee</strong>
                    <div style="color:var(--color-muted-accessible);font-size:var(--text-xs);">12-month structural warranty on stitching, soles, and hardware.</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Detailed Tabs Section -->
          <section class="pdp-tabs-section" id="pdp-tabs-anchor">
            <div class="tabs-nav" role="tablist" aria-label="Product details tabs">
              <button type="button" class="tab-btn" role="tab" aria-selected="true" data-tab-target="tab-desc">Description</button>
              <button type="button" class="tab-btn" role="tab" aria-selected="false" data-tab-target="tab-specs">Specifications</button>
              <button type="button" class="tab-btn" role="tab" aria-selected="false" data-tab-target="tab-fit">Size &amp; Fit</button>
              <button type="button" class="tab-btn" role="tab" aria-selected="false" data-tab-target="tab-shipping">Shipping &amp; Returns</button>
              <button type="button" class="tab-btn" role="tab" aria-selected="false" data-tab-target="tab-reviews">Customer Reviews (${reviews.length})</button>
            </div>

            <div class="tab-panel is-active" id="tab-desc" role="tabpanel">
              <div style="max-width:74ch;display:grid;gap:1rem;">
                <h2 style="font-size:var(--text-lg);">Design &amp; Engineering Story</h2>
                <p>${esc(p.description)}</p>
                <p>Every pair in the <strong>${esc(p.collection)}</strong> undergoes 42 quality checkpoints—balancing anatomical arch alignment, breathable lining climate control, and durable outsole traction built for real city streets and athletic surfaces.</p>
              </div>
            </div>

            <div class="tab-panel" id="tab-specs" role="tabpanel">
              <table class="specs-table">
                <tbody>
                  <tr><th>Brand</th><td>${esc(p.brand)}</td></tr>
                  <tr><th>Category</th><td>${esc(p.category)} (${esc(p.gender)})</td></tr>
                  <tr><th>Upper Construction</th><td>${esc(p.specs.upper)}</td></tr>
                  <tr><th>Midsole / Cushioning</th><td>${esc(p.specs.midsole)}</td></tr>
                  <tr><th>Outsole Traction</th><td>${esc(p.specs.outsole)}</td></tr>
                  <tr><th>Heel-to-Toe Profile</th><td>${esc(p.specs.drop)}</td></tr>
                  <tr><th>Reference Weight</th><td>${esc(p.specs.weight)}</td></tr>
                </tbody>
              </table>
            </div>

            <div class="tab-panel" id="tab-fit" role="tabpanel">
              <div style="max-width:68ch;display:grid;gap:0.85rem;">
                <h3 style="font-size:var(--text-md);">True-to-Size Anatomical Last</h3>
                <p>The <strong>${esc(p.name)}</strong> fits true to standard US footwear sizing. For wide feet or thick athletic socks, we recommend selecting a half-size up.</p>
                <div>
                  <button type="button" class="btn btn-outline btn-sm" data-open-size-guide>Open Full US / UK / EU Conversion Chart</button>
                </div>
              </div>
            </div>

            <div class="tab-panel" id="tab-shipping" role="tabpanel">
              <div style="max-width:68ch;display:grid;gap:0.85rem;">
                <p><strong>Standard Shipping:</strong> Complimentary on orders $100+ ($12.00 under $100). Arrives in 3–5 business days.</p>
                <p><strong>Express Air Courier:</strong> $24.00 flat rate. Arrives in 1–2 business days.</p>
                <p><strong>Returns &amp; Size Exchanges:</strong> Free 30-day returns in original box condition. Read our full <a href="shipping-returns.html" style="text-decoration:underline;font-weight:600;">Shipping &amp; Returns Policy</a>.</p>
              </div>
            </div>

            <div class="tab-panel" id="tab-reviews" role="tabpanel">
              <div style="display:grid;gap:2rem;max-width:840px;">
                <div style="display:grid;gap:1rem;">
                  ${reviews
                    .map(
                      (rev) => `
                    <article style="padding:1.25rem;background:var(--color-surface);border:1px solid var(--color-border);border-radius:var(--radius-sm);">
                      <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.4rem;">
                        <div>
                          <span style="color:#D99B26;">${'&#9733;'.repeat(rev.rating)}</span>
                          <strong style="margin-left:0.5rem;">${esc(rev.title)}</strong>
                        </div>
                        <span style="font-size:var(--text-xs);color:var(--color-muted-accessible);">${esc(rev.author)} &bull; ${esc(rev.date)}</span>
                      </div>
                      <p style="font-size:var(--text-sm);color:var(--color-text);">${esc(rev.body)}</p>
                    </article>
                  `
                    )
                    .join('')}
                </div>

                <!-- Add Demo Review Form -->
                <form id="pdp-review-form" style="padding:1.5rem;background:var(--color-surface);border:1px solid var(--color-border);border-radius:var(--radius-md);display:grid;gap:1rem;">
                  <h3 style="font-size:var(--text-md);">Write a Customer Review</h3>
                  <div class="form-grid-2">
                    <div class="form-group">
                      <label class="form-label" for="rev-author">Your Name</label>
                      <input type="text" id="rev-author" class="form-input" required maxlength="60" placeholder="Jordan Taylor" />
                    </div>
                    <div class="form-group">
                      <label class="form-label" for="rev-rating">Star Rating</label>
                      <select id="rev-rating" class="form-select">
                        <option value="5">5 Stars — Exceptional</option>
                        <option value="4">4 Stars — Very Good</option>
                        <option value="3">3 Stars — Good</option>
                      </select>
                    </div>
                  </div>
                  <div class="form-group">
                    <label class="form-label" for="rev-title">Review Headline</label>
                    <input type="text" id="rev-title" class="form-input" required maxlength="90" placeholder="Effortless comfort and sharp styling" />
                  </div>
                  <div class="form-group">
                    <label class="form-label" for="rev-body">Your Experience</label>
                    <textarea id="rev-body" class="form-textarea" required maxlength="500" placeholder="Share how the fit, comfort, and quality feel..."></textarea>
                  </div>
                  <button type="submit" class="btn btn-primary btn-sm" style="justify-self:start;">Submit Review</button>
                </form>
              </div>
            </div>
          </section>
        </div>
      `;

      this.bindPdpEvents();
    },

    bindPdpEvents() {
      const p = this.product;
      const errEl = document.getElementById('pdp-validation-msg');
      const setErr = (msg) => {
        if (errEl) errEl.textContent = msg;
      };

      // Interactive Image Zoom
      const stage = document.getElementById('pdp-zoom-stage');
      const mainImg = document.getElementById('pdp-main-img');
      if (stage && mainImg) {
        stage.addEventListener('click', () => {
          stage.classList.toggle('is-zoomed');
          if (!stage.classList.contains('is-zoomed')) {
            mainImg.style.transformOrigin = 'center center';
          }
        });
        stage.addEventListener('mousemove', (e) => {
          if (!stage.classList.contains('is-zoomed')) return;
          const rect = stage.getBoundingClientRect();
          const x = ((e.clientX - rect.left) / rect.width) * 100;
          const y = ((e.clientY - rect.top) / rect.height) * 100;
          mainImg.style.transformOrigin = `${x}% ${y}%`;
        });
        stage.addEventListener('mouseleave', () => {
          stage.classList.remove('is-zoomed');
          mainImg.style.transformOrigin = 'center center';
        });
      }

      // Thumbnails
      document.querySelectorAll('[data-pdp-thumb]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.activeImageIndex = Number(btn.getAttribute('data-pdp-thumb'));
          this.render();
        });
      });

      // Colors
      document.querySelectorAll('[data-pdp-color]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.selectedColor = btn.getAttribute('data-pdp-color');
          this.activeImageIndex = Number(btn.getAttribute('data-img-idx')) || 0;
          this.render();
        });
      });

      // Sizes
      document.querySelectorAll('[data-pdp-size]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.selectedSize = btn.getAttribute('data-pdp-size');
          setErr('');
          this.render();
        });
      });

      // Quantity
      const decBtn = document.getElementById('pdp-qty-dec');
      const incBtn = document.getElementById('pdp-qty-inc');
      const qtyVal = document.getElementById('pdp-qty-val');

      if (decBtn) {
        decBtn.addEventListener('click', () => {
          if (this.quantity <= 1) {
            setErr('Quantity cannot be less than 1.');
            return;
          }
          this.quantity -= 1;
          setErr('');
          if (qtyVal) qtyVal.textContent = String(this.quantity);
        });
      }

      if (incBtn) {
        incBtn.addEventListener('click', () => {
          if (this.quantity >= p.stock) {
            setErr(`Maximum available stock is ${p.stock} pairs.`);
            Soleverse.components.toast.show(`Only ${p.stock} pairs available in stock.`, 'error');
            return;
          }
          this.quantity += 1;
          setErr('');
          if (qtyVal) qtyVal.textContent = String(this.quantity);
        });
      }

      // Add to Cart & Buy Now
      const attemptAdd = (goCheckout = false) => {
        if (!this.selectedColor) {
          setErr('Please select an available color.');
          Soleverse.components.toast.show('Please select an available color.', 'error');
          return;
        }
        if (!this.selectedSize) {
          setErr('Please select a shoe size before adding to cart.');
          Soleverse.components.toast.show('Please select a shoe size.', 'error');
          return;
        }
        const res = Soleverse.services.cart.addItem({
          productId: p.id,
          color: this.selectedColor,
          size: this.selectedSize,
          quantity: this.quantity
        });
        if (!res.ok) {
          setErr(res.message);
          Soleverse.components.toast.show(res.message, 'error');
          return;
        }
        setErr('');
        if (goCheckout) {
          window.location.href = 'checkout.html';
        } else {
          Soleverse.components.toast.show(res.message, 'success');
          if (Soleverse.components.header && Soleverse.components.header.openMiniCart) {
            Soleverse.components.header.openMiniCart();
          }
        }
      };

      const addBtn = document.getElementById('pdp-add-cart-btn');
      const buyBtn = document.getElementById('pdp-buy-now-btn');
      if (addBtn) addBtn.addEventListener('click', () => attemptAdd(false));
      if (buyBtn) buyBtn.addEventListener('click', () => attemptAdd(true));

      // Wishlist button
      const wishBtn = document.getElementById('pdp-wishlist-btn');
      if (wishBtn) {
        wishBtn.addEventListener('click', () => {
          const res = Soleverse.services.wishlist.toggle(p.id);
          Soleverse.components.toast.show(res.message, res.active ? 'success' : 'info');
          this.render();
        });
      }

      // Tabs
      const tabBtns = document.querySelectorAll('[data-tab-target]');
      const activateTab = (targetId) => {
        tabBtns.forEach((b) =>
          b.setAttribute('aria-selected', String(b.getAttribute('data-tab-target') === targetId))
        );
        document.querySelectorAll('.tab-panel').forEach((panel) => {
          panel.classList.toggle('is-active', panel.id === targetId);
        });
      };

      tabBtns.forEach((btn) => {
        btn.addEventListener('click', () => activateTab(btn.getAttribute('data-tab-target')));
      });

      const jumpReviews = document.getElementById('jump-to-reviews-link');
      if (jumpReviews) {
        jumpReviews.addEventListener('click', () => activateTab('tab-reviews'));
      }

      // Review Form Submission (Sanitized via textContent / escapeHtml on render)
      const revForm = document.getElementById('pdp-review-form');
      if (revForm) {
        revForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const author = document.getElementById('rev-author').value.trim();
          const rating = Math.min(5, Math.max(1, Number(document.getElementById('rev-rating').value) || 5));
          const title = document.getElementById('rev-title').value.trim();
          const body = document.getElementById('rev-body').value.trim();

          if (!author || !title || !body) return;

          const storage = Soleverse.services.storage;
          const allCustom = storage.get(storage.KEYS.CUSTOM_REVIEWS, {});
          if (!Array.isArray(allCustom[p.id])) allCustom[p.id] = [];
          allCustom[p.id].unshift({
            author,
            rating,
            title,
            body,
            date: new Date().toISOString().slice(0, 10)
          });
          storage.set(storage.KEYS.CUSTOM_REVIEWS, allCustom);
          Soleverse.components.toast.show('Thank you! Your review has been published.', 'success');
          this.render();
          activateTab('tab-reviews');
        });
      }
    },

    renderRelatedAndRecent() {
      const p = this.product;
      const relatedEl = document.getElementById('pdp-related-grid');
      if (relatedEl) {
        const related = Soleverse.data.PRODUCTS.filter(
          (item) => item.id !== p.id && (item.category === p.category || item.gender === p.gender)
        ).slice(0, 4);
        relatedEl.innerHTML = Soleverse.components.productCard.renderGrid(related);
      }

      const recentSection = document.getElementById('pdp-recent-section');
      const recentGrid = document.getElementById('pdp-recent-grid');
      if (recentSection && recentGrid) {
        const recentIds = Soleverse.services.storage
          .getRecentlyViewed()
          .filter((id) => id !== p.id);
        const recentProducts = recentIds
          .map((id) => Soleverse.data.getProductById(id))
          .filter(Boolean)
          .slice(0, 4);

        if (recentProducts.length === 0) {
          recentSection.hidden = true;
        } else {
          recentSection.hidden = false;
          recentGrid.innerHTML = Soleverse.components.productCard.renderGrid(recentProducts);
        }
      }
    }
  };

  Soleverse.pages.product = ProductPage;
})(window);
