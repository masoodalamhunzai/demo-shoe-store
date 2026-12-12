# SOLEVERSE — Premium Footwear eCommerce Platform

> **"Step Into Your Style."**  
> A complete, responsive, WCAG 2.2 AA–conscious international footwear eCommerce storefront engineered exclusively with **Semantic HTML5**, **Modern CSS3**, **Modular Vanilla JavaScript (ES6+)**, and **Browser LocalStorage**.

---

## 1. How to Run the Project

SOLEVERSE requires **zero build tools, bundlers, or framework dependencies**. You can launch it in two ways:

### Option A: Local Development Server (Recommended)
Run a lightweight static HTTP server from the project root directory:

```powershell
# Using Python 3
python -m http.server 8080
```
*(Or using Node.js: `npx serve -l 8080` or the VS Code **Live Server** extension.)*  
Then open **`http://localhost:8080/index.html`** in any modern browser.

### Option B: Direct Browser Open
Because SOLEVERSE encapsulates its modular JavaScript under a clean `window.Soleverse` namespace with `<script defer>` tags (avoiding `file://` CORS module errors), you can also double-click `index.html` directly from your file explorer.

---

## 2. Project Structure (20 HTML Pages + Modular Assets)

```text
ecommerce website/
├── index.html                  # 1. Homepage (10 editorial & conversion sections)
├── shop.html                   # 2. Shop All Shoes (9 combined filters + 6 sort modes)
├── mens-shoes.html             # 3. Men's Shoes department
├── womens-shoes.html           # 4. Women's Shoes department
├── kids-shoes.html             # 5. Kids' Shoes department (Youth sizes 1Y–6Y)
├── sneakers.html               # 6. Sneakers category page
├── sports-shoes.html           # 7. Sports & Performance Shoes category page
├── casual-shoes.html           # 8. Casual Shoes category page
├── formal-shoes.html           # 9. Formal Leather Shoes category page
├── product.html                # 10. Product Details (zoom, color/size, tabs, JSON-LD)
├── cart.html                   # 11. Shopping Cart (Save for Later, coupons, summary)
├── wishlist.html               # 12. Wishlist (color/size picker + Move to Cart)
├── checkout.html               # 13. Checkout (validated frontend demo checkout)
├── order-success.html          # 14. Order Confirmation & printable receipt
├── about.html                  # 15. About Us & craftsmanship manifesto
├── contact.html                # 16. Contact Us & validated concierge form
├── faq.html                    # 17. Accessible FAQ accordion help center
├── shipping-returns.html       # 18. Shipping & 30-Day Returns policy
├── privacy-policy.html         # 19. Privacy Policy & LocalStorage transparency
├── terms-conditions.html       # 20. Terms & Conditions
├── robots.txt                  # Search engine crawler directives
├── sitemap.xml                 # Full XML sitemap
├── assets/
│   └── images/
│       ├── icons/
│       │   └── favicon.svg     # Brand vector monogram icon
│       └── products/
│           └── fallback-shoe.svg # Luxury studio fallback vector illustration
├── css/
│   ├── style.css               # Design tokens, CSS reset, typography, motion
│   ├── components.css          # Buttons, header, drawers, product cards, modals, toasts
│   ├── pages.css               # Page layouts (Hero, Shop, PDP, Cart, Checkout, Prose)
│   └── responsive.css          # Mobile-first breakpoints (320px through 1920px)
└── js/
    ├── data/
    │   └── products.js         # 32 footwear products, coupons, currency helpers
    ├── services/
    │   ├── storage.js          # Safe LocalStorage service + cross-tab sync
    │   ├── cart.js             # Integer-cent cart, Save for Later & coupon engine
    │   ├── wishlist.js         # Persistent wishlist management
    │   └── search.js           # Weighted live search, highlighting & recent history
    ├── components/
    │   ├── notifications.js    # Lucide vector icon registry & accessible toasts
    │   ├── header.js           # Sticky nav, mobile drawer, live search, mini-cart, profile
    │   ├── footer.js           # Global footer & International Size Guide trigger
    │   └── product-card.js     # Reusable product card, Quick View & Size Guide modals
    ├── pages/
    │   ├── home.js             # New arrivals, best sellers, testimonials, newsletter
    │   ├── shop.js             # 9-filter engine, 6 sorting modes & active filter chips
    │   ├── product.js          # Gallery zoom, variant validation, Buy Now, reviews
    │   ├── cart.js             # Full cart controller, coupons & Save for Later
    │   ├── wishlist.js         # Wishlist grid & Move-to-Cart variant selector
    │   └── checkout.js         # Checkout validation & Order Confirmation receipt
    └── main.js                 # Application bootstrapper & scroll reveal observer
```

---

## 3. How to Add New Products

