/**
 * Main JavaScript for Psychic Charmaine - The Good One
 * Standalone, lightweight script (no external dependencies)
 */

document.addEventListener('DOMContentLoaded', function () {
  // 1. Mobile Menu Toggle
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', function () {
      navMenu.classList.toggle('open');
      const isOpen = navMenu.classList.contains('open');
      menuToggle.setAttribute('aria-expanded', isOpen);
      menuToggle.innerHTML = isOpen ? '&#10005;' : '&#9776;';
    });

    // Close menu when clicking outside or on a link
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        menuToggle.innerHTML = '&#9776;';
      });
    });
  }

  // 2. Contact / Inquiry Form Handler
  const contactForms = document.querySelectorAll('.inquiry-form');
  contactForms.forEach(form => {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      
      const alertBox = form.querySelector('.form-alert');
      const submitBtn = form.querySelector('.submit-btn');
      const originalText = submitBtn.textContent;

      submitBtn.textContent = 'Sending...';
      submitBtn.disabled = true;

      // Simulate sending inquiry (or can be hooked into Formspree, EmailJS, or server endpoint)
      setTimeout(() => {
        if (alertBox) {
          alertBox.classList.add('success');
          alertBox.textContent = 'Thank you for reaching out! Charmaine has received your details and will contact you shortly.';
        }
        form.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
      }, 800);
    });
  });

  // 3. Set Active Navigation Item Based on Current Page
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
});
