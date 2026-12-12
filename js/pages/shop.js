/* ==========================================================================
   SOLEVERSE — Shop & Category Product Listing Controller
   Supports 9 Combined Filters, 6 Sort Modes, Live Search & Mobile Drawer
   ========================================================================== */
(function (window) {
  'use strict';

  const Soleverse = (window.Soleverse = window.Soleverse || {});
  Soleverse.pages = Soleverse.pages || {};

  const ALL_CATEGORIES = [
    'Sneakers',
    'Running Shoes',
    'Basketball Shoes',
    'Sports Shoes',
    'Casual Shoes',
    'Formal Shoes',
    'Boots',
    'Sandals',
    "Kids' Footwear"
  ];

  const ALL_GENDERS = ['Men', 'Women', 'Kids', 'Unisex'];

  const ALL_BRANDS = [
    'SOLEVERSE Atelier',
    'SOLEVERSE Performance',
    'Aether Run',
    'Maison Milano',
    'Nordic Stride',
    'CourtCraft'
  ];

  const ALL_SIZES = [
    '6', '6.5', '7', '7.5', '8', '8.5', '9', '9.5',
    '10', '10.5', '11', '12', '13', '1Y', '2Y', '3Y', '4Y', '5Y', '6Y'
  ];

  const ALL_COLORS = [
    { name: 'Black', hex: '#171717' },
    { name: 'White', hex: '#FFFFFF' },
    { name: 'Ivory', hex: '#EFECE4' },
    { name: 'Tan', hex: '#A97142' },
    { name: 'Grey', hex: '#80848A' },
    { name: 'Navy', hex: '#1E3A8A' },
    { name: 'Crimson', hex: '#C82333' },
    { name: 'Burgundy', hex: '#6B1D24' },
    { name: 'Olive', hex: '#556B2F' },
    { name: 'Coral', hex: '#F46A6A' },
    { name: 'Volt', hex: '#84CC16' }
  ];

  const ShopPage = {
    state: {
      query: '',
      categories: [],
      genders: [],
      brands: [],
      sizes: [],
      colors: [],
      collection: '',
      minPrice: '',
      maxPrice: '',
      minRating: 0,
      inStockOnly: false,
      minDiscount: 0,
      onlyNew: false,
      onlyBestSeller: false,
      sortBy: 'featured'
    },

    init() {
      const mainEl = document.getElementById('main-content');
      if (!mainEl) return;

      this.hydrateInitialState(mainEl);
      this.renderSidebar();
      this.bindToolbarEvents();
      this.applyAndRender();
    },

    hydrateInitialState(mainEl) {
      const presetGender = mainEl.getAttribute('data-preset-gender');
      const presetCategory = mainEl.getAttribute('data-preset-category');
      const params = new URLSearchParams(window.location.search);

      if (presetGender) this.state.genders = [presetGender];
      if (presetCategory) this.state.categories = [presetCategory];

      if (params.get('q')) {
        this.state.query = params.get('q').trim();
      }
      if (params.get('category')) {
        const cat = params.get('category');
        if (!this.state.categories.includes(cat)) this.state.categories.push(cat);
      }
      if (params.get('gender')) {
        const gen = params.get('gender');
        if (!this.state.genders.includes(gen)) this.state.genders.push(gen);
      }
      if (params.get('collection')) {
        this.state.collection = params.get('collection');
      }

      const specialFilter = params.get('filter');
      if (specialFilter === 'new') {
        this.state.onlyNew = true;
        this.state.sortBy = 'newest';
      } else if (specialFilter === 'sale') {
        this.state.minDiscount = 1;
      } else if (specialFilter === 'bestseller') {
        this.state.onlyBestSeller = true;
        this.state.sortBy = 'bestselling';
      }

      const sortSelect = document.getElementById('shop-sort-select');
      if (sortSelect) sortSelect.value = this.state.sortBy;

      // Update dynamic heading when search query or special filter is active on shop.html
      const headingEl = document.getElementById('shop-page-heading');
      const descEl = document.getElementById('shop-page-desc');
      if (headingEl && window.location.pathname.toLowerCase().endsWith('shop.html')) {
        if (this.state.query) {
          headingEl.textContent = `Search Results: “${this.state.query}”`;
          if (descEl) descEl.textContent = 'Explore matching footwear across all SOLEVERSE collections.';
        } else if (specialFilter === 'new') {
          headingEl.textContent = 'New Arrivals';
          if (descEl) descEl.textContent = 'Freshly released silhouettes from our Milan atelier and performance lab.';
        } else if (specialFilter === 'sale') {
          headingEl.textContent = 'Seasonal Archive Sale';
          if (descEl) descEl.textContent = 'Limited-edition colorways and past-season icons at privileged pricing.';
        } else if (this.state.collection) {
          headingEl.textContent = this.state.collection;
        }
      }
    },

    renderSidebar() {
      const sidebar = document.getElementById('shop-filter-sidebar');
      if (!sidebar) return;
      const esc = Soleverse.utils.escapeHtml;
      const icon = Soleverse.icons.get.bind(Soleverse.icons);

      sidebar.innerHTML = `
        <div class="sidebar-mobile-header">
          <strong style="font-family:var(--font-heading);font-size:var(--text-md);">Filter Footwear</strong>
          <button type="button" class="icon-btn" id="mobile-filter-close" aria-label="Close filters">
            ${icon('x', 20)}
          </button>
        </div>

        <!-- Inline Search Filter -->
        <div class="filter-group">
          <label class="filter-title" for="shop-inline-search">Keyword Search</label>
          <input
            type="search"
            id="shop-inline-search"
            class="price-mini-input"
            placeholder="Filter by name, brand..."
            value="${esc(this.state.query)}"
          />
        </div>

        <!-- 1. Category -->
        <div class="filter-group">
          <div class="filter-title">1. Category</div>
          <div class="filter-options">
            ${ALL_CATEGORIES.map(
              (cat) => `
              <label class="filter-checkbox-label">
                <input
                  type="checkbox"
                  name="filter-category"
                  value="${esc(cat)}"
                  ${this.state.categories.includes(cat) ? 'checked' : ''}
                />
                <span>${esc(cat)}</span>
              </label>
            `
            ).join('')}
          </div>
        </div>

        <!-- 2. Gender -->
        <div class="filter-group">
          <div class="filter-title">2. Gender</div>
          <div class="filter-options">
            ${ALL_GENDERS.map(
              (g) => `
              <label class="filter-checkbox-label">
                <input
                  type="checkbox"
                  name="filter-gender"
                  value="${esc(g)}"
                  ${this.state.genders.includes(g) ? 'checked' : ''}
                />
                <span>${esc(g)}</span>
              </label>
            `
            ).join('')}
          </div>
        </div>

        <!-- 3. Price Range -->
        <div class="filter-group">
          <div class="filter-title">3. Price Range (USD)</div>
          <div class="price-inputs-row">
            <input
              type="number"
              id="filter-min-price"
              class="price-mini-input"
              placeholder="Min $"
              min="0"
              max="500"
              aria-label="Minimum price in dollars"
              value="${esc(this.state.minPrice)}"
            />
            <span>&ndash;</span>
            <input
              type="number"
              id="filter-max-price"
              class="price-mini-input"
              placeholder="Max $"
              min="0"
              max="500"
              aria-label="Maximum price in dollars"
              value="${esc(this.state.maxPrice)}"
            />
          </div>
        </div>

        <!-- 4. Shoe Size -->
        <div class="filter-group">
          <div class="filter-title">4. US Shoe Size</div>
          <div class="filter-size-grid">
            ${ALL_SIZES.map(
              (sz) => `
              <button
                type="button"
                class="filter-size-btn ${this.state.sizes.includes(sz) ? 'is-active' : ''}"
                data-filter-size="${esc(sz)}"
                aria-pressed="${this.state.sizes.includes(sz) ? 'true' : 'false'}"
              >${esc(sz)}</button>
            `
            ).join('')}
          </div>
        </div>

        <!-- 5. Color -->
        <div class="filter-group">
          <div class="filter-title">5. Color</div>
          <div class="filter-color-grid">
            ${ALL_COLORS.map(
              (c) => `
              <button
                type="button"
                class="filter-color-btn ${this.state.colors.includes(c.name) ? 'is-active' : ''}"
                style="background-color:${esc(c.hex)};"
                title="${esc(c.name)}"
                aria-label="Filter by color ${esc(c.name)}"
                aria-pressed="${this.state.colors.includes(c.name) ? 'true' : 'false'}"
                data-filter-color="${esc(c.name)}"
              ></button>
            `
            ).join('')}
          </div>
        </div>

        <!-- 6. Brand -->
        <div class="filter-group">
          <div class="filter-title">6. Brand</div>
          <div class="filter-options">
            ${ALL_BRANDS.map(
              (b) => `
              <label class="filter-checkbox-label">
                <input
                  type="checkbox"
                  name="filter-brand"
                  value="${esc(b)}"
                  ${this.state.brands.includes(b) ? 'checked' : ''}
                />
                <span>${esc(b)}</span>
              </label>
            `
            ).join('')}
          </div>
        </div>

        <!-- 7. Customer Rating -->
        <div class="filter-group">
          <div class="filter-title">7. Minimum Rating</div>
          <div class="filter-options">
            ${[
              { label: '4.8 ★ & Up', val: 4.8 },
              { label: '4.7 ★ & Up', val: 4.7 },
              { label: '4.5 ★ & Up', val: 4.5 },
              { label: 'All Ratings', val: 0 }
            ]
              .map(
                (r) => `
              <label class="filter-checkbox-label">
                <input
                  type="radio"
                  name="filter-rating"
                  value="${r.val}"
                  ${Number(this.state.minRating) === r.val ? 'checked' : ''}
                />
                <span>${esc(r.label)}</span>
              </label>
            `
              )
              .join('')}
          </div>
        </div>

        <!-- 8. Availability -->
        <div class="filter-group">
          <div class="filter-title">8. Availability</div>
          <label class="filter-checkbox-label">
            <input
              type="checkbox"
              id="filter-instock"
              ${this.state.inStockOnly ? 'checked' : ''}
            />
            <span>Ready to Ship (10+ Pairs In Stock)</span>
          </label>
        </div>

        <!-- 9. Discount -->
        <div class="filter-group" style="border-bottom:none;">
          <div class="filter-title">9. Discount &amp; Offers</div>
          <div class="filter-options">
            ${[
              { label: 'All Footwear', val: 0 },
              { label: 'On Sale (Any Discount)', val: 1 },
              { label: '15% Off or More', val: 15 },
              { label: '20% Off or More', val: 20 }
            ]
              .map(
                (d) => `
              <label class="filter-checkbox-label">
                <input
                  type="radio"
                  name="filter-discount"
                  value="${d.val}"
                  ${Number(this.state.minDiscount) === d.val ? 'checked' : ''}
                />
                <span>${esc(d.label)}</span>
              </label>
            `
              )
              .join('')}
          </div>
        </div>

        <button type="button" class="btn btn-outline btn-sm btn-block" id="sidebar-reset-all" style="margin-top:0.5rem;">
          Clear All Filters
        </button>
      `;

      this.bindSidebarEvents(sidebar);
    },

    bindSidebarEvents(sidebar) {
      const closeBtn = document.getElementById('mobile-filter-close');
      if (closeBtn) {
        closeBtn.addEventListener('click', () => {
          sidebar.classList.remove('is-open');
          const backdrop = document.getElementById('global-backdrop');
          if (backdrop) backdrop.classList.remove('is-open');
          document.body.classList.remove('modal-open');
        });
      }

      const inlineSearch = document.getElementById('shop-inline-search');
      if (inlineSearch) {
        inlineSearch.addEventListener('input', () => {
          this.state.query = inlineSearch.value.trim();
          this.applyAndRender();
        });
      }

      sidebar.addEventListener('change', (e) => {
        const t = e.target;
        if (t.name === 'filter-category') {
          this.state.categories = Array.from(
            sidebar.querySelectorAll('input[name="filter-category"]:checked')
          ).map((el) => el.value);
        } else if (t.name === 'filter-gender') {
          this.state.genders = Array.from(
            sidebar.querySelectorAll('input[name="filter-gender"]:checked')
          ).map((el) => el.value);
        } else if (t.name === 'filter-brand') {
          this.state.brands = Array.from(
            sidebar.querySelectorAll('input[name="filter-brand"]:checked')
          ).map((el) => el.value);
        } else if (t.name === 'filter-rating') {
          this.state.minRating = Number(t.value) || 0;
        } else if (t.name === 'filter-discount') {
          this.state.minDiscount = Number(t.value) || 0;
        } else if (t.id === 'filter-instock') {
          this.state.inStockOnly = t.checked;
        }
        this.applyAndRender();
      });

      ['filter-min-price', 'filter-max-price'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
          el.addEventListener('input', () => {
            this.state.minPrice = document.getElementById('filter-min-price').value.trim();
            this.state.maxPrice = document.getElementById('filter-max-price').value.trim();
            this.applyAndRender();
          });
        }
      });

      sidebar.addEventListener('click', (e) => {
        const sizeBtn = e.target.closest('[data-filter-size]');
        if (sizeBtn) {
          const sz = sizeBtn.getAttribute('data-filter-size');
          if (this.state.sizes.includes(sz)) {
            this.state.sizes = this.state.sizes.filter((s) => s !== sz);
          } else {
            this.state.sizes.push(sz);
          }
          sizeBtn.classList.toggle('is-active', this.state.sizes.includes(sz));
          sizeBtn.setAttribute('aria-pressed', String(this.state.sizes.includes(sz)));
          this.applyAndRender();
          return;
        }

        const colorBtn = e.target.closest('[data-filter-color]');
        if (colorBtn) {
          const col = colorBtn.getAttribute('data-filter-color');
          if (this.state.colors.includes(col)) {
            this.state.colors = this.state.colors.filter((c) => c !== col);
          } else {
            this.state.colors.push(col);
          }
          colorBtn.classList.toggle('is-active', this.state.colors.includes(col));
          colorBtn.setAttribute('aria-pressed', String(this.state.colors.includes(col)));
          this.applyAndRender();
          return;
        }

        if (e.target.closest('#sidebar-reset-all')) {
          this.resetAllFilters();
        }
      });
    },

    bindToolbarEvents() {
      const sortSelect = document.getElementById('shop-sort-select');
      if (sortSelect) {
        sortSelect.addEventListener('change', () => {
          this.state.sortBy = sortSelect.value;
          this.applyAndRender();
        });
      }

      const mobileFilterBtn = document.getElementById('mobile-filter-open');
      const sidebar = document.getElementById('shop-filter-sidebar');
      const backdrop = document.getElementById('global-backdrop');

      if (mobileFilterBtn && sidebar) {
        mobileFilterBtn.addEventListener('click', () => {
          sidebar.classList.add('is-open');
          if (backdrop) backdrop.classList.add('is-open');
          document.body.classList.add('modal-open');
        });
      }

      const activeBar = document.getElementById('active-filters-bar');
      if (activeBar) {
        activeBar.addEventListener('click', (e) => {
          const rem = e.target.closest('[data-remove-chip]');
          if (rem) {
            const type = rem.getAttribute('data-remove-chip');
            const val = rem.getAttribute('data-val');
            this.removeSingleFilter(type, val);
            return;
          }
          if (e.target.closest('#clear-all-chips-btn')) {
            this.resetAllFilters();
          }
        });
      }

      const gridWrap = document.getElementById('shop-products-grid');
      if (gridWrap) {
        gridWrap.addEventListener('click', (e) => {
          if (e.target.closest('#empty-reset-filters-btn')) {
            this.resetAllFilters();
          }
        });
      }
    },

    removeSingleFilter(type, val) {
      if (type === 'query') this.state.query = '';
      if (type === 'collection') this.state.collection = '';
      if (type === 'onlyNew') this.state.onlyNew = false;
      if (type === 'onlyBestSeller') this.state.onlyBestSeller = false;
      if (type === 'category') this.state.categories = this.state.categories.filter((c) => c !== val);
      if (type === 'gender') this.state.genders = this.state.genders.filter((g) => g !== val);
      if (type === 'brand') this.state.brands = this.state.brands.filter((b) => b !== val);
      if (type === 'size') this.state.sizes = this.state.sizes.filter((s) => s !== val);
      if (type === 'color') this.state.colors = this.state.colors.filter((c) => c !== val);
      if (type === 'price') {
        this.state.minPrice = '';
        this.state.maxPrice = '';
      }
      if (type === 'rating') this.state.minRating = 0;
      if (type === 'instock') this.state.inStockOnly = false;
      if (type === 'discount') this.state.minDiscount = 0;

      this.renderSidebar();
      this.applyAndRender();
    },

    resetAllFilters() {
      this.state = {
        ...this.state,
        query: '',
        categories: [],
        genders: [],
        brands: [],
        sizes: [],
        colors: [],
        collection: '',
        minPrice: '',
        maxPrice: '',
        minRating: 0,
        inStockOnly: false,
        minDiscount: 0,
        onlyNew: false,
        onlyBestSeller: false
      };
      this.renderSidebar();
      this.applyAndRender();
      Soleverse.components.toast.show('All filters cleared.');
    },

    getFilteredAndSortedProducts() {
      const s = this.state;
      let list = s.query
        ? Soleverse.services.search.search(s.query, 100)
        : [...Soleverse.data.PRODUCTS];

      list = list.filter((p) => {
        // Collection filter
        if (s.collection && p.collection !== s.collection) return false;
        if (s.onlyNew && !p.newArrival) return false;
        if (s.onlyBestSeller && !p.bestSeller) return false;

        // 1. Category (note: 'Sports Shoes' matches p.isSports || Running || Basketball)
        if (s.categories.length > 0) {
          const catMatch = s.categories.some((cat) => {
            if (cat === 'Sports Shoes') return Boolean(p.isSports);
            return p.category === cat;
          });
          if (!catMatch) return false;
        }

        // 2. Gender ('Men' or 'Women' also includes 'Unisex' footwear unless strictly 'Kids')
        if (s.genders.length > 0) {
          const genderMatch = s.genders.some((g) => {
            if (g === 'Men' || g === 'Women') {
              return p.gender === g || p.gender === 'Unisex';
            }
            return p.gender === g;
          });
          if (!genderMatch) return false;
        }

        // 3. Price Range
        const priceDollars = p.priceCents / 100;
        if (s.minPrice !== '' && Number.isFinite(Number(s.minPrice))) {
          if (priceDollars < Number(s.minPrice)) return false;
        }
        if (s.maxPrice !== '' && Number.isFinite(Number(s.maxPrice))) {
          if (priceDollars > Number(s.maxPrice)) return false;
        }

        // 4. Sizes
        if (s.sizes.length > 0) {
          const hasSize = s.sizes.some((sz) => p.sizes.includes(sz));
          if (!hasSize) return false;
        }

        // 5. Colors
        if (s.colors.length > 0) {
          const prodColors = p.colors.map((c) => c.name.toLowerCase());
          const hasCol = s.colors.some((c) => prodColors.includes(c.toLowerCase()));
          if (!hasCol) return false;
        }

        // 6. Brands
        if (s.brands.length > 0 && !s.brands.includes(p.brand)) return false;

        // 7. Rating
        if (s.minRating > 0 && p.rating < s.minRating) return false;

        // 8. Availability
        if (s.inStockOnly && p.stock < 10) return false;

        // 9. Discount
        if (s.minDiscount > 0 && p.discount < s.minDiscount) return false;

        return true;
      });

      // Sorting (unless pure relevance on search with 'featured')
      if (!(s.query && s.sortBy === 'featured')) {
        list.sort((a, b) => {
          switch (s.sortBy) {
            case 'newest':
              return Number(b.newArrival) - Number(a.newArrival) || b.id.localeCompare(a.id);
            case 'price-asc':
              return a.priceCents - b.priceCents;
            case 'price-desc':
              return b.priceCents - a.priceCents;
            case 'bestselling':
              return Number(b.bestSeller) - Number(a.bestSeller) || b.reviewCount - a.reviewCount;
            case 'rating':
              return b.rating - a.rating || b.reviewCount - a.reviewCount;
            case 'featured':
            default:
              return Number(b.featured) - Number(a.featured) || Number(b.bestSeller) - Number(a.bestSeller);
          }
        });
      }

      return list;
    },

    renderActiveChips() {
      const bar = document.getElementById('active-filters-bar');
      if (!bar) return;
      const s = this.state;
      const esc = Soleverse.utils.escapeHtml;
      const chips = [];

      const pushChip = (label, type, val = '') => {
        chips.push(`
          <button type="button" class="active-filter-chip" data-remove-chip="${esc(type)}" data-val="${esc(val)}" aria-label="Remove filter ${esc(label)}">
            <span>${esc(label)}</span>
            <span aria-hidden="true">&times;</span>
          </button>
        `);
      };

      if (s.query) pushChip(`Search: “${s.query}”`, 'query');
      if (s.collection) pushChip(s.collection, 'collection');
      if (s.onlyNew) pushChip('New Arrivals', 'onlyNew');
      if (s.onlyBestSeller) pushChip('Best Sellers', 'onlyBestSeller');
      s.categories.forEach((c) => pushChip(c, 'category', c));
      s.genders.forEach((g) => pushChip(g, 'gender', g));
      s.brands.forEach((b) => pushChip(b, 'brand', b));
      s.sizes.forEach((sz) => pushChip(`Size US ${sz}`, 'size', sz));
      s.colors.forEach((c) => pushChip(`Color: ${c}`, 'color', c));
      if (s.minPrice !== '' || s.maxPrice !== '') {
        pushChip(`$${s.minPrice || '0'} – $${s.maxPrice || '500+'}`, 'price');
      }
      if (s.minRating > 0) pushChip(`${s.minRating}★ & Up`, 'rating');
      if (s.inStockOnly) pushChip('10+ In Stock', 'instock');
      if (s.minDiscount > 0) {
        pushChip(s.minDiscount === 1 ? 'On Sale' : `${s.minDiscount}%+ Off`, 'discount');
      }

      if (chips.length === 0) {
        bar.innerHTML = '';
        return;
      }

      bar.innerHTML = `
        ${chips.join('')}
        <button type="button" class="clear-filters-btn" id="clear-all-chips-btn">Clear All</button>
      `;
    },

    applyAndRender() {
      const results = this.getFilteredAndSortedProducts();
      const totalCatalog = Soleverse.data.PRODUCTS.length;
      const countEl = document.getElementById('shop-product-count');
      const gridEl = document.getElementById('shop-products-grid');

      if (countEl) {
        countEl.textContent = `Showing ${results.length} of ${totalCatalog} products`;
      }

      this.renderActiveChips();

      if (!gridEl) return;
      if (results.length === 0) {
        gridEl.innerHTML = `
          <div class="empty-state" style="grid-column: 1 / -1;">
            <div class="empty-state-icon">${Soleverse.icons.get('search', 30)}</div>
            <h2>No Matching Footwear Found</h2>
            <p>We couldn't find any shoes matching your current combination of filters or search keywords.</p>
            <button type="button" class="btn btn-primary" id="empty-reset-filters-btn">Reset All Filters</button>
          </div>
        `;
        return;
      }

      gridEl.innerHTML = results
        .map((p, idx) => Soleverse.components.productCard.render(p, { eager: idx < 6 }))
        .join('');
    }
  };

  Soleverse.pages.shop = ShopPage;
})(window);
