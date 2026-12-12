/* ==========================================================================
   SOLEVERSE — Homepage Controller
   Renders New Arrivals, Best Sellers, Testimonials & Newsletter Validation
   ========================================================================== */
(function (window) {
  'use strict';

  const Soleverse = (window.Soleverse = window.Soleverse || {});
  Soleverse.pages = Soleverse.pages || {};

  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const HomePage = {
    init() {
      this.renderNewArrivals();
      this.renderBestSellers();
      this.renderTestimonials();
      this.bindNewsletter();
    },

    renderNewArrivals() {
      const grid = document.getElementById('home-new-arrivals-grid');
      if (!grid) return;
      const products = Soleverse.data.PRODUCTS.filter((p) => p.newArrival).slice(0, 8);
      grid.innerHTML = Soleverse.components.productCard.renderGrid(products);
    },

    renderBestSellers() {
      const grid = document.getElementById('home-best-sellers-grid');
      if (!grid) return;
      const products = Soleverse.data.PRODUCTS.filter((p) => p.bestSeller).slice(0, 8);
      grid.innerHTML = Soleverse.components.productCard.renderGrid(products);
    },

    renderTestimonials() {
      const grid = document.getElementById('home-testimonials-grid');
      if (!grid) return;
      const esc = Soleverse.utils.escapeHtml;

      grid.innerHTML = Soleverse.data.TESTIMONIALS.map(
        (t) => `
        <article class="testimonial-card reveal">
          <div>
            <div class="testimonial-stars" aria-label="${t.rating} out of 5 stars">
              ${'&#9733;'.repeat(t.rating)}
            </div>
            <blockquote class="testimonial-quote">&ldquo;${esc(t.quote)}&rdquo;</blockquote>
          </div>
          <div class="testimonial-author">
            <div class="testimonial-avatar" aria-hidden="true">${esc(t.initials)}</div>
            <div>
              <div class="testimonial-name">${esc(t.name)}</div>
              <div class="testimonial-purchased">Verified Demo Purchase &bull; ${esc(t.product)}</div>
            </div>
          </div>
        </article>
      `
      ).join('');
    },

    bindNewsletter() {
      const form = document.getElementById('newsletter-form');
      const input = document.getElementById('newsletter-email');
      const feedback = document.getElementById('newsletter-feedback');
      if (!form || !input || !feedback) return;

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = input.value.trim();

        if (!email) {
          input.setAttribute('aria-invalid', 'true');
          feedback.className = 'newsletter-feedback is-error';
          feedback.textContent = 'Please enter your email address.';
          return;
        }

        if (!EMAIL_REGEX.test(email)) {
          input.setAttribute('aria-invalid', 'true');
          feedback.className = 'newsletter-feedback is-error';
          feedback.textContent = 'Please enter a valid email address (e.g., alex@domain.com).';
          return;
        }

        input.setAttribute('aria-invalid', 'false');
        const storage = Soleverse.services.storage;
        const list = storage.get(storage.KEYS.NEWSLETTER, []);
        const normalized = email.toLowerCase();

        if (list.includes(normalized)) {
          feedback.className = 'newsletter-feedback is-success';
          feedback.textContent = 'You are already subscribed! Use code WELCOME10 for 10% off.';
          Soleverse.components.toast.show('Already subscribed — enjoy code WELCOME10!', 'info');
          return;
        }

        list.push(normalized);
        storage.set(storage.KEYS.NEWSLETTER, list);
        input.value = '';
        feedback.className = 'newsletter-feedback is-success';
        feedback.textContent =
          'Welcome to SOLEVERSE! Use code WELCOME10 at checkout for 10% off your first order.';
        Soleverse.components.toast.show('Subscribed successfully! Code: WELCOME10', 'success');
      });
    }
  };

  Soleverse.pages.home = HomePage;
})(window);