Open `js/data/products.js` and append a new object to the `PRODUCTS` array.  
**Important:** Prices are stored in **integer minor currency units (USD cents)** (e.g., `$165.00` = `16500`) to eliminate IEEE-754 floating-point rounding bugs.

```javascript
{
  id: 'sv-033',
  name: 'Cortina Suede Runner',
  slug: 'cortina-suede-runner',
  brand: 'SOLEVERSE Atelier',
  category: 'Sneakers',             // e.g. 'Sneakers', 'Running Shoes', 'Formal Shoes', 'Boots'
  collection: 'Urban Sneakers',
  isSports: false,                  // Set true if it should also appear under Sports Shoes
  gender: 'Unisex',                 // 'Men', 'Women', 'Kids', or 'Unisex'
  description: 'Handcrafted Italian suede runner with dual-density EVA cushioning.',
  priceCents: 16500,                // $165.00
  originalPriceCents: 19500,        // $195.00 (equal to priceCents when not on sale)
  discount: 15,                     // Percentage off (0 if not discounted)
  images: [
    'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=80'
  ],
  colors: [
    { name: 'Tan', hex: '#B07D52', imageIndex: 0 }
  ],
  sizes: ['8', '8.5', '9', '9.5', '10', '11'],
  stock: 15,
  rating: 4.8,
  reviewCount: 42,
  featured: true,
  newArrival: true,
  bestSeller: false,
  specs: {
    upper: 'Italian water-repellent suede',
    midsole: 'Dual-density comfort EVA',
    outsole: 'Natural gum rubber traction',
    drop: '6 mm ergonomic offset',
    weight: '330g (US 9)'
  }
}
```

---

## 4. How to Update Product Images

1. **Local Product Photography:** Place WebP, AVIF, or JPG images inside `assets/images/products/` (recommended 1:1 or 4:4.3 aspect ratio, `900×900px` or `1200×1200px`) and reference their relative path (`'assets/images/products/my-shoe-1.webp'`) in the product's `images` array in `js/data/products.js`.
2. **Color-Specific Image Switching:** Map each entry in `colors` to its corresponding angle index via `imageIndex` so clicking a color swatch automatically updates the displayed shoe photo on both Product Cards and the Product Details page.
3. **Automatic Fallback Protection:** Every product `<img>` wires an `onerror` fallback to `assets/images/products/fallback-shoe.svg`, ensuring graceful presentation even offline.

---

## 5. How Cart, Coupons & Wishlist Work

- **Centralized Integer-Cent Engine (`js/services/cart.js`):**
  - Identical variants (`productId__color__size`) merge automatically by incrementing quantity up to `product.stock`.
  - **Save for Later:** Items in `cart.html` can be parked in a persistent *Saved for Later* list and moved back into the active bag anytime.
  - **Complimentary Shipping Rule:** Automatically waives the `$12.00` Standard Shipping charge when discounted subtotal reaches **`$100.00` (`10000` cents)** or when `FREESHIP` is applied. Express Priority Air is `$24.00`.
  - **Demo Coupon Codes:**
    - `WELCOME10` — **10% off** merchandise subtotal.
    - `STEP20` — **20% off** eligible orders of **$150.00+**.
    - `FREESHIP` — **Free Standard Shipping** on any order size.
- **Persistent Wishlist (`js/services/wishlist.js`):**
  - Deduplicated product IDs stored under `soleverse_v1_wishlist` in `localStorage`.
  - Live header counter updates instantaneously across cards, PDP, and `wishlist.html`.
  - Customers can pick color + US shoe size directly on `wishlist.html` to move items straight into the cart.

---

## 6. How Demo Checkout Works

1. `checkout.html` validates customer contact details, shipping address, postal code, shipping tier (`Standard` vs `Express`), and demo payment selection (`Credit/Debit Card Demo`, `PayPal Demo`, or `Cash on Delivery`).
2. **Zero Sensitive Payment Collection:** No real credit card inputs are collected or persisted in `localStorage`.
3. Upon valid submission, a unique order reference (e.g., `SV-2026-48291`) is generated, non-sensitive order receipt metadata is stored under `soleverse_v1_demo_orders`, the active cart is cleared, and the customer is redirected to `order-success.html` (and can revisit past demo receipts anytime via the **Account** icon in the header).

---

## 7. Frontend-Only Limitations & Production Notes

- **Authoritative Backend Required for Production:** Client-side prices, stock counts, and coupon rules in JavaScript can be inspected or modified by end users. A live commercial deployment must re-verify SKU prices, inventory locks, taxes, and coupon eligibility on a trusted backend server.
- **PCI-DSS Payment Integration:** Real payment capture requires server-created payment intents via a certified provider (such as Stripe, Adyen, or PayPal Commerce) using tokenized iframe elements.
- **Shared Catalog Persistence:** Custom customer reviews, newsletter signups, and demo orders are persisted per-browser in `localStorage`.
