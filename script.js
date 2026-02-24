/* KARUSDA Church — Main JavaScript */

(function () {
  'use strict';

  /* ---- Messages ---- */
  const MSG_FORM_SUCCESS = '✅ Thank you! Your message has been sent. We\'ll be in touch soon.';

  /* ---- Sticky header on scroll ---- */
  const header = document.getElementById('site-header');
  const scrollThreshold = 60;

  function updateHeader() {
    if (window.scrollY > scrollThreshold) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  /* ---- Mobile nav toggle ---- */
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');

  navToggle.addEventListener('click', function () {
    const isOpen = navMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  /* Close mobile menu when a nav link is clicked */
  navMenu.querySelectorAll('.nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      navMenu.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---- Active nav link on scroll ---- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function updateActiveLink() {
    let current = '';
    sections.forEach(function (section) {
      const sectionTop = section.offsetTop - 100;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(function (link) {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink, { passive: true });
  updateActiveLink();

  /* ---- Contact form ---- */
  const form = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');

  function validateField(field) {
    const value = field.value.trim();
    let valid = true;

    if (field.required && !value) {
      valid = false;
    }

    if (field.type === 'email' && value) {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(value)) {
        valid = false;
      }
    }

    if (valid) {
      field.classList.remove('invalid');
    } else {
      field.classList.add('invalid');
    }

    return valid;
  }

  /* Validate on blur */
  form.querySelectorAll('input, textarea').forEach(function (field) {
    field.addEventListener('blur', function () {
      validateField(field);
    });
    field.addEventListener('input', function () {
      if (field.classList.contains('invalid')) {
        validateField(field);
      }
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const fields = form.querySelectorAll('input[required], textarea[required]');
    let allValid = true;

    fields.forEach(function (field) {
      if (!validateField(field)) {
        allValid = false;
      }
    });

    if (!allValid) {
      return;
    }

    /* Simulate form submission */
    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';

    setTimeout(function () {
      form.reset();
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send Message';
      formSuccess.textContent = MSG_FORM_SUCCESS;

      setTimeout(function () {
        formSuccess.textContent = '';
      }, 6000);
    }, 1000);
  });

  /* ---- Scroll-reveal animation ---- */
  const revealElements = document.querySelectorAll(
    '.card, .event-card, .gallery-item, .value, .about-image'
  );

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    revealElements.forEach(function (el) {
      el.classList.add('hidden-reveal');
      revealObserver.observe(el);
    });
  }
}());
