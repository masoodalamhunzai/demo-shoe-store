/* ==========================================================================
   SOLEVERSE — Global Header, Navigation, Search Overlay, Mini-Cart & Account
   ========================================================================== */
(function (window) {
  'use strict';

  const Soleverse = (window.Soleverse = window.Soleverse || {});
  Soleverse.components = Soleverse.components || {};

  const getCurrentFilename = () => {
    const path = window.location.pathname;
    const file = path.substring(path.lastIndexOf('/') + 1) || 'index.html';
    return file.toLowerCase();
  };

  const HeaderComponent = {
    init() {
      const mount = document.getElementById('site-header-root');
      if (!mount) return;

      const currentFile = getCurrentFilename();
      const params = new URLSearchParams(window.location.search);
      const filterParam = params.get('filter') || '';
      const icon = Soleverse.icons.get.bind(Soleverse.icons);

      const isActive = (files) => files.includes(currentFile);
      const isCollectionPage = isActive([
        'shop.html',
        'sneakers.html',
        'sports-shoes.html',
        'casual-shoes.html',
        'formal-shoes.html'
      ]) && !filterParam;

      mount.innerHTML = `
        <a href="#main-content" class="skip-link">Skip to main content</a>

        <div class="announcement-bar" role="region" aria-label="Promotional announcement">
          <span>FREE SHIPPING ON ORDERS ABOVE $100 |</span>
          <a href="shop.html">SHOP NOW</a>
        </div>

        <header class="site-header" id="site-header">
          <div class="container header-inner">
            <div class="header-left">
              <button
                type="button"
                class="hamburger-btn"
                id="mobile-menu-trigger"
                aria-label="Open navigation menu"
                aria-expanded="false"
                aria-controls="mobile-nav-drawer"
              >
                <span class="hamburger-line"></span>
                <span class="hamburger-line"></span>
                <span class="hamburger-line"></span>
              </button>

              <a href="index.html" class="brand-logo" aria-label="SOLEVERSE Home">
                SOLEVERSE<span class="brand-logo-dot" aria-hidden="true"></span>
              </a>
            </div>

            <nav class="primary-nav" aria-label="Primary">
              <ul class="nav-list">
                <li class="nav-item">
                  <a href="index.html" class="nav-link ${isActive(['index.html']) ? 'is-active' : ''}">Home</a>
                </li>
                <li class="nav-item">
                  <a href="mens-shoes.html" class="nav-link ${isActive(['mens-shoes.html']) ? 'is-active' : ''}">Men</a>
                </li>
                <li class="nav-item">
                  <a href="womens-shoes.html" class="nav-link ${isActive(['womens-shoes.html']) ? 'is-active' : ''}">Women</a>
                </li>
                <li class="nav-item">
                  <a href="kids-shoes.html" class="nav-link ${isActive(['kids-shoes.html']) ? 'is-active' : ''}">Kids</a>
                </li>
                <li class="nav-item nav-item-has-dropdown" id="nav-collections-item">
                  <a
                    href="shop.html"
                    class="nav-link ${isCollectionPage ? 'is-active' : ''}"
                    aria-haspopup="true"
                    aria-expanded="false"
                    id="nav-collections-link"
                  >
                    Collections ${icon('chevronDown', 15)}
                  </a>
                  <div class="nav-dropdown" role="menu" aria-label="Footwear Collections">
                    <div class="dropdown-links">
                      <a href="shop.html" class="dropdown-link" role="menuitem">Shop All Shoes ${icon('chevronRight', 14)}</a>
                      <a href="sneakers.html" class="dropdown-link" role="menuitem">Sneakers ${icon('chevronRight', 14)}</a>
                      <a href="sports-shoes.html" class="dropdown-link" role="menuitem">Sports &amp; Running ${icon('chevronRight', 14)}</a>
                      <a href="casual-shoes.html" class="dropdown-link" role="menuitem">Casual Shoes ${icon('chevronRight', 14)}</a>
                      <a href="formal-shoes.html" class="dropdown-link" role="menuitem">Formal Leather ${icon('chevronRight', 14)}</a>
                      <a href="shop.html?category=Boots" class="dropdown-link" role="menuitem">Boots ${icon('chevronRight', 14)}</a>
                      <a href="shop.html?category=Sandals" class="dropdown-link" role="menuitem">Sandals ${icon('chevronRight', 14)}</a>
                      <a href="shop.html?filter=bestseller" class="dropdown-link" role="menuitem">Best Sellers ${icon('chevronRight', 14)}</a>
                    </div>
                    <div class="dropdown-promo dark-surface">
                      <div>
                        <span class="dropdown-promo-tag">2026 Capsule</span>
                        <h4>AeroPulse Carbon Series</h4>
                      </div>
                      <a href="product.html?slug=aeropulse-carbon-pro" class="btn btn-accent btn-sm">Explore</a>
                    </div>
                  </div>
                </li>
                <li class="nav-item">
                  <a href="shop.html?filter=new" class="nav-link ${filterParam === 'new' ? 'is-active' : ''}">New Arrivals</a>
                </li>
                <li class="nav-item">
                  <a href="shop.html?filter=sale" class="nav-link nav-link-sale ${filterParam === 'sale' ? 'is-active' : ''}">Sale</a>
                </li>
              </ul>
            </nav>

            <div class="header-actions">
              <button
                type="button"
                class="icon-btn"
                id="search-open-btn"
                aria-label="Open product search"
                aria-expanded="false"
                aria-controls="search-overlay"
              >
                ${icon('search', 20)}
              </button>

              <button
                type="button"
                class="icon-btn"
                id="account-open-btn"
                aria-label="Account preferences and demo orders"
              >
                ${icon('user', 20)}
              </button>

              <a
                href="wishlist.html"
                class="icon-btn"
                aria-label="Wishlist"
              >
                ${icon('heart', 20)}
                <span class="icon-badge" id="header-wishlist-count" aria-live="polite">0</span>
              </a>

              <button
                type="button"
                class="icon-btn"
                id="minicart-open-btn"
                aria-label="Shopping cart"
                aria-expanded="false"
                aria-controls="minicart-drawer"
              >
                ${icon('bag', 20)}
                <span class="icon-badge is-accent" id="header-cart-count" aria-live="polite">0</span>
              </button>
            </div>
          </div>
        </header>

        <!-- Shared Backdrop -->
        <div class="backdrop" id="global-backdrop" aria-hidden="true"></div>

        <!-- Mobile Slide-Out Navigation Drawer -->
        <aside
          class="drawer drawer-left"
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div class="drawer-header">
            <a href="index.html" class="brand-logo">SOLEVERSE<span class="brand-logo-dot"></span></a>
            <button type="button" class="icon-btn" id="mobile-menu-close" aria-label="Close navigation menu">
              ${icon('x', 20)}
            </button>
          </div>
          <div class="drawer-body">
            <ul class="mobile-nav-list">
              <li class="mobile-nav-item"><a href="index.html" class="mobile-nav-link">Home ${icon('chevronRight', 16)}</a></li>
              <li class="mobile-nav-item"><a href="shop.html" class="mobile-nav-link">Shop All Shoes ${icon('chevronRight', 16)}</a></li>
              <li class="mobile-nav-item"><a href="mens-shoes.html" class="mobile-nav-link">Men's Shoes ${icon('chevronRight', 16)}</a></li>
              <li class="mobile-nav-item"><a href="womens-shoes.html" class="mobile-nav-link">Women's Shoes ${icon('chevronRight', 16)}</a></li>
              <li class="mobile-nav-item"><a href="kids-shoes.html" class="mobile-nav-link">Kids' Shoes ${icon('chevronRight', 16)}</a></li>
              <li class="mobile-nav-item">
                <button
                  type="button"
                  class="mobile-nav-link"
                  style="width:100%"
                  id="mobile-collections-toggle"
                  aria-expanded="true"
                >
                  <span>Categories</span>
                  ${icon('chevronDown', 16)}
                </button>
                <div class="mobile-subnav" id="mobile-collections-sub">
                  <a href="sneakers.html">Sneakers</a>
                  <a href="sports-shoes.html">Sports &amp; Running Shoes</a>
                  <a href="casual-shoes.html">Casual Shoes</a>
                  <a href="formal-shoes.html">Formal Leather Shoes</a>
                  <a href="shop.html?category=Boots">Boots</a>
                  <a href="shop.html?category=Sandals">Sandals</a>
                </div>
              </li>
              <li class="mobile-nav-item"><a href="shop.html?filter=new" class="mobile-nav-link">New Arrivals ${icon('chevronRight', 16)}</a></li>
              <li class="mobile-nav-item"><a href="shop.html?filter=sale" class="mobile-nav-link" style="color:var(--color-error)">Sale Offers ${icon('chevronRight', 16)}</a></li>
              <li class="mobile-nav-item"><a href="wishlist.html" class="mobile-nav-link">My Wishlist ${icon('heart', 16)}</a></li>
              <li class="mobile-nav-item"><a href="about.html" class="mobile-nav-link">About SOLEVERSE ${icon('chevronRight', 16)}</a></li>
              <li class="mobile-nav-item"><a href="contact.html" class="mobile-nav-link">Contact &amp; Support ${icon('chevronRight', 16)}</a></li>
            </ul>
          </div>
          <div class="drawer-footer">
            <a href="cart.html" class="btn btn-primary btn-block">View Shopping Cart</a>
          </div>
        </aside>

        <!-- Slide-Out Mini Cart Drawer -->
        <aside
          class="drawer drawer-right"
          id="minicart-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping cart preview"
        >
          <div class="drawer-header">
            <h2 class="drawer-title">${icon('bag', 20)} Your Bag (<span id="minicart-count-label">0</span>)</h2>
            <button type="button" class="icon-btn" id="minicart-close-btn" aria-label="Close cart drawer">
              ${icon('x', 20)}
            </button>
          </div>
          <div class="drawer-body" id="minicart-body"></div>
          <div class="drawer-footer" id="minicart-footer"></div>
        </aside>

        <!-- Live Search Overlay -->
        <div
          class="search-overlay"
          id="search-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Search SOLEVERSE footwear"
        >
          <div class="container search-overlay-inner">
            <form id="global-search-form" class="search-form-bar" role="search">
              ${icon('search', 24)}
              <label for="global-search-input" class="sr-only">Search shoes by name, category, brand, or description</label>
              <input
                type="search"
                id="global-search-input"
                class="search-input-large"
                placeholder="Search sneakers, running, leather loafers, kids..."
                autocomplete="off"
              />
              <button type="button" class="btn btn-ghost btn-sm" id="search-clear-btn" hidden>Clear</button>
              <button type="submit" class="btn btn-primary btn-sm">Search</button>
              <button type="button" class="icon-btn" id="search-close-btn" aria-label="Close search">
                ${icon('x', 22)}
              </button>
            </form>

            <div id="search-meta-area"></div>
            <div id="search-live-results"></div>
          </div>
        </div>

        <!-- Account Preferences & Demo Order History Modal -->
        <div class="modal" id="account-modal" role="dialog" aria-modal="true" aria-labelledby="account-modal-title">
          <div class="modal-dialog modal-dialog-narrow">
            <button type="button" class="modal-close" id="account-modal-close" aria-label="Close account modal">
              ${icon('x', 20)}
            </button>
            <div class="quick-view-content" id="account-modal-body"></div>
          </div>
        </div>
      `;

      this.bindEvents();
      this.updateBadges();
      this.renderMiniCart();
    },

    bindEvents() {
      const header = document.getElementById('site-header');
      const backdrop = document.getElementById('global-backdrop');
      const mobileBtn = document.getElementById('mobile-menu-trigger');
      const mobileClose = document.getElementById('mobile-menu-close');
      const mobileDrawer = document.getElementById('mobile-nav-drawer');
      const mobileSubBtn = document.getElementById('mobile-collections-toggle');
      const mobileSub = document.getElementById('mobile-collections-sub');

      const miniCartBtn = document.getElementById('minicart-open-btn');
      const miniCartClose = document.getElementById('minicart-close-btn');
      const miniCartDrawer = document.getElementById('minicart-drawer');

      const searchOpenBtn = document.getElementById('search-open-btn');
      const searchCloseBtn = document.getElementById('search-close-btn');
      const searchOverlay = document.getElementById('search-overlay');
      const searchInput = document.getElementById('global-search-input');
      const searchClearBtn = document.getElementById('search-clear-btn');
      const searchForm = document.getElementById('global-search-form');

      const accountBtn = document.getElementById('account-open-btn');
      const accountModal = document.getElementById('account-modal');
      const accountClose = document.getElementById('account-modal-close');

      // Sticky scroll elevation
      window.addEventListener(
        'scroll',
        () => {
          if (window.scrollY > 12) {
            header.classList.add('is-scrolled');
          } else {
            header.classList.remove('is-scrolled');
          }
        },
        { passive: true }
      );

      const closeAllPanels = () => {
        mobileDrawer.classList.remove('is-open');
        mobileBtn.setAttribute('aria-expanded', 'false');
        miniCartDrawer.classList.remove('is-open');
        miniCartBtn.setAttribute('aria-expanded', 'false');
        searchOverlay.classList.remove('is-open');
        searchOpenBtn.setAttribute('aria-expanded', 'false');
        accountModal.classList.remove('is-open');
        const shopSidebar = document.getElementById('shop-filter-sidebar');
        if (shopSidebar) shopSidebar.classList.remove('is-open');
        backdrop.classList.remove('is-open');
        document.body.classList.remove('modal-open');
      };

      this.closeAllPanels = closeAllPanels;

      const openMobileMenu = () => {
        closeAllPanels();
        mobileDrawer.classList.add('is-open');
        mobileBtn.setAttribute('aria-expanded', 'true');
        backdrop.classList.add('is-open');
        document.body.classList.add('modal-open');
      };

      const openMiniCart = () => {
        closeAllPanels();
        this.renderMiniCart();
        miniCartDrawer.classList.add('is-open');
        miniCartBtn.setAttribute('aria-expanded', 'true');
        backdrop.classList.add('is-open');
        document.body.classList.add('modal-open');
      };

      this.openMiniCart = openMiniCart;

      const openSearch = () => {
        closeAllPanels();
        searchOverlay.classList.add('is-open');
        searchOpenBtn.setAttribute('aria-expanded', 'true');
        backdrop.classList.add('is-open');
        document.body.classList.add('modal-open');
        this.renderSearchState(searchInput.value);
        window.setTimeout(() => searchInput.focus(), 80);
      };

      const openAccount = () => {
        closeAllPanels();
        this.renderAccountModal();
        accountModal.classList.add('is-open');
        backdrop.classList.add('is-open');
        document.body.classList.add('modal-open');
      };

      mobileBtn.addEventListener('click', openMobileMenu);
      mobileClose.addEventListener('click', closeAllPanels);
      miniCartBtn.addEventListener('click', openMiniCart);
      miniCartClose.addEventListener('click', closeAllPanels);
      searchOpenBtn.addEventListener('click', openSearch);
      searchCloseBtn.addEventListener('click', closeAllPanels);
      accountBtn.addEventListener('click', openAccount);
      accountClose.addEventListener('click', closeAllPanels);
      backdrop.addEventListener('click', closeAllPanels);

      accountModal.addEventListener('click', (e) => {
        if (e.target === accountModal) closeAllPanels();
      });

      mobileSubBtn.addEventListener('click', () => {
        const expanded = mobileSubBtn.getAttribute('aria-expanded') === 'true';
        mobileSubBtn.setAttribute('aria-expanded', String(!expanded));
        mobileSub.hidden = expanded;
      });

      // Keyboard Escape support
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          closeAllPanels();
          if (Soleverse.components.modals) {
            Soleverse.components.modals.closeAll();
          }
        }
      });

      // Search input live handler
      searchInput.addEventListener('input', () => {
        const val = searchInput.value;
        searchClearBtn.hidden = val.length === 0;
        this.renderSearchState(val);
      });

      searchClearBtn.addEventListener('click', () => {
        searchInput.value = '';
        searchClearBtn.hidden = true;
        this.renderSearchState('');
        searchInput.focus();
      });

      searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const q = searchInput.value.trim();
        if (!q) return;
        Soleverse.services.search.saveRecentSearch(q);
        window.location.href = `shop.html?q=${encodeURIComponent(q)}`;
      });

      // Delegated clicks inside Search Overlay (recent chips & clear recent)
      searchOverlay.addEventListener('click', (e) => {
        const chip = e.target.closest('[data-search-term]');
        if (chip) {
          const term = chip.getAttribute('data-search-term');
          searchInput.value = term;
          searchClearBtn.hidden = false;
          Soleverse.services.search.saveRecentSearch(term);
          this.renderSearchState(term);
          return;
        }
        if (e.target.closest('#clear-recent-searches-btn')) {
          Soleverse.services.search.clearRecentSearches();
          this.renderSearchState(searchInput.value);
        }
      });

      // Delegated clicks inside Mini-Cart Drawer
      miniCartDrawer.addEventListener('click', (e) => {
        const inc = e.target.closest('[data-minicart-inc]');
        if (inc) {
          const key = inc.getAttribute('data-minicart-inc');
          const qty = Number(inc.getAttribute('data-qty')) + 1;
          const res = Soleverse.services.cart.updateQuantity(key, qty);
          if (!res.ok) Soleverse.components.toast.show(res.message, 'error');
          return;
        }
        const dec = e.target.closest('[data-minicart-dec]');
        if (dec) {
          const key = dec.getAttribute('data-minicart-dec');
          const qty = Number(dec.getAttribute('data-qty')) - 1;
          if (qty < 1) {
            Soleverse.services.cart.removeItem(key);
            Soleverse.components.toast.show('Item removed from cart.');
          } else {
            Soleverse.services.cart.updateQuantity(key, qty);
          }
          return;
        }
        const rem = e.target.closest('[data-minicart-remove]');
        if (rem) {
          const key = rem.getAttribute('data-minicart-remove');
          Soleverse.services.cart.removeItem(key);
          Soleverse.components.toast.show('Item removed from cart.');
        }
      });

      // Listen for state updates
      window.addEventListener('soleverse:cart-updated', () => {
        this.updateBadges(true);
        this.renderMiniCart();
      });
      window.addEventListener('soleverse:wishlist-updated', () => {
        this.updateBadges(false, true);
      });
    },

    updateBadges(bumpCart = false, bumpWish = false) {
      const cartEl = document.getElementById('header-cart-count');
      const wishEl = document.getElementById('header-wishlist-count');
      if (cartEl) {
        cartEl.textContent = String(Soleverse.services.cart.getItemCount());
        if (bumpCart) {
          cartEl.classList.add('bump');
          window.setTimeout(() => cartEl.classList.remove('bump'), 250);
        }
      }
      if (wishEl) {
        wishEl.textContent = String(Soleverse.services.wishlist.getCount());
        if (bumpWish) {
          wishEl.classList.add('bump');
          window.setTimeout(() => wishEl.classList.remove('bump'), 250);
        }
      }
    },

    renderMiniCart() {
      const body = document.getElementById('minicart-body');
      const footer = document.getElementById('minicart-footer');
      const countLabel = document.getElementById('minicart-count-label');
      if (!body || !footer) return;

      const totals = Soleverse.services.cart.calculateTotals('standard');
      const fmt = Soleverse.utils.formatCurrency;
      const esc = Soleverse.utils.escapeHtml;
      const icon = Soleverse.icons.get.bind(Soleverse.icons);

      if (countLabel) countLabel.textContent = String(totals.totalItems);

      if (totals.items.length === 0) {
        body.innerHTML = `
          <div style="text-align:center;padding:3rem 1rem;">
            <div class="empty-state-icon" style="margin-inline:auto;">${icon('bag', 28)}</div>
            <h3 style="margin-bottom:0.5rem;">Your bag is empty</h3>
            <p style="color:var(--color-muted-accessible);font-size:var(--text-sm);margin-bottom:1.5rem;">
              Explore our handcrafted sneakers, performance runners, and Italian leather silhouettes.
            </p>
            <a href="shop.html" class="btn btn-primary btn-sm">Explore Footwear</a>
          </div>
        `;
        footer.innerHTML = '';
        return;
      }

      const freeShipMsg =
        totals.remainingForFreeShipCents === 0
          ? '<strong>Complimentary Standard Shipping unlocked!</strong>'
          : `Add <strong>${fmt(totals.remainingForFreeShipCents)}</strong> more for <strong>FREE Standard Shipping</strong>`;

      body.innerHTML = `
        <div class="free-ship-banner">
          <div>${freeShipMsg}</div>
          <div class="free-ship-track">
            <div class="free-ship-fill ${
              totals.remainingForFreeShipCents === 0 ? 'is-complete' : ''
            }" style="width:${totals.freeShipProgressPercent}%"></div>
          </div>
        </div>
        <div>
          ${totals.items
            .map(
              (item) => `
            <div class="mini-cart-item">
              <a href="product.html?slug=${encodeURIComponent(item.slug)}">
                <img
                  src="${esc(item.image)}"
                  alt="${esc(item.name)}"
                  class="mini-cart-thumb"
                  width="76"
                  height="84"
                  onerror="this.onerror=null;this.src='${Soleverse.data.FALLBACK_IMAGE}'"
                />
              </a>
              <div class="mini-cart-meta">
                <div>
                  <a href="product.html?slug=${encodeURIComponent(item.slug)}" class="mini-cart-title">${esc(
                item.name
              )}</a>
                  <div class="mini-cart-variant">Color: ${esc(item.color)} &bull; Size: US ${esc(
                item.size
              )}</div>
                </div>
                <div class="mini-cart-controls">
                  <div class="qty-stepper" style="height:32px;">
                    <button type="button" class="qty-btn" style="width:28px;" data-minicart-dec="${esc(
                      item.variantKey
                    )}" data-qty="${item.quantity}" aria-label="Decrease quantity">&minus;</button>
                    <span class="qty-value" style="min-width:26px;font-size:0.8rem;">${item.quantity}</span>
                    <button type="button" class="qty-btn" style="width:28px;" data-minicart-inc="${esc(
                      item.variantKey
                    )}" data-qty="${item.quantity}" aria-label="Increase quantity" ${
                item.quantity >= item.maxStock ? 'disabled' : ''
              }>+</button>
                  </div>
                  <div style="display:flex;align-items:center;gap:0.65rem;">
                    <strong style="font-size:var(--text-sm);">${fmt(item.lineSubtotalCents)}</strong>
                    <button type="button" class="icon-btn" style="width:28px;height:28px;" data-minicart-remove="${esc(
                      item.variantKey
                    )}" aria-label="Remove ${esc(item.name)}">
                      ${icon('trash', 15)}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          `
            )
            .join('')}
        </div>
      `;

      footer.innerHTML = `
        <div style="display:flex;justify-content:space-between;margin-bottom:0.85rem;font-family:var(--font-heading);font-weight:700;">
          <span>Subtotal</span>
          <span>${fmt(totals.subtotalCents)}</span>
        </div>
        <p style="font-size:var(--text-xs);color:var(--color-muted-accessible);margin-bottom:1rem;">
          Shipping, taxes, and coupon codes calculated at cart &amp; checkout.
        </p>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.65rem;">
          <a href="cart.html" class="btn btn-outline btn-sm">View Cart</a>
          <a href="checkout.html" class="btn btn-primary btn-sm">Checkout</a>
        </div>
      `;
    },

    renderSearchState(rawQuery) {
      const metaArea = document.getElementById('search-meta-area');
      const resultsArea = document.getElementById('search-live-results');
      if (!metaArea || !resultsArea) return;

      const query = String(rawQuery || '').trim();
      const searchSvc = Soleverse.services.search;
      const esc = Soleverse.utils.escapeHtml;
      const fmt = Soleverse.utils.formatCurrency;

      if (!query) {
        const recents = searchSvc.getRecentSearches();
        metaArea.innerHTML = `
          ${
            recents.length > 0
              ? `
            <div style="margin-top:1.25rem;">
              <div style="display:flex;align-items:center;justify-content:space-between;">
                <span class="form-label">Recent Searches</span>
                <button type="button" id="clear-recent-searches-btn" class="cart-text-btn">Clear history</button>
              </div>
              <div class="search-chips">
                ${recents
                  .map(
                    (term) =>
                      `<button type="button" class="search-chip" data-search-term="${esc(term)}">${esc(
                        term
                      )}</button>`
                  )
                  .join('')}
              </div>
            </div>
          `
              : ''
          }
          <div style="margin-top:1.25rem;">
            <span class="form-label">Popular Searches</span>
            <div class="search-chips">
              ${searchSvc.POPULAR_TERMS.map(
                (term) =>
                  `<button type="button" class="search-chip" data-search-term="${esc(term)}">${esc(
                    term
                  )}</button>`
              ).join('')}
            </div>
          </div>
        `;
        resultsArea.innerHTML = '';
        return;
      }

      const matches = searchSvc.search(query, 8);
      metaArea.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:space-between;margin-top:1.25rem;">
          <span style="font-size:var(--text-sm);color:var(--color-muted-accessible);">
            Found <strong>${matches.length}${matches.length === 8 ? '+' : ''}</strong> matching products for &ldquo;${esc(
        query
      )}&rdquo;
          </span>
          <a href="shop.html?q=${encodeURIComponent(query)}" class="link-arrow" style="font-size:0.75rem;">
            View All Results
          </a>
        </div>
      `;

      if (matches.length === 0) {
        resultsArea.innerHTML = `
          <div style="padding:2rem 0;text-align:center;">
            <p style="font-weight:600;margin-bottom:0.4rem;">No footwear matched &ldquo;${esc(query)}&rdquo;</p>
            <p style="font-size:var(--text-sm);color:var(--color-muted-accessible);">
              Try searching for &ldquo;Running&rdquo;, &ldquo;Sneakers&rdquo;, &ldquo;Loafer&rdquo;, &ldquo;Boot&rdquo;, or &ldquo;Kids&rdquo;.
            </p>
          </div>
        `;
        return;
      }

      resultsArea.innerHTML = `
        <div class="search-suggestions-grid">
          ${matches
            .map(
              (p) => `
            <a href="product.html?slug=${encodeURIComponent(p.slug)}" class="search-result-item">
              <img
                src="${esc(p.images[0])}"
                alt="${esc(p.name)}"
                width="64"
                height="64"
                onerror="this.onerror=null;this.src='${Soleverse.data.FALLBACK_IMAGE}'"
              />
              <div>
                <div style="font-size:0.7rem;color:var(--color-muted-accessible);text-transform:uppercase;font-weight:600;">
                  ${searchSvc.highlightText(p.brand, query)} &bull; ${searchSvc.highlightText(
                p.category,
                query
              )}
                </div>
                <div style="font-family:var(--font-heading);font-weight:700;font-size:var(--text-sm);">
                  ${searchSvc.highlightText(p.name, query)}
                </div>
                <div style="font-size:var(--text-sm);font-weight:700;margin-top:2px;">
                  ${fmt(p.priceCents)}
                </div>
              </div>
            </a>
          `
            )
            .join('')}
        </div>
      `;
    },

    renderAccountModal() {
      const container = document.getElementById('account-modal-body');
      if (!container) return;
      const storage = Soleverse.services.storage;
      const prefs = storage.getUserPrefs();
      const orders = storage.get(storage.KEYS.DEMO_ORDERS, []);
      const esc = Soleverse.utils.escapeHtml;
      const fmt = Soleverse.utils.formatCurrency;

      container.innerHTML = `
        <div>
          <span class="eyebrow">Preferences &amp; History</span>
          <h2 id="account-modal-title" style="font-size:var(--text-xl);">My SOLEVERSE Profile</h2>
          <p style="font-size:var(--text-sm);color:var(--color-muted-accessible);margin-top:0.25rem;">
            Saved locally in your browser via LocalStorage for a personalized shopping experience.
          </p>
        </div>

        <form id="account-prefs-form" style="display:grid;gap:1rem;">
          <div class="form-grid-2">
            <div class="form-group">
              <label class="form-label" for="pref-name">Preferred Name</label>
              <input type="text" id="pref-name" class="form-input" value="${esc(prefs.displayName || '')}" placeholder="Alex Mercer" />
            </div>
            <div class="form-group">
              <label class="form-label" for="pref-size-sys">Preferred Size Display</label>
              <select id="pref-size-sys" class="form-select">
                <option value="US" ${prefs.sizeSystem === 'US' ? 'selected' : ''}>US Sizing (Default)</option>
                <option value="EU" ${prefs.sizeSystem === 'EU' ? 'selected' : ''}>EU Sizing Reference</option>
                <option value="UK" ${prefs.sizeSystem === 'UK' ? 'selected' : ''}>UK Sizing Reference</option>
              </select>
            </div>
          </div>
          <button type="submit" class="btn btn-primary btn-sm" style="justify-self:start;">Save Preferences</button>
        </form>

        <div style="border-top:1px solid var(--color-border);padding-top:1rem;">
          <h3 style="font-size:var(--text-base);margin-bottom:0.75rem;">Recent Demo Orders (${orders.length})</h3>
          ${
            orders.length === 0
              ? `<p style="font-size:var(--text-sm);color:var(--color-muted-accessible);">No demo orders placed yet. Complete checkout to view your order receipt history here.</p>`
              : `<div style="display:grid;gap:0.65rem;max-height:220px;overflow-y:auto;">
                  ${orders
                    .slice(0, 5)
                    .map(
                      (ord) => `
                    <a href="order-success.html?order=${encodeURIComponent(
                      ord.orderRef
                    )}" style="display:flex;justify-content:space-between;align-items:center;padding:0.75rem;border:1px solid var(--color-border);border-radius:var(--radius-xs);background:var(--color-bg);">
                      <div>
                        <strong style="font-size:var(--text-sm);">${esc(ord.orderRef)}</strong>
                        <div style="font-size:var(--text-xs);color:var(--color-muted-accessible);">${esc(
                          new Date(ord.createdAt).toLocaleDateString()
                        )} &bull; ${ord.totalItems} item(s)</div>
                      </div>
                      <span style="font-weight:700;font-size:var(--text-sm);">${fmt(
                        ord.totals.grandTotalCents
                      )}</span>
                    </a>
                  `
                    )
                    .join('')}
                </div>`
          }
        </div>
      `;

      const form = document.getElementById('account-prefs-form');
      if (form) {
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          const displayName = document.getElementById('pref-name').value.trim();
          const sizeSystem = document.getElementById('pref-size-sys').value;
          storage.saveUserPrefs({ displayName, sizeSystem });
          Soleverse.components.toast.show('Preferences saved successfully.', 'success');
          this.closeAllPanels();
        });
      }
    }
  };

  Soleverse.components.header = HeaderComponent;
})(window);
