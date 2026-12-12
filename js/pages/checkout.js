/* ==========================================================================
   SOLEVERSE — Checkout & Order Confirmation Controller
   Frontend Demo Checkout — Zero Sensitive Payment Data Stored
   ========================================================================== */
(function (window) {
  'use strict';

  const Soleverse = (window.Soleverse = window.Soleverse || {});
  Soleverse.pages = Soleverse.pages || {};

  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const PHONE_RE = /^[+]?[\d\s()-]{7,20}$/;
  const POSTAL_RE = /^[A-Za-z0-9\s-]{3,12}$/;

  const CheckoutPage = {
    shippingMethod: 'standard',
    paymentMethod: 'card',

    init() {
      const root = document.getElementById('checkout-page-root');
      if (!root) return;

      const items = Soleverse.services.cart.getEnrichedItems();
      if (items.length === 0) {
        root.innerHTML = `
          <div style="padding-block:var(--space-12);">
            <div class="empty-state">
              <div class="empty-state-icon">${Soleverse.icons.get('bag', 32)}</div>
              <h2>Your Cart Is Empty</h2>
              <p>Add at least one pair of shoes to your bag before proceeding to checkout.</p>
              <a href="shop.html" class="btn btn-primary">Browse Footwear</a>
            </div>
          </div>
        `;
        return;
      }

      this.renderFormShell(root);
      this.renderSummary();
      this.bindEvents();
    },

    renderFormShell(root) {
      const prefs = Soleverse.services.storage.getUserPrefs();
      const nameParts = (prefs.displayName || '').trim().split(/\s+/);
      const firstName = nameParts[0] || '';
      const lastName = nameParts.slice(1).join(' ') || '';
      const esc = Soleverse.utils.escapeHtml;
      const icon = Soleverse.icons.get.bind(Soleverse.icons);

      root.innerHTML = `
        <div class="demo-notice-banner" role="note">
          ${icon('info', 20)}
          <div>
            <strong>Frontend Demo Checkout:</strong> No real financial transaction is executed and no payment card details are collected or stored. Production payment verification requires a trusted backend and PCI-compliant payment gateway.
          </div>
        </div>

        <div class="checkout-layout">
          <form id="checkout-form" novalidate>
            <!-- 1. Customer Information -->
            <section class="checkout-card" aria-labelledby="chk-step-1">
              <h2 id="chk-step-1"><span class="step-badge">1</span> Customer Information</h2>
              <div class="form-grid-2">
                <div class="form-group">
                  <label class="form-label" for="chk-first-name">First Name *</label>
                  <input type="text" id="chk-first-name" class="form-input" required autocomplete="given-name" value="${esc(firstName)}" placeholder="Alex" />
                  <span class="field-error" id="err-chk-first-name"></span>
                </div>
                <div class="form-group">
                  <label class="form-label" for="chk-last-name">Last Name *</label>
                  <input type="text" id="chk-last-name" class="form-input" required autocomplete="family-name" value="${esc(lastName)}" placeholder="Mercer" />
                  <span class="field-error" id="err-chk-last-name"></span>
                </div>
                <div class="form-group">
                  <label class="form-label" for="chk-email">Email Address *</label>
                  <input type="email" id="chk-email" class="form-input" required autocomplete="email" value="${esc(prefs.email || '')}" placeholder="alex@example.com" />
                  <span class="field-error" id="err-chk-email"></span>
                </div>
                <div class="form-group">
                  <label class="form-label" for="chk-phone">Phone Number *</label>
                  <input type="tel" id="chk-phone" class="form-input" required autocomplete="tel" placeholder="+1 (555) 234-5678" />
                  <span class="field-error" id="err-chk-phone"></span>
                </div>
              </div>
            </section>

            <!-- 2. Shipping Address -->
            <section class="checkout-card" aria-labelledby="chk-step-2">
              <h2 id="chk-step-2"><span class="step-badge">2</span> Shipping Address</h2>
              <div style="display:grid;gap:var(--space-4);">
                <div class="form-grid-2">
                  <div class="form-group">
                    <label class="form-label" for="chk-country">Country *</label>
                    <select id="chk-country" class="form-select" required autocomplete="country-name">
                      <option value="United States">United States</option>
                      <option value="Canada">Canada</option>
                      <option value="United Kingdom">United Kingdom</option>
                      <option value="Germany">Germany</option>
                      <option value="France">France</option>
                      <option value="Australia">Australia</option>
                      <option value="Japan">Japan</option>
                    </select>
                    <span class="field-error" id="err-chk-country"></span>
                  </div>
                  <div class="form-group">
                    <label class="form-label" for="chk-state">State / Province *</label>
                    <input type="text" id="chk-state" class="form-input" required autocomplete="address-level1" placeholder="New York" />
                    <span class="field-error" id="err-chk-state"></span>
                  </div>
                </div>

                <div class="form-group">
                  <label class="form-label" for="chk-street">Street Address *</label>
                  <input type="text" id="chk-street" class="form-input" required autocomplete="street-address" placeholder="480 Mercer Street, Apt 4B" />
                  <span class="field-error" id="err-chk-street"></span>
                </div>

                <div class="form-grid-2">
                  <div class="form-group">
                    <label class="form-label" for="chk-city">City *</label>
                    <input type="text" id="chk-city" class="form-input" required autocomplete="address-level2" placeholder="New York" />
                    <span class="field-error" id="err-chk-city"></span>
                  </div>
                  <div class="form-group">
                    <label class="form-label" for="chk-postal">Postal / ZIP Code *</label>
                    <input type="text" id="chk-postal" class="form-input" required autocomplete="postal-code" placeholder="10013" />
                    <span class="field-error" id="err-chk-postal"></span>
                  </div>
                </div>
              </div>
            </section>

            <!-- 3. Shipping Method -->
            <section class="checkout-card" aria-labelledby="chk-step-3">
              <h2 id="chk-step-3"><span class="step-badge">3</span> Shipping Method</h2>
              <div style="display:grid;gap:var(--space-3);" role="radiogroup" aria-label="Shipping method">
                <label class="radio-option-card">
                  <div class="radio-option-left">
                    <input type="radio" name="shipping-method" value="standard" checked />
                    <div>
                      <strong style="display:block;font-size:var(--text-sm);">Standard Tracked Courier</strong>
                      <span style="font-size:var(--text-xs);color:var(--color-muted-accessible);">3–5 business days &bull; Free on orders $100+</span>
                    </div>
                  </div>
                  <strong id="std-ship-price-badge" style="font-size:var(--text-sm);">FREE</strong>
                </label>

                <label class="radio-option-card">
                  <div class="radio-option-left">
                    <input type="radio" name="shipping-method" value="express" />
                    <div>
                      <strong style="display:block;font-size:var(--text-sm);">Express Priority Air</strong>
                      <span style="font-size:var(--text-xs);color:var(--color-muted-accessible);">1–2 business days &bull; Signature insured delivery</span>
                    </div>
                  </div>
                  <strong style="font-size:var(--text-sm);">$24.00</strong>
                </label>
              </div>
            </section>

            <!-- 4. Demo Payment Methods -->
            <section class="checkout-card" aria-labelledby="chk-step-4">
              <h2 id="chk-step-4"><span class="step-badge">4</span> Payment Method (Demo)</h2>
              <div style="display:grid;gap:var(--space-3);" role="radiogroup" aria-label="Demo payment method">
                <label class="radio-option-card">
                  <div class="radio-option-left">
                    <input type="radio" name="payment-method" value="Credit / Debit Card (Demo)" checked />
                    <div>
                      <strong style="display:block;font-size:var(--text-sm);">Credit / Debit Card (Demo Interface)</strong>
                      <span style="font-size:var(--text-xs);color:var(--color-muted-accessible);">Simulated pre-authorized demo card (&bull;&bull;&bull;&bull; 4242). No real card inputs collected.</span>
                    </div>
                  </div>
                  <span class="badge badge-accent">DEMO</span>
                </label>

                <label class="radio-option-card">
                  <div class="radio-option-left">
                    <input type="radio" name="payment-method" value="PayPal Express (Demo)" />
                    <div>
                      <strong style="display:block;font-size:var(--text-sm);">PayPal (Demo Interface)</strong>
                      <span style="font-size:var(--text-xs);color:var(--color-muted-accessible);">Simulated instant PayPal checkout confirmation.</span>
                    </div>
                  </div>
                  <span class="badge badge-accent">DEMO</span>
                </label>

                <label class="radio-option-card">
                  <div class="radio-option-left">
                    <input type="radio" name="payment-method" value="Cash on Delivery" />
                    <div>
                      <strong style="display:block;font-size:var(--text-sm);">Cash on Delivery</strong>
                      <span style="font-size:var(--text-xs);color:var(--color-muted-accessible);">Pay courier upon doorstep inspection of your footwear.</span>
                    </div>
                  </div>
                  <span class="badge badge-stock">COD</span>
                </label>
              </div>
            </section>

            <button type="submit" class="btn btn-primary btn-lg btn-block" id="place-order-btn">
              Complete Demo Order
            </button>
          </form>

          <!-- Right Sidebar: Live Order Summary -->
          <aside class="order-summary-card" id="checkout-summary-box" aria-label="Checkout order summary"></aside>
        </div>
      `;
    },

    renderSummary() {
      const box = document.getElementById('checkout-summary-box');
      if (!box) return;
      const totals = Soleverse.services.cart.calculateTotals(this.shippingMethod);
      const stdTotals = Soleverse.services.cart.calculateTotals('standard');
      const fmt = Soleverse.utils.formatCurrency;
      const esc = Soleverse.utils.escapeHtml;

      const stdBadge = document.getElementById('std-ship-price-badge');
      if (stdBadge) {
        stdBadge.textContent = stdTotals.shippingCents === 0 ? 'FREE' : fmt(stdTotals.shippingCents);
      }

      box.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:var(--space-4);">
          <h2 style="font-size:var(--text-lg);">Order Summary</h2>
          <a href="cart.html" class="cart-text-btn">Edit Bag</a>
        </div>

        <div style="display:grid;gap:0.85rem;max-height:300px;overflow-y:auto;padding-bottom:var(--space-4);border-bottom:1px solid var(--color-border);">
          ${totals.items
            .map(
              (item) => `
            <div style="display:grid;grid-template-columns:56px 1fr auto;gap:0.75rem;align-items:center;">
              <img
                src="${esc(item.image)}"
                alt="${esc(item.name)}"
                width="56"
                height="62"
                style="width:56px;height:62px;object-fit:cover;border-radius:var(--radius-xs);background:var(--color-bg-secondary);"
                onerror="this.onerror=null;this.src='${Soleverse.data.FALLBACK_IMAGE}'"
              />
              <div>
                <div style="font-family:var(--font-heading);font-weight:700;font-size:var(--text-sm);">${esc(
                  item.name
                )}</div>
                <div style="font-size:var(--text-xs);color:var(--color-muted-accessible);">
                  ${esc(item.color)} &bull; US ${esc(item.size)} &bull; Qty ${item.quantity}
                </div>
              </div>
              <strong style="font-size:var(--text-sm);">${fmt(item.lineSubtotalCents)}</strong>
            </div>
          `
            )
            .join('')}
        </div>

        <div style="margin-top:var(--space-3);">
          <div class="summary-row">
            <span style="color:var(--color-muted-accessible);">Subtotal (${totals.totalItems} items)</span>
            <strong>${fmt(totals.subtotalCents)}</strong>
          </div>
          ${
            totals.discountCents > 0
              ? `
            <div class="summary-row" style="color:var(--color-success);">
              <span>Discount (${esc(totals.activeCoupon.code)})</span>
              <strong>-${fmt(totals.discountCents)}</strong>
            </div>
          `
              : ''
          }
          <div class="summary-row">
            <span style="color:var(--color-muted-accessible);">Shipping (${
              this.shippingMethod === 'express' ? 'Express Air' : 'Standard'
            })</span>
            <strong>${totals.shippingCents === 0 ? 'FREE' : fmt(totals.shippingCents)}</strong>
          </div>
          <div class="summary-row">
            <span style="color:var(--color-muted-accessible);">Estimated Tax (8%)</span>
            <strong>${fmt(totals.taxCents)}</strong>
          </div>
          <div class="summary-row summary-row-total">
            <span>Final Amount</span>
            <span>${fmt(totals.grandTotalCents)}</span>
          </div>
        </div>
      `;
    },

    setFieldState(inputId, errorMsg) {
      const input = document.getElementById(inputId);
      const err = document.getElementById(`err-${inputId}`);
      if (input) {
        input.setAttribute('aria-invalid', errorMsg ? 'true' : 'false');
      }
      if (err) {
        err.textContent = errorMsg || '';
      }
      return !errorMsg;
    },

    validateAll() {
      let valid = true;
      const val = (id) => (document.getElementById(id)?.value || '').trim();

      valid =
        this.setFieldState(
          'chk-first-name',
          val('chk-first-name').length < 2 ? 'Please enter your first name.' : ''
        ) && valid;
      valid =
        this.setFieldState(
          'chk-last-name',
          val('chk-last-name').length < 2 ? 'Please enter your last name.' : ''
        ) && valid;
      valid =
        this.setFieldState(
          'chk-email',
          !EMAIL_RE.test(val('chk-email')) ? 'Please enter a valid email address.' : ''
        ) && valid;
      valid =
        this.setFieldState(
          'chk-phone',
          !PHONE_RE.test(val('chk-phone')) ? 'Please enter a valid phone number.' : ''
        ) && valid;
      valid =
        this.setFieldState(
          'chk-country',
          !val('chk-country') ? 'Please select a shipping country.' : ''
        ) && valid;
      valid =
        this.setFieldState(
          'chk-state',
          val('chk-state').length < 2 ? 'Please enter your state or province.' : ''
        ) && valid;
      valid =
        this.setFieldState(
          'chk-street',
          val('chk-street').length < 5 ? 'Please enter your full street address.' : ''
        ) && valid;
      valid =
        this.setFieldState(
          'chk-city',
          val('chk-city').length < 2 ? 'Please enter your city.' : ''
        ) && valid;
      valid =
        this.setFieldState(
          'chk-postal',
          !POSTAL_RE.test(val('chk-postal')) ? 'Please enter a valid postal/ZIP code.' : ''
        ) && valid;

      return valid;
    },

    bindEvents() {
      const form = document.getElementById('checkout-form');
      if (!form) return;

      form.addEventListener('change', (e) => {
        if (e.target.name === 'shipping-method') {
          this.shippingMethod = e.target.value;
          this.renderSummary();
        }
      });

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const totals = Soleverse.services.cart.calculateTotals(this.shippingMethod);
        if (totals.totalItems === 0) {
          Soleverse.components.toast.show('Your cart is empty.', 'error');
          return;
        }

        if (!this.validateAll()) {
          const firstInvalid = form.querySelector('[aria-invalid="true"]');
          if (firstInvalid) firstInvalid.focus();
          Soleverse.components.toast.show('Please check the highlighted required fields.', 'error');
          return;
        }

        const selectedPaymentEl = form.querySelector('input[name="payment-method"]:checked');
        const paymentLabel = selectedPaymentEl
          ? selectedPaymentEl.value
          : 'Credit / Debit Card (Demo)';

        const randNum = Math.floor(10000 + Math.random() * 90000);
        const orderRef = `SV-${new Date().getFullYear()}-${randNum}`;

        const orderRecord = {
          orderRef,
          isDemoOrder: true,
          createdAt: new Date().toISOString(),
          customer: {
            firstName: document.getElementById('chk-first-name').value.trim(),
            lastName: document.getElementById('chk-last-name').value.trim(),
            email: document.getElementById('chk-email').value.trim(),
            phone: document.getElementById('chk-phone').value.trim()
          },
          shippingAddress: {
            country: document.getElementById('chk-country').value,
            state: document.getElementById('chk-state').value.trim(),
            city: document.getElementById('chk-city').value.trim(),
            street: document.getElementById('chk-street').value.trim(),
            postalCode: document.getElementById('chk-postal').value.trim()
          },
          shippingMethod: this.shippingMethod === 'express' ? 'Express Priority Air' : 'Standard Tracked Courier',
          paymentMethodLabel: paymentLabel, // Label only — zero payment credentials ever stored
          totalItems: totals.totalItems,
          items: totals.items.map((i) => ({
            productId: i.productId,
            name: i.name,
            slug: i.slug,
            brand: i.brand,
            color: i.color,
            size: i.size,
            quantity: i.quantity,
            unitPriceCents: i.unitPriceCents,
            lineSubtotalCents: i.lineSubtotalCents,
            image: i.image
          })),
          totals: {
            subtotalCents: totals.subtotalCents,
            discountCents: totals.discountCents,
            shippingCents: totals.shippingCents,
            taxCents: totals.taxCents,
            grandTotalCents: totals.grandTotalCents,
            couponCode: totals.activeCoupon ? totals.activeCoupon.code : null
          }
        };

        const storage = Soleverse.services.storage;
        const orders = storage.get(storage.KEYS.DEMO_ORDERS, []);
        orders.unshift(orderRecord);
        storage.set(storage.KEYS.DEMO_ORDERS, orders.slice(0, 20));

        // Save customer name/email convenience preference
        storage.saveUserPrefs({
          displayName: `${orderRecord.customer.firstName} ${orderRecord.customer.lastName}`,
          email: orderRecord.customer.email
        });

        Soleverse.services.cart.clearCart();
        Soleverse.components.toast.show('Order placed successfully.', 'success');
        window.location.href = `order-success.html?order=${encodeURIComponent(orderRef)}`;
      });
    }
  };

  /* Order Confirmation Page Controller */
  const OrderSuccessPage = {
    init() {
      const root = document.getElementById('order-success-root');
      if (!root) return;

      const storage = Soleverse.services.storage;
      const orders = storage.get(storage.KEYS.DEMO_ORDERS, []);
      const params = new URLSearchParams(window.location.search);
      const requestedRef = params.get('order');

      const order = requestedRef
        ? orders.find((o) => o.orderRef === requestedRef) || orders[0]
        : orders[0];

      const esc = Soleverse.utils.escapeHtml;
      const fmt = Soleverse.utils.formatCurrency;
      const icon = Soleverse.icons.get.bind(Soleverse.icons);

      if (!order) {
        root.innerHTML = `
          <div class="container section">
            <div class="empty-state">
              <h2>No Recent Demo Order Found</h2>
              <p>Explore our collection and complete the demo checkout flow to generate an order confirmation receipt.</p>
              <a href="shop.html" class="btn btn-primary">Start Shopping</a>
            </div>
          </div>
        `;
        return;
      }

      root.innerHTML = `
        <div class="container">
          <div class="confirmation-card">
            <div style="text-align:center;padding-bottom:var(--space-6);border-bottom:1px solid var(--color-border);">
              <div class="confirmation-check" aria-hidden="true">${icon('check', 34)}</div>
              <span class="eyebrow" style="justify-content:center;">Demo Order Confirmed</span>
              <h1 style="font-size:var(--text-2xl);margin-bottom:0.5rem;">Thank You, ${esc(
                order.customer.firstName
              )}!</h1>
              <p style="color:var(--color-muted-accessible);max-width:52ch;margin-inline:auto;">
                Your frontend demo order has been recorded locally. A simulated confirmation receipt is displayed below.
              </p>
              <div style="margin-top:1.25rem;display:inline-flex;align-items:center;gap:0.75rem;padding:0.6rem 1.25rem;background:var(--color-bg);border:1px solid var(--color-border);border-radius:var(--radius-pill);font-family:var(--font-heading);font-size:var(--text-sm);">
                <span>Order Reference:</span>
                <strong>${esc(order.orderRef)}</strong>
              </div>
            </div>

            <div class="form-grid-2" style="padding-block:var(--space-6);border-bottom:1px solid var(--color-border);font-size:var(--text-sm);">
              <div>
                <h2 style="font-size:var(--text-xs);text-transform:uppercase;letter-spacing:0.1em;color:var(--color-muted-accessible);margin-bottom:0.4rem;">Shipping Destination</h2>
                <strong>${esc(order.customer.firstName)} ${esc(order.customer.lastName)}</strong><br/>
                ${esc(order.shippingAddress.street)}<br/>
                ${esc(order.shippingAddress.city)}, ${esc(order.shippingAddress.state)} ${esc(
        order.shippingAddress.postalCode
      )}<br/>
                ${esc(order.shippingAddress.country)}<br/>
                <span style="color:var(--color-muted-accessible);">${esc(order.customer.email)} &bull; ${esc(
        order.customer.phone
      )}</span>
              </div>
              <div>
                <h2 style="font-size:var(--text-xs);text-transform:uppercase;letter-spacing:0.1em;color:var(--color-muted-accessible);margin-bottom:0.4rem;">Delivery &amp; Payment</h2>
                <div><strong>Method:</strong> ${esc(order.shippingMethod)}</div>
                <div><strong>Payment:</strong> ${esc(order.paymentMethodLabel)}</div>
                <div><strong>Date:</strong> ${esc(new Date(order.createdAt).toLocaleString())}</div>
                <div style="margin-top:0.5rem;"><span class="badge badge-accent">Frontend Demo Transaction</span></div>
              </div>
            </div>

            <div style="padding-block:var(--space-6);border-bottom:1px solid var(--color-border);">
              <h2 style="font-size:var(--text-base);margin-bottom:var(--space-4);">Items Ordered (${order.totalItems})</h2>
              <div style="display:grid;gap:0.85rem;">
                ${order.items
                  .map(
                    (item) => `
                  <div style="display:grid;grid-template-columns:60px 1fr auto;gap:1rem;align-items:center;">
                    <img
                      src="${esc(item.image)}"
                      alt="${esc(item.name)}"
                      width="60"
                      height="66"
                      style="width:60px;height:66px;object-fit:cover;border-radius:var(--radius-xs);background:var(--color-bg-secondary);"
                      onerror="this.onerror=null;this.src='${Soleverse.data.FALLBACK_IMAGE}'"
                    />
                    <div>
                      <strong style="font-size:var(--text-sm);">${esc(item.name)}</strong>
                      <div style="font-size:var(--text-xs);color:var(--color-muted-accessible);">
                        Color: ${esc(item.color)} &bull; Size: US ${esc(item.size)} &bull; Qty: ${item.quantity}
                      </div>
                    </div>
                    <strong>${fmt(item.lineSubtotalCents)}</strong>
                  </div>
                `
                  )
                  .join('')}
              </div>
            </div>

            <div style="padding-top:var(--space-4);max-width:340px;margin-left:auto;">
              <div class="summary-row">
                <span>Subtotal</span>
                <strong>${fmt(order.totals.subtotalCents)}</strong>
              </div>
              ${
                order.totals.discountCents > 0
                  ? `<div class="summary-row" style="color:var(--color-success);">
                      <span>Discount ${order.totals.couponCode ? `(${esc(order.totals.couponCode)})` : ''}</span>
                      <strong>-${fmt(order.totals.discountCents)}</strong>
                    </div>`
                  : ''
              }
              <div class="summary-row">
                <span>Shipping</span>
                <strong>${order.totals.shippingCents === 0 ? 'FREE' : fmt(order.totals.shippingCents)}</strong>
              </div>
              <div class="summary-row">
                <span>Estimated Tax</span>
                <strong>${fmt(order.totals.taxCents)}</strong>
              </div>
              <div class="summary-row summary-row-total">
                <span>Total Paid (Demo)</span>
                <span>${fmt(order.totals.grandTotalCents)}</span>
              </div>
            </div>

            <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:1rem;margin-top:var(--space-8);">
              <a href="shop.html" class="btn btn-primary">Continue Shopping</a>
              <button type="button" class="btn btn-outline" id="print-receipt-btn">Print Order Receipt</button>
            </div>
          </div>
        </div>
      `;

      const printBtn = document.getElementById('print-receipt-btn');
      if (printBtn) {
        printBtn.addEventListener('click', () => window.print());
      }
    }
  };

  Soleverse.pages.checkout = CheckoutPage;
  Soleverse.pages.orderSuccess = OrderSuccessPage;
})(window);
