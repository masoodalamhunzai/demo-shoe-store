/* ==========================================================================
   SOLEVERSE — Centralized Shopping Cart & Integer-Cent Pricing Engine
   ========================================================================== */
(function (window) {
  'use strict';

  const Soleverse = (window.Soleverse = window.Soleverse || {});
  Soleverse.services = Soleverse.services || {};

  const FREE_SHIPPING_THRESHOLD_CENTS = 10000; // $100.00
  const STANDARD_SHIPPING_CENTS = 1200;        // $12.00
  const EXPRESS_SHIPPING_CENTS = 2400;         // $24.00
  const ESTIMATED_TAX_RATE = 0.08;             // 8% estimated tax

  const makeVariantKey = (productId, color, size) =>
    `${productId}__${String(color).trim()}__${String(size).trim()}`;

  const emitCartUpdate = () => {
    window.dispatchEvent(new CustomEvent('soleverse:cart-updated'));
  };

  const CartService = {
    FREE_SHIPPING_THRESHOLD_CENTS,
    STANDARD_SHIPPING_CENTS,
    EXPRESS_SHIPPING_CENTS,

    getRawItems() {
      const storage = Soleverse.services.storage;
      const items = storage.get(storage.KEYS.CART, []);
      return Array.isArray(items) ? items : [];
    },

    saveRawItems(items) {
      const storage = Soleverse.services.storage;
      storage.set(storage.KEYS.CART, items);
      emitCartUpdate();
    },

    getEnrichedItems() {
      const raw = this.getRawItems();
      const enriched = [];
      for (const entry of raw) {
        const product = Soleverse.data.getProductById(entry.productId);
        if (!product) continue;
        const clampedQty = Math.max(1, Math.min(Number(entry.quantity) || 1, product.stock));
        const colorObj =
          product.colors.find((c) => c.name.toLowerCase() === String(entry.color).toLowerCase()) ||
          product.colors[0];
        const imgIndex = colorObj && Number.isInteger(colorObj.imageIndex) ? colorObj.imageIndex : 0;
        const image = product.images[imgIndex] || product.images[0];
        const lineSubtotalCents = product.priceCents * clampedQty;

        enriched.push({
          variantKey: entry.variantKey || makeVariantKey(product.id, entry.color, entry.size),
          productId: product.id,
          slug: product.slug,
          name: product.name,
          brand: product.brand,
          category: product.category,
          color: colorObj ? colorObj.name : entry.color,
          colorHex: colorObj ? colorObj.hex : '#171717',
          size: String(entry.size),
          unitPriceCents: product.priceCents,
          originalPriceCents: product.originalPriceCents,
          quantity: clampedQty,
          maxStock: product.stock,
          lineSubtotalCents,
          image
        });
      }
      return enriched;
    },

    getItemCount() {
      return this.getEnrichedItems().reduce((sum, item) => sum + item.quantity, 0);
    },

    addItem({ productId, color, size, quantity = 1 }) {
      const product = Soleverse.data.getProductById(productId);
      if (!product) {
        return { ok: false, message: 'Product could not be found.' };
      }
      if (!size || !product.sizes.includes(String(size))) {
        return { ok: false, message: 'Please select a shoe size.' };
      }
      const matchedColor = product.colors.find(
        (c) => c.name.toLowerCase() === String(color || '').toLowerCase()
      );
      if (!matchedColor) {
        return { ok: false, message: 'Please select an available color.' };
      }

      const qtyToAdd = Math.floor(Number(quantity));
      if (!Number.isFinite(qtyToAdd) || qtyToAdd < 1) {
        return { ok: false, message: 'Quantity must be at least 1.' };
      }
      if (product.stock < 1) {
        return { ok: false, message: 'Sorry, this item is currently out of stock.' };
      }

      const variantKey = makeVariantKey(product.id, matchedColor.name, size);
      const items = this.getRawItems();
      const existingIndex = items.findIndex((i) => i.variantKey === variantKey);

      if (existingIndex > -1) {
        const nextQty = items[existingIndex].quantity + qtyToAdd;
        if (nextQty > product.stock) {
          items[existingIndex].quantity = product.stock;
          this.saveRawItems(items);
          return {
            ok: false,
            capped: true,
            message: `Maximum available stock (${product.stock}) reached for this variant.`
          };
        }
        items[existingIndex].quantity = nextQty;
      } else {
        if (qtyToAdd > product.stock) {
          return {
            ok: false,
            message: `Only ${product.stock} pairs available in stock.`
          };
        }
        items.push({
          variantKey,
          productId: product.id,
          color: matchedColor.name,
          size: String(size),
          quantity: qtyToAdd,
          addedAt: Date.now()
        });
      }

      this.saveRawItems(items);
      return {
        ok: true,
        message: 'Product added to cart successfully.',
        variantKey
      };
    },

    updateQuantity(variantKey, newQuantity) {
      const items = this.getRawItems();
      const idx = items.findIndex((i) => i.variantKey === variantKey);
      if (idx === -1) return { ok: false, message: 'Item not found in cart.' };

      const product = Soleverse.data.getProductById(items[idx].productId);
      if (!product) return { ok: false, message: 'Product data missing.' };

      const parsed = Math.floor(Number(newQuantity));
      if (!Number.isFinite(parsed) || parsed < 1) {
        return { ok: false, message: 'Quantity cannot be less than 1.' };
      }
      if (parsed > product.stock) {
        items[idx].quantity = product.stock;
        this.saveRawItems(items);
        return {
          ok: false,
          message: `Only ${product.stock} pairs available in stock.`
        };
      }

      items[idx].quantity = parsed;
      this.saveRawItems(items);
      return { ok: true, message: 'Cart quantity updated.' };
    },

    removeItem(variantKey) {
      const items = this.getRawItems().filter((i) => i.variantKey !== variantKey);
      this.saveRawItems(items);
      if (items.length === 0) {
        this.removeCoupon(true);
      }
      return { ok: true, message: 'Item removed from cart.' };
    },

    clearCart() {
      const storage = Soleverse.services.storage;
      storage.set(storage.KEYS.CART, []);
      storage.remove(storage.KEYS.COUPON);
      emitCartUpdate();
    },

    /* Save For Later */
    getSavedForLater() {
      const storage = Soleverse.services.storage;
      const raw = storage.get(storage.KEYS.SAVED_FOR_LATER, []);
      return raw
        .map((entry) => {
          const product = Soleverse.data.getProductById(entry.productId);
          if (!product) return null;
          const colorObj =
            product.colors.find((c) => c.name === entry.color) || product.colors[0];
          const image =
            product.images[colorObj ? colorObj.imageIndex : 0] || product.images[0];
          return {
            ...entry,
            name: product.name,
            slug: product.slug,
            brand: product.brand,
            unitPriceCents: product.priceCents,
            image,
            maxStock: product.stock
          };
        })
        .filter(Boolean);
    },

    saveForLater(variantKey) {
      const storage = Soleverse.services.storage;
      const items = this.getRawItems();
      const target = items.find((i) => i.variantKey === variantKey);
      if (!target) return { ok: false };

      const saved = storage.get(storage.KEYS.SAVED_FOR_LATER, []);
      if (!saved.some((s) => s.variantKey === variantKey)) {
        saved.unshift({ ...target, quantity: 1 });
        storage.set(storage.KEYS.SAVED_FOR_LATER, saved);
      }
      this.removeItem(variantKey);
      return { ok: true, message: 'Saved for later.' };
    },

    moveSavedToCart(variantKey) {
      const storage = Soleverse.services.storage;
      const saved = storage.get(storage.KEYS.SAVED_FOR_LATER, []);
      const target = saved.find((s) => s.variantKey === variantKey);
      if (!target) return { ok: false, message: 'Saved item not found.' };

      const res = this.addItem({
        productId: target.productId,
        color: target.color,
        size: target.size,
        quantity: 1
      });

      if (res.ok) {
        storage.set(
          storage.KEYS.SAVED_FOR_LATER,
          saved.filter((s) => s.variantKey !== variantKey)
        );
        emitCartUpdate();
      }
      return res;
    },

    removeSaved(variantKey) {
      const storage = Soleverse.services.storage;
      const saved = storage
        .get(storage.KEYS.SAVED_FOR_LATER, [])
        .filter((s) => s.variantKey !== variantKey);
      storage.set(storage.KEYS.SAVED_FOR_LATER, saved);
      emitCartUpdate();
    },

    /* Coupon Engine */
    getAppliedCouponCode() {
      const storage = Soleverse.services.storage;
      return storage.get(storage.KEYS.COUPON, null);
    },

    applyCoupon(rawCode) {
      const code = String(rawCode || '').trim().toUpperCase();
      if (!code) {
        return { ok: false, message: 'Please enter a coupon code.' };
      }
      const coupon = Soleverse.data.COUPONS[code];
      if (!coupon) {
        return { ok: false, message: 'Invalid coupon code.' };
      }

      const items = this.getEnrichedItems();
      if (items.length === 0) {
        return { ok: false, message: 'Your cart is empty.' };
      }

      const subtotalCents = items.reduce((sum, item) => sum + item.lineSubtotalCents, 0);
      if (subtotalCents < coupon.minSubtotalCents) {
        return {
          ok: false,
          message: `Coupon ${code} requires a minimum order of ${Soleverse.utils.formatCurrency(
            coupon.minSubtotalCents
          )}.`
        };
      }

      const storage = Soleverse.services.storage;
      storage.set(storage.KEYS.COUPON, code);
      emitCartUpdate();
      return {
        ok: true,
        message: `Coupon applied successfully (${coupon.description}).`,
        coupon
      };
    },

    removeCoupon(silent = false) {
      const storage = Soleverse.services.storage;
      storage.remove(storage.KEYS.COUPON);
      if (!silent) emitCartUpdate();
    },

    /* Master Integer-Cent Totals Calculation */
    calculateTotals(shippingMethod = 'standard') {
      const items = this.getEnrichedItems();
      const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
      const subtotalCents = items.reduce((sum, i) => sum + i.lineSubtotalCents, 0);

      let activeCoupon = null;
      let discountCents = 0;
      const savedCode = this.getAppliedCouponCode();

      if (savedCode && Soleverse.data.COUPONS[savedCode] && totalItems > 0) {
        const candidate = Soleverse.data.COUPONS[savedCode];
        if (subtotalCents >= candidate.minSubtotalCents) {
          activeCoupon = candidate;
          if (candidate.type === 'percent') {
            discountCents = Math.round((subtotalCents * candidate.value) / 100);
          }
        }
      }

      const discountedSubtotalCents = Math.max(0, subtotalCents - discountCents);
      const qualifiesForFreeStandard =
        discountedSubtotalCents >= FREE_SHIPPING_THRESHOLD_CENTS ||
        (activeCoupon && activeCoupon.type === 'freeship');

      let shippingCents = 0;
      if (totalItems > 0) {
        if (shippingMethod === 'express') {
          shippingCents = EXPRESS_SHIPPING_CENTS;
        } else {
          shippingCents = qualifiesForFreeStandard ? 0 : STANDARD_SHIPPING_CENTS;
        }
      }

      const taxCents = totalItems > 0 ? Math.round(discountedSubtotalCents * ESTIMATED_TAX_RATE) : 0;
      const grandTotalCents = discountedSubtotalCents + shippingCents + taxCents;

      const remainingForFreeShipCents = Math.max(
        0,
        FREE_SHIPPING_THRESHOLD_CENTS - discountedSubtotalCents
      );
      const freeShipProgressPercent = Math.min(
        100,
        Math.round((discountedSubtotalCents / FREE_SHIPPING_THRESHOLD_CENTS) * 100)
      );

      return {
        items,
        totalItems,
        subtotalCents,
        discountCents,
        discountedSubtotalCents,
        shippingMethod,
        shippingCents,
        taxCents,
        grandTotalCents,
        activeCoupon,
        qualifiesForFreeStandard,
        remainingForFreeShipCents,
        freeShipProgressPercent
      };
    }
  };

  Soleverse.services.cart = CartService;
})(window);
