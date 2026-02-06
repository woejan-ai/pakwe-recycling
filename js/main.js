/* ============================================
   PAKWE RECYCLING — Main JS
   ============================================ */

(function () {
  'use strict';

  // --- Hero entrance animation trigger ---
  const heroEl = document.getElementById('hero');
  if (heroEl) {
    // Small delay ensures CSS is ready before animations start
    requestAnimationFrame(function () {
      setTimeout(function () {
        heroEl.classList.add('hero--loaded');
      }, 100);
    });
  }

  // --- Scroll-triggered fade-in animations ---
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion) {
    const fadeEls = document.querySelectorAll('.fade-in');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    fadeEls.forEach((el) => observer.observe(el));
  } else {
    // If reduced motion, make everything visible immediately
    document.querySelectorAll('.fade-in').forEach((el) => el.classList.add('visible'));
  }

  // --- Nav scroll effect ---
  const nav = document.getElementById('nav');
  const hero = document.getElementById('hero');

  function updateNav() {
    if (window.scrollY > hero.offsetHeight * 0.3) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();

  // --- Active nav link highlighting ---
  const navLinks = document.querySelectorAll('.nav__link');
  const sections = document.querySelectorAll('section[id]');

  function updateActiveLink() {
    const scrollPos = window.scrollY + 120;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink, { passive: true });
  updateActiveLink();

  // --- Mobile hamburger menu ---
  const toggle = document.querySelector('.nav__toggle');
  const menu = document.querySelector('.nav__menu');

  toggle.addEventListener('click', function () {
    const isOpen = menu.classList.toggle('open');
    toggle.classList.toggle('open');
    toggle.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close menu on link click
  navLinks.forEach((link) => {
    link.addEventListener('click', function () {
      menu.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Close menu on escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('open')) {
      menu.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      toggle.focus();
    }
  });

  // --- Service card flip interaction ---
  var flipCards = document.querySelectorAll('.card-flip');
  flipCards.forEach(function (card) {
    card.addEventListener('click', function (e) {
      // Don't flip if clicking the CTA link
      if (e.target.closest('.card-flip__cta')) return;
      card.classList.toggle('flipped');
    });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.classList.toggle('flipped');
      }
    });
  });

  // --- Product card expand/collapse ---
  var productToggles = document.querySelectorAll('.product-card__toggle');
  productToggles.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var card = btn.closest('.product-card');
      var isExpanded = card.classList.toggle('expanded');
      btn.querySelector('.product-card__toggle-text').textContent = isExpanded ? 'Hide Details' : 'View Details';
      btn.setAttribute('aria-expanded', isExpanded);
    });
  });

  // --- Contact form handling ---
  const form = document.getElementById('contactForm');
  const successMsg = document.getElementById('formSuccess');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      // Clear previous errors
      form.querySelectorAll('.form__input').forEach((input) => input.classList.remove('error'));

      // Basic validation
      let valid = true;
      const name = form.querySelector('#name');
      const email = form.querySelector('#email');
      const message = form.querySelector('#message');

      if (!name.value.trim()) {
        name.classList.add('error');
        valid = false;
      }

      if (!email.value.trim() || !email.value.includes('@')) {
        email.classList.add('error');
        valid = false;
      }

      if (!message.value.trim()) {
        message.classList.add('error');
        valid = false;
      }

      if (valid) {
        form.style.display = 'none';
        successMsg.hidden = false;
      }
    });
  }
})();
