/* ==========================================================================
   SOLEVERSE — Shopping Cart Page Controller
   Quantity Management, Save for Later, Coupons & Integer-Cent Summary
   ========================================================================== */
(function (window) {
  'use strict';

  const Soleverse = (window.Soleverse = window.Soleverse || {});
  Soleverse.pages = Soleverse.pages || {};

  const CartPage = {
    init() {
      const root = document.getElementById('cart-page-root');
      if (!root) return;

      this.render();
      this.renderRecommendations();
      this.bindDelegation(root);

      window.addEventListener('soleverse:cart-updated', () => {
        this.render();
      });
    },

    render() {
      const root = document.getElementById('cart-page-root');
      if (!root) return;

      const cartSvc = Soleverse.services.cart;
      const totals = cartSvc.calculateTotals('standard');
      const savedItems = cartSvc.getSavedForLater();
      const fmt = Soleverse.utils.formatCurrency;
      const esc = Soleverse.utils.escapeHtml;
      const icon = Soleverse.icons.get.bind(Soleverse.icons);

      if (totals.items.length === 0 && savedItems.length === 0) {
        root.innerHTML = `
          <div style="padding-block:var(--space-12);">
            <div class="empty-state">
              <div class="empty-state-icon">${icon('bag', 32)}</div>
              <h2>Your Shopping Cart Is Empty</h2>
              <p>Looks like you haven't selected your next pair yet. Explore our signature sneakers, carbon runners, and handcrafted leather dress shoes.</p>
              <div style="display:flex;justify-content:center;gap:1rem;flex-wrap:wrap;">
                <a href="shop.html" class="btn btn-primary">Shop All Footwear</a>
                <a href="wishlist.html" class="btn btn-outline">View Wishlist</a>
              </div>
            </div>
          </div>
        `;
        return;
      }

      const freeShipBannerHtml =
        totals.items.length > 0
          ? `
        <div class="free-ship-banner">
          <div>
            ${
              totals.remainingForFreeShipCents === 0
                ? '<strong>You qualify for FREE Standard Shipping!</strong>'
                : `Add <strong>${fmt(
                    totals.remainingForFreeShipCents
                  )}</strong> more to unlock <strong>FREE Standard Shipping</strong>.`
            }
          </div>
          <div class="free-ship-track">
            <div class="free-ship-fill ${
              totals.remainingForFreeShipCents === 0 ? 'is-complete' : ''
            }" style="width:${totals.freeShipProgressPercent}%"></div>
          </div>
        </div>
      `
          : '';

      root.innerHTML = `
        <div class="cart-layout">
          <!-- Left Column: Active Cart Items + Saved for Later -->
          <div style="display:grid;gap:var(--space-6);">
            ${
              totals.items.length === 0
                ? `
              <div class="cart-table-card" style="text-align:center;padding:var(--space-10);">
                <h2 style="font-size:var(--text-xl);margin-bottom:0.5rem;">Your Active Bag Is Empty</h2>
                <p style="color:var(--color-muted-accessible);margin-bottom:1.25rem;">You have saved items waiting below, or continue browsing new styles.</p>
                <a href="shop.html" class="btn btn-primary btn-sm">Continue Shopping</a>
              </div>
            `
                : `
              <div class="cart-table-card">
                <div style="display:flex;align-items:center;justify-content:space-between;padding-bottom:var(--space-4);border-bottom:1px solid var(--color-border);">
                  <h2 style="font-size:var(--text-lg);">Bag Items (${totals.totalItems})</h2>
                  <button type="button" class="cart-text-btn cart-text-btn-danger" id="cart-clear-all-btn">Clear Bag</button>
                </div>

                <div>
                  ${totals.items
                    .map(
                      (item) => `
                    <article class="cart-row" data-cart-row="${esc(item.variantKey)}">
                      <a href="product.html?slug=${encodeURIComponent(item.slug)}">
                        <img
                          src="${esc(item.image)}"
                          alt="${esc(item.name)}"
                          class="cart-row-img"
                          width="96"
                          height="106"
                          onerror="this.onerror=null;this.src='${Soleverse.data.FALLBACK_IMAGE}'"
                        />
                      </a>
                      <div class="cart-row-details">
                        <div class="cart-row-top">
                          <div>
                            <div style="font-size:0.72rem;text-transform:uppercase;letter-spacing:0.06em;color:var(--color-muted-accessible);font-weight:700;">
                              ${esc(item.brand)}
                            </div>
                            <h3 style="font-size:var(--text-base);margin-top:2px;">
                              <a href="product.html?slug=${encodeURIComponent(item.slug)}">${esc(item.name)}</a>
                            </h3>
                            <div style="font-size:var(--text-xs);color:var(--color-muted-accessible);margin-top:4px;">
                              Color: <strong>${esc(item.color)}</strong> &bull; Size: <strong>US ${esc(
                        item.size
                      )}</strong> &bull; Unit: ${fmt(item.unitPriceCents)}
                            </div>
                          </div>
                          <div style="text-align:right;">
                            <div style="font-family:var(--font-heading);font-weight:800;font-size:var(--text-md);">
                              ${fmt(item.lineSubtotalCents)}
                            </div>
                            ${
                              item.quantity > 1
                                ? `<div style="font-size:var(--text-xs);color:var(--color-muted);">${item.quantity} &times; ${fmt(
                                    item.unitPriceCents
                                  )}</div>`
                                : ''
                            }
                          </div>
                        </div>

                        <div class="cart-row-actions">
                          <div style="display:flex;align-items:center;gap:0.75rem;">
                            <div class="qty-stepper">
                              <button
                                type="button"
                                class="qty-btn"
                                data-cart-dec="${esc(item.variantKey)}"
                                data-qty="${item.quantity}"
                                aria-label="Decrease quantity of ${esc(item.name)}"
                              >&minus;</button>
                              <span class="qty-value">${item.quantity}</span>
                              <button
                                type="button"
                                class="qty-btn"
                                data-cart-inc="${esc(item.variantKey)}"
                                data-qty="${item.quantity}"
                                aria-label="Increase quantity of ${esc(item.name)}"
                                ${item.quantity >= item.maxStock ? 'disabled' : ''}
                              >+</button>
                            </div>
                            ${
                              item.quantity >= item.maxStock
                                ? `<span style="font-size:var(--text-xs);color:var(--color-warning);font-weight:600;">Max stock (${item.maxStock})</span>`
                                : ''
                            }
                          </div>

                          <div style="display:flex;align-items:center;gap:1rem;">
                            <button type="button" class="cart-text-btn" data-cart-save-later="${esc(
                              item.variantKey
                            )}">Save for later</button>
                            <button type="button" class="cart-text-btn cart-text-btn-danger" data-cart-remove="${esc(
                              item.variantKey
                            )}">Remove</button>
                          </div>
                        </div>
                      </div>
                    </article>
                  `
                    )
                    .join('')}
                </div>

                <div style="padding-top:var(--space-4);border-top:1px solid var(--color-border);display:flex;justify-content:space-between;flex-wrap:wrap;gap:1rem;">
                  <a href="shop.html" class="btn btn-outline btn-sm">&larr; Continue Shopping</a>
                </div>
              </div>
            `
            }

            ${
              savedItems.length > 0
                ? `
              <div class="cart-table-card">
                <h2 style="font-size:var(--text-md);padding-bottom:var(--space-3);border-bottom:1px solid var(--color-border);">
                  Saved for Later (${savedItems.length})
                </h2>
                <div>
                  ${savedItems
                    .map(
                      (s) => `
                    <article class="cart-row">
                      <a href="product.html?slug=${encodeURIComponent(s.slug)}">
                        <img
                          src="${esc(s.image)}"
                          alt="${esc(s.name)}"
                          class="cart-row-img"
                          width="96"
                          height="106"
                          onerror="this.onerror=null;this.src='${Soleverse.data.FALLBACK_IMAGE}'"
                        />
                      </a>
                      <div class="cart-row-details">
                        <div class="cart-row-top">
                          <div>
                            <h3 style="font-size:var(--text-base);">${esc(s.name)}</h3>
                            <div style="font-size:var(--text-xs);color:var(--color-muted-accessible);">
                              Color: ${esc(s.color)} &bull; Size: US ${esc(s.size)}
                            </div>
                          </div>
                          <strong>${fmt(s.unitPriceCents)}</strong>
                        </div>
                        <div class="cart-row-actions">
                          <button type="button" class="btn btn-outline btn-sm" data-move-saved-cart="${esc(
                            s.variantKey
                          )}">Move to Cart</button>
                          <button type="button" class="cart-text-btn cart-text-btn-danger" data-remove-saved="${esc(
                            s.variantKey
                          )}">Remove</button>
                        </div>
                      </div>
                    </article>
                  `
                    )
                    .join('')}
                </div>
              </div>
            `
                : ''
            }
          </div>

          <!-- Right Column: Order Summary -->
          <aside class="order-summary-card" aria-label="Order summary">
            <h2 style="font-size:var(--text-lg);margin-bottom:var(--space-4);">Order Summary</h2>
            ${freeShipBannerHtml}

            <!-- Coupon Application -->
            <form id="cart-coupon-form" class="coupon-form">
              <label for="cart-coupon-input" class="sr-only">Promo or coupon code</label>
              <input
                type="text"
                id="cart-coupon-input"
                class="form-input"
                style="min-height:42px;padding-block:0.5rem;"
                placeholder="Promo code (e.g. WELCOME10)"
                value="${totals.activeCoupon ? esc(totals.activeCoupon.code) : ''}"
              />
              <button type="submit" class="btn btn-outline btn-sm" style="min-height:42px;">Apply</button>
            </form>

            <div class="coupon-hints">
              <strong>Demo Codes:</strong>
              <button type="button" class="cart-text-btn" data-quick-coupon="WELCOME10">WELCOME10</button> (10% off) &bull;
              <button type="button" class="cart-text-btn" data-quick-coupon="STEP20">STEP20</button> (20% off $150+) &bull;
              <button type="button" class="cart-text-btn" data-quick-coupon="FREESHIP">FREESHIP</button>
            </div>

            ${
              totals.activeCoupon
                ? `
              <div style="display:flex;align-items:center;justify-content:space-between;background:var(--color-success-bg);color:var(--color-success);padding:0.55rem 0.75rem;border-radius:var(--radius-xs);font-size:var(--text-xs);font-weight:700;margin-bottom:var(--space-3);">
                <span>${icon('tag', 14)} ${esc(totals.activeCoupon.code)} — ${esc(
                    totals.activeCoupon.description
                  )}</span>
                <button type="button" id="remove-coupon-btn" style="text-decoration:underline;color:inherit;">Remove</button>
              </div>
            `
                : ''
            }

            <div>
              <div class="summary-row">
                <span style="color:var(--color-muted-accessible);">Subtotal (${totals.totalItems} items)</span>
                <strong>${fmt(totals.subtotalCents)}</strong>
              </div>
              ${
                totals.discountCents > 0
                  ? `
                <div class="summary-row" style="color:var(--color-success);">
                  <span>Promo Discount</span>
                  <strong>-${fmt(totals.discountCents)}</strong>
                </div>
              `
                  : ''
              }
              <div class="summary-row">
                <span style="color:var(--color-muted-accessible);">Standard Shipping</span>
                <strong>${
                  totals.totalItems === 0
                    ? '$0.00'
                    : totals.shippingCents === 0
                    ? 'FREE'
                    : fmt(totals.shippingCents)
                }</strong>
              </div>
              <div class="summary-row">
                <span style="color:var(--color-muted-accessible);">Estimated Tax (8%)</span>
                <strong>${fmt(totals.taxCents)}</strong>
              </div>
              <div class="summary-row summary-row-total">
                <span>Grand Total</span>
                <span>${fmt(totals.grandTotalCents)}</span>
              </div>
            </div>

            <a
              href="${totals.totalItems > 0 ? 'checkout.html' : '#'}"
              class="btn btn-primary btn-lg btn-block"
              id="proceed-checkout-btn"
              style="margin-top:var(--space-5);${totals.totalItems === 0 ? 'opacity:0.5;pointer-events:none;' : ''}"
            >
              Proceed to Checkout
            </a>

            <div style="display:flex;align-items:center;justify-content:center;gap:0.5rem;margin-top:var(--space-4);font-size:var(--text-xs);color:var(--color-muted-accessible);">
              ${icon('shield', 15)}
              <span>Encrypted Checkout &bull; 30-Day Free Returns</span>
            </div>
          </aside>
        </div>
      `;
    },

    bindDelegation(root) {
      root.addEventListener('click', (e) => {
        const cartSvc = Soleverse.services.cart;
        const toast = Soleverse.components.toast;

        const inc = e.target.closest('[data-cart-inc]');
        if (inc) {
          const key = inc.getAttribute('data-cart-inc');
          const next = Number(inc.getAttribute('data-qty')) + 1;
          const res = cartSvc.updateQuantity(key, next);
          if (!res.ok) toast.show(res.message, 'error');
          return;
        }

        const dec = e.target.closest('[data-cart-dec]');
        if (dec) {
          const key = dec.getAttribute('data-cart-dec');
          const next = Number(dec.getAttribute('data-qty')) - 1;
          if (next < 1) {
            cartSvc.removeItem(key);
            toast.show('Item removed from cart.');
          } else {
            cartSvc.updateQuantity(key, next);
          }
          return;
        }

        const rem = e.target.closest('[data-cart-remove]');
        if (rem) {
          cartSvc.removeItem(rem.getAttribute('data-cart-remove'));
          toast.show('Product removed from cart.');
          return;
        }

        const saveBtn = e.target.closest('[data-cart-save-later]');
        if (saveBtn) {
          cartSvc.saveForLater(saveBtn.getAttribute('data-cart-save-later'));
          toast.show('Item saved for later.');
          return;
        }

        const moveCartBtn = e.target.closest('[data-move-saved-cart]');
        if (moveCartBtn) {
          const res = cartSvc.moveSavedToCart(moveCartBtn.getAttribute('data-move-saved-cart'));
          toast.show(res.message, res.ok ? 'success' : 'error');
          return;
        }

        const remSaved = e.target.closest('[data-remove-saved]');
        if (remSaved) {
          cartSvc.removeSaved(remSaved.getAttribute('data-remove-saved'));
          toast.show('Saved item removed.');
          return;
        }

        if (e.target.closest('#cart-clear-all-btn')) {
          cartSvc.clearCart();
          toast.show('Your cart has been cleared.');
          return;
        }

        if (e.target.closest('#remove-coupon-btn')) {
          cartSvc.removeCoupon();
          toast.show('Coupon removed.');
          return;
        }

        const quickCoupon = e.target.closest('[data-quick-coupon]');
        if (quickCoupon) {
          const code = quickCoupon.getAttribute('data-quick-coupon');
          const res = cartSvc.applyCoupon(code);
          toast.show(res.message, res.ok ? 'success' : 'error');
        }
      });

      root.addEventListener('submit', (e) => {
        if (e.target.id === 'cart-coupon-form') {
          e.preventDefault();
          const input = document.getElementById('cart-coupon-input');
          const res = Soleverse.services.cart.applyCoupon(input ? input.value : '');
          Soleverse.components.toast.show(res.message, res.ok ? 'success' : 'error');
        }
      });
    },

    renderRecommendations() {
      const grid = document.getElementById('cart-recommended-grid');
      if (!grid) return;
      const picks = Soleverse.data.PRODUCTS.filter((p) => p.featured).slice(0, 4);
      grid.innerHTML = Soleverse.components.productCard.renderGrid(picks);
    }
  };

  Soleverse.pages.cart = CartPage;
})(window);
