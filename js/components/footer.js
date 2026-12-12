/* ==========================================================================
   SOLEVERSE — Global Footer Component
   ========================================================================== */
(function (window) {
  'use strict';

  const Soleverse = (window.Soleverse = window.Soleverse || {});
  Soleverse.components = Soleverse.components || {};

  const FooterComponent = {
    init() {
      const mount = document.getElementById('site-footer-root');
      if (!mount) return;
      const icon = Soleverse.icons.get.bind(Soleverse.icons);

      mount.innerHTML = `
        <footer class="site-footer dark-surface">
          <div class="container">
            <div class="footer-grid">
              <div class="footer-brand">
                <a href="index.html" class="brand-logo" aria-label="SOLEVERSE Home">
                  SOLEVERSE<span class="brand-logo-dot" aria-hidden="true"></span>
                </a>
                <p class="footer-desc">
                  Step Into Your Style. Architectural footwear crafted for modern movement—uniting Italian leather mastery, carbon-era athletic engineering, and responsible materials.
                </p>
                <div class="social-links" aria-label="Social media">
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="SOLEVERSE on Instagram">IG</a>
                  <a href="https://x.com" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="SOLEVERSE on X">X</a>
                  <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="SOLEVERSE on YouTube">YT</a>
                  <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="SOLEVERSE on Pinterest">PT</a>
                </div>
              </div>

              <div class="footer-col">
                <h3>Shop Footwear</h3>
                <ul class="footer-links">
                  <li><a href="shop.html">Shop All Shoes</a></li>
                  <li><a href="mens-shoes.html">Men's Shoes</a></li>
                  <li><a href="womens-shoes.html">Women's Shoes</a></li>
                  <li><a href="kids-shoes.html">Kids' Shoes</a></li>
                  <li><a href="sneakers.html">Sneakers</a></li>
                  <li><a href="sports-shoes.html">Sports &amp; Running</a></li>
                  <li><a href="casual-shoes.html">Casual Shoes</a></li>
                  <li><a href="formal-shoes.html">Formal Leather</a></li>
                </ul>
              </div>

              <div class="footer-col">
                <h3>The Brand</h3>
                <ul class="footer-links">
                  <li><a href="about.html">About SOLEVERSE</a></li>
                  <li><a href="shop.html?filter=new">New Arrivals</a></li>
                  <li><a href="shop.html?filter=bestseller">Best Sellers</a></li>
                  <li><a href="shop.html?filter=sale">Seasonal Sale</a></li>
                  <li><a href="wishlist.html">Saved Wishlist</a></li>
                  <li><a href="cart.html">Shopping Bag</a></li>
                </ul>
              </div>

              <div class="footer-col">
                <h3>Customer Care</h3>
                <ul class="footer-links">
                  <li><a href="contact.html">Contact Us</a></li>
                  <li><a href="faq.html">Frequently Asked Questions</a></li>
                  <li><a href="shipping-returns.html">Shipping &amp; Returns</a></li>
                  <li><a href="privacy-policy.html">Privacy Policy</a></li>
                  <li><a href="terms-conditions.html">Terms &amp; Conditions</a></li>
                  <li><button type="button" data-open-size-guide style="color:rgba(255,255,255,0.72);text-align:left;">International Size Guide</button></li>
                </ul>
              </div>

              <div class="footer-col">
                <h3>Concierge</h3>
                <div class="footer-contact-list">
                  <div class="footer-contact-item">
                    ${icon('mapPin', 16)}
                    <span>480 Mercer Design District, Suite 4B, New York, NY 10013</span>
                  </div>
                  <div class="footer-contact-item">
                    ${icon('phone', 16)}
                    <span>+1 (800) 555-0194<br/><small>Mon–Sat, 9am–7pm EST</small></span>
                  </div>
                  <div class="footer-contact-item">
                    ${icon('mail', 16)}
                    <a href="mailto:concierge@soleverse.example">concierge@soleverse.example</a>
                  </div>
                </div>
              </div>
            </div>

            <div class="footer-bottom">
              <div>&copy; ${new Date().getFullYear()} SOLEVERSE Footwear Inc. All rights reserved. Frontend eCommerce Showcase.</div>
              <div class="payment-pills" aria-label="Supported payment methods">
                <span class="payment-pill">VISA</span>
                <span class="payment-pill">MASTERCARD</span>
                <span class="payment-pill">AMEX</span>
                <span class="payment-pill">PAYPAL</span>
                <span class="payment-pill">APPLE PAY</span>
              </div>
            </div>
          </div>
        </footer>
      `;
    }
  };

  Soleverse.components.footer = FooterComponent;
})(window);
