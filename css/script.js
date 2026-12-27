(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open navigation');
    }));
  }
  const form = document.querySelector('.subscribe-form');
  const message = document.querySelector('.form-message');
  if (form && message) {
    form.addEventListener('submit', event => {
      event.preventDefault();
      const email = form.querySelector('input[type="email"]');
      if (!email || !email.checkValidity()) {
        email?.reportValidity();
        return;
      }
      message.textContent = 'Thanks for subscribing! This demo form does not send or store your email.';
      form.reset();
    });
  }
})();
