/* ==========================================================================
   SOLEVERSE — Product Search & Live Suggestion Engine
   ========================================================================== */
(function (window) {
  'use strict';

  const Soleverse = (window.Soleverse = window.Soleverse || {});
  Soleverse.services = Soleverse.services || {};

  const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  const SearchService = {
    POPULAR_TERMS: [
      'Running',
      'Minimalist Leather',
      'Sneakers',
      'Chelsea Boot',
      'Women Knit',
      'Formal Oxford',
      'Basketball',
      'Kids'
    ],

    search(rawQuery, limit = 50) {
      const query = String(rawQuery || '').trim().toLowerCase();
      if (!query) return [];

      const tokens = query.split(/\s+/).filter(Boolean);
      const scored = [];

      for (const product of Soleverse.data.PRODUCTS) {
        const name = product.name.toLowerCase();
        const brand = product.brand.toLowerCase();
        const category = product.category.toLowerCase();
        const gender = product.gender.toLowerCase();
        const desc = product.description.toLowerCase();
        const collection = (product.collection || '').toLowerCase();
        const colorNames = product.colors.map((c) => c.name.toLowerCase()).join(' ');
        const sportsAlias = product.isSports ? 'sports athletic gym training' : '';

        const haystack = `${name} ${brand} ${category} ${gender} ${collection} ${colorNames} ${desc} ${sportsAlias}`;
        const matchesAllTokens = tokens.every((tok) => haystack.includes(tok));
        if (!matchesAllTokens) continue;

        let score = 0;
        if (name.includes(query)) score += 60;
        if (name.startsWith(query)) score += 30;
        if (category.includes(query)) score += 40;
        if (brand.includes(query)) score += 35;
        if (gender === query || gender.startsWith(query)) score += 25;
        for (const tok of tokens) {
          if (name.includes(tok)) score += 20;
          if (category.includes(tok)) score += 15;
          if (brand.includes(tok)) score += 12;
          if (desc.includes(tok)) score += 5;
        }
        if (product.bestSeller) score += 4;

        scored.push({ product, score });
      }

      scored.sort((a, b) => b.score - a.score);
      return scored.slice(0, limit).map((entry) => entry.product);
    },

    highlightText(text, rawQuery) {
      const safeText = Soleverse.utils.escapeHtml(text);
      const query = String(rawQuery || '').trim();
      if (!query) return safeText;

      const tokens = query
        .split(/\s+/)
        .filter((t) => t.length >= 2)
        .map((t) => escapeRegExp(Soleverse.utils.escapeHtml(t)));

      if (tokens.length === 0) return safeText;
      const regex = new RegExp(`(${tokens.join('|')})`, 'gi');
      return safeText.replace(regex, '<mark class="search-highlight">$1</mark>');
    },

    getRecentSearches() {
      const storage = Soleverse.services.storage;
      return storage.get(storage.KEYS.RECENT_SEARCHES, []);
    },

    saveRecentSearch(rawQuery) {
      const cleaned = String(rawQuery || '').trim();
      if (cleaned.length < 2) return;
      const storage = Soleverse.services.storage;
      const existing = this.getRecentSearches().filter(
        (item) => item.toLowerCase() !== cleaned.toLowerCase()
      );
      existing.unshift(cleaned);
      storage.set(storage.KEYS.RECENT_SEARCHES, existing.slice(0, 6));
    },

    clearRecentSearches() {
      const storage = Soleverse.services.storage;
      storage.remove(storage.KEYS.RECENT_SEARCHES);
    }
  };

  Soleverse.services.search = SearchService;
})(window);
