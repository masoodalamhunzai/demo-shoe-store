/* ==========================================================================
   SOLEVERSE — Application Bootstrapper, Scroll Reveal & Content Page Helpers
   ========================================================================== */
(function (window) {
  'use strict';

  const Soleverse = (window.Soleverse = window.Soleverse || {});

  const initScrollReveal = () => {
    const elements = document.querySelectorAll('.reveal');
    if (elements.length === 0) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
  };

  const initFaqAccordions = () => {
    const triggers = document.querySelectorAll('.faq-trigger');
    if (triggers.length === 0) return;

    triggers.forEach((btn) => {
      btn.addEventListener('click', () => {
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        const panelId = btn.getAttribute('aria-controls');
        const panel = panelId ? document.getElementById(panelId) : null;
        btn.setAttribute('aria-expanded', String(!expanded));
        if (panel) panel.hidden = expanded;
      });
    });
  };

  const initContactForm = () => {
    const form = document.getElementById('contact-support-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (document.getElementById('cnt-name')?.value || '').trim();
      const email = (document.getElementById('cnt-email')?.value || '').trim();
      const subject = (document.getElementById('cnt-subject')?.value || '').trim();
      const msg = (document.getElementById('cnt-message')?.value || '').trim();
      const feedback = document.getElementById('contact-form-feedback');

      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
      if (name.length < 2 || !emailValid || subject.length < 3 || msg.length < 10) {
        if (feedback) {
          feedback.className = 'newsletter-feedback is-error';
          feedback.textContent = 'Please complete all required fields with a valid email and message (10+ characters).';
        }
        Soleverse.components.toast.show('Please complete all required contact fields.', 'error');
        return;
      }

      form.reset();
      if (feedback) {
        feedback.className = 'newsletter-feedback is-success';
        feedback.textContent =
          'Thank you for reaching out! Our footwear concierge has received your inquiry (Demo submission).';
      }
      Soleverse.components.toast.show('Message sent to SOLEVERSE Concierge!', 'success');
    });
  };

  document.addEventListener('DOMContentLoaded', () => {
    if (Soleverse.components.header) Soleverse.components.header.init();
    if (Soleverse.components.footer) Soleverse.components.footer.init();
    if (Soleverse.components.initGlobalCardDelegation) {
      Soleverse.components.initGlobalCardDelegation();
    }

    const mainEl = document.getElementById('main-content');
    const pageType = mainEl ? mainEl.getAttribute('data-page') : '';

    if (pageType === 'home' && Soleverse.pages.home) {
      Soleverse.pages.home.init();
    } else if (pageType === 'shop' && Soleverse.pages.shop) {
      Soleverse.pages.shop.init();
    } else if (pageType === 'product' && Soleverse.pages.product) {
      Soleverse.pages.product.init();
    } else if (pageType === 'cart' && Soleverse.pages.cart) {
      Soleverse.pages.cart.init();
    } else if (pageType === 'wishlist' && Soleverse.pages.wishlist) {
      Soleverse.pages.wishlist.init();
    } else if (pageType === 'checkout' && Soleverse.pages.checkout) {
      Soleverse.pages.checkout.init();
    } else if (pageType === 'order-success' && Soleverse.pages.orderSuccess) {
      Soleverse.pages.orderSuccess.init();
    }

    initFaqAccordions();
    initContactForm();
    initScrollReveal();
  });
})(window);
