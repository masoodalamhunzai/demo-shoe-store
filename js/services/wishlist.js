/* ==========================================================================
   SOLEVERSE — Persistent Wishlist Service
   ========================================================================== */
(function (window) {
  'use strict';

  const Soleverse = (window.Soleverse = window.Soleverse || {});
  Soleverse.services = Soleverse.services || {};

  const emitWishlistUpdate = () => {
    window.dispatchEvent(new CustomEvent('soleverse:wishlist-updated'));
  };

  const WishlistService = {
    getIds() {
      const storage = Soleverse.services.storage;
      const ids = storage.get(storage.KEYS.WISHLIST, []);
      return Array.isArray(ids) ? ids : [];
    },

    getProducts() {
      return this.getIds()
        .map((id) => Soleverse.data.getProductById(id))
        .filter(Boolean);
    },

    getCount() {
      return this.getProducts().length;
    },

    has(productId) {
      return this.getIds().includes(productId);
    },

    add(productId) {
      const product = Soleverse.data.getProductById(productId);
      if (!product) return { ok: false, message: 'Product not found.' };

      const ids = this.getIds();
      if (ids.includes(productId)) {
        return { ok: true, added: false, message: 'Already in your wishlist.' };
      }
      ids.unshift(productId);
      const storage = Soleverse.services.storage;
      storage.set(storage.KEYS.WISHLIST, ids);
      emitWishlistUpdate();
      return { ok: true, added: true, message: `${product.name} added to wishlist.` };
    },

    remove(productId) {
      const ids = this.getIds().filter((id) => id !== productId);
      const storage = Soleverse.services.storage;
      storage.set(storage.KEYS.WISHLIST, ids);
      emitWishlistUpdate();
      return { ok: true, removed: true, message: 'Product removed from wishlist.' };
    },

    toggle(productId) {
      if (this.has(productId)) {
        const res = this.remove(productId);
        return { ...res, active: false };
      }
      const res = this.add(productId);
      return { ...res, active: true };
    },

    clear() {
      const storage = Soleverse.services.storage;
      storage.set(storage.KEYS.WISHLIST, []);
      emitWishlistUpdate();
    }
  };

  Soleverse.services.wishlist = WishlistService;
})(window);
