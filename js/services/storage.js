/* ==========================================================================
   SOLEVERSE — Persistent Storage Service (LocalStorage + Memory Fallback)
   ========================================================================== */
(function (window) {
  'use strict';

  const Soleverse = (window.Soleverse = window.Soleverse || {});
  Soleverse.services = Soleverse.services || {};

  const PREFIX = 'soleverse_v1_';
  const memoryFallback = new Map();

  const isLocalStorageAvailable = (() => {
    try {
      const testKey = '__sv_test__';
      window.localStorage.setItem(testKey, '1');
      window.localStorage.removeItem(testKey);
      return true;
    } catch (e) {
      return false;
    }
  })();

  const StorageService = {
    KEYS: {
      CART: 'cart',
      SAVED_FOR_LATER: 'saved_for_later',
      COUPON: 'applied_coupon',
      WISHLIST: 'wishlist',
      RECENT_SEARCHES: 'recent_searches',
      RECENTLY_VIEWED: 'recently_viewed',
      USER_PREFS: 'user_prefs',
      DEMO_ORDERS: 'demo_orders',
      CUSTOM_REVIEWS: 'custom_reviews',
      NEWSLETTER: 'newsletter_emails'
    },

    get(key, defaultValue = null) {
      const fullKey = PREFIX + key;
      try {
        const raw = isLocalStorageAvailable
          ? window.localStorage.getItem(fullKey)
          : memoryFallback.get(fullKey);
        if (raw === null || raw === undefined) return defaultValue;
        return JSON.parse(raw);
      } catch (err) {
        return defaultValue;
      }
    },

    set(key, value) {
      const fullKey = PREFIX + key;
      try {
        const serialized = JSON.stringify(value);
        if (isLocalStorageAvailable) {
          window.localStorage.setItem(fullKey, serialized);
        } else {
          memoryFallback.set(fullKey, serialized);
        }
        return true;
      } catch (err) {
        return false;
      }
    },

    remove(key) {
      const fullKey = PREFIX + key;
      try {
        if (isLocalStorageAvailable) {
          window.localStorage.removeItem(fullKey);
        } else {
          memoryFallback.delete(fullKey);
        }
      } catch (err) {
        // Ignore storage removal errors
      }
    },

    getUserPrefs() {
      return this.get(this.KEYS.USER_PREFS, {
        sizeSystem: 'US',
        displayName: '',
        email: ''
      });
    },

    saveUserPrefs(prefs) {
      const current = this.getUserPrefs();
      const updated = { ...current, ...prefs };
      this.set(this.KEYS.USER_PREFS, updated);
      window.dispatchEvent(new CustomEvent('soleverse:prefs-updated', { detail: updated }));
      return updated;
    },

    addRecentlyViewed(productId) {
      if (!productId) return;
      const list = this.get(this.KEYS.RECENTLY_VIEWED, []);
      const filtered = list.filter((id) => id !== productId);
      filtered.unshift(productId);
      this.set(this.KEYS.RECENTLY_VIEWED, filtered.slice(0, 8));
    },

    getRecentlyViewed() {
      return this.get(this.KEYS.RECENTLY_VIEWED, []);
    }
  };

  // Sync across multiple browser tabs
  window.addEventListener('storage', (e) => {
    if (!e.key || !e.key.startsWith(PREFIX)) return;
    const shortKey = e.key.slice(PREFIX.length);
    if (shortKey === StorageService.KEYS.CART || shortKey === StorageService.KEYS.COUPON) {
      window.dispatchEvent(new CustomEvent('soleverse:cart-updated'));
    } else if (shortKey === StorageService.KEYS.WISHLIST) {
      window.dispatchEvent(new CustomEvent('soleverse:wishlist-updated'));
    }
  });

  Soleverse.services.storage = StorageService;
})(window);
