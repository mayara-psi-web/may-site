// Interações da landing: menu mobile e acordeão das perguntas.
(function () {
  // Menu mobile
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  if (menuToggle && mobileMenu) {
    const menuLinks = mobileMenu.querySelectorAll('.menu-link');
    menuToggle.addEventListener('click', () => {
      const open = mobileMenu.classList.toggle('hidden') === false;
      menuToggle.setAttribute('aria-expanded', String(open));
    });
    menuLinks.forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Acordeão das perguntas
  document.querySelectorAll('.faq-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
      const content = trigger.nextElementSibling;
      const icon = trigger.querySelector('.faq-icon');
      trigger.setAttribute('aria-expanded', String(!isExpanded));
      if (content) content.classList.toggle('hidden', isExpanded);
      if (icon) icon.classList.toggle('rotate-180', !isExpanded);
    });
  });
})();
