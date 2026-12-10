// Joji site behaviour: popups, Contact fallback, copy-to-clipboard.
(function () {
  var lastFocus = null;

  function openModal(id) {
    var m = document.getElementById(id);
    if (!m) return;
    lastFocus = document.activeElement;
    m.hidden = false;
    var btn = m.querySelector('[data-close]');
    if (btn) btn.focus();
  }

  function closeModals() {
    document.querySelectorAll('.modal').forEach(function (m) { m.hidden = true; });
    if (lastFocus) lastFocus.focus();
  }

  document.addEventListener('click', function (e) {
    var menuToggle = e.target.closest('[data-menu-toggle]');
    if (menuToggle) {
      var menu = menuToggle.parentElement.querySelector('.home-nav');
      if (!menu) return;
      var isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isOpen));
      menuToggle.setAttribute('aria-label', document.documentElement.lang === 'fr'
        ? (isOpen ? 'Ouvrir le menu' : 'Fermer le menu')
        : (isOpen ? 'Open menu' : 'Close menu'));
      menu.classList.toggle('is-open', !isOpen);
      return;
    }

    if (e.target.closest('.home-nav a')) {
      var openMenu = document.querySelector('.home-menu-toggle[aria-expanded="true"]');
      if (openMenu) {
        openMenu.setAttribute('aria-expanded', 'false');
        openMenu.setAttribute('aria-label', document.documentElement.lang === 'fr' ? 'Ouvrir le menu' : 'Open menu');
        openMenu.parentElement.querySelector('.home-nav').classList.remove('is-open');
      }
    }

    var open = e.target.closest('[data-open]');
    if (open) { e.preventDefault(); openModal(open.getAttribute('data-open')); return; }

    if (e.target.closest('[data-close]')) { closeModals(); return; }

    // Click on the dark backdrop closes the popup
    if (e.target.classList && e.target.parentElement && e.target.parentElement.classList.contains('modal')
        && e.target === e.target.parentElement.firstElementChild) { closeModals(); return; }

    // Contact: try the device's email app, show the address list if nothing opens
    var contact = e.target.closest('[data-contact]');
    if (contact) {
      var left = false;
      var mark = function () { left = true; };
      window.addEventListener('blur', mark, { once: true });
      document.addEventListener('visibilitychange', mark, { once: true });
      setTimeout(function () {
        window.removeEventListener('blur', mark);
        document.removeEventListener('visibilitychange', mark);
        if (!left) openModal('contact-modal');
      }, 1200);
      return;
    }

    var copy = e.target.closest('[data-copy]');
    if (copy) {
      var email = copy.getAttribute('data-copy');
      try { navigator.clipboard && navigator.clipboard.writeText(email); } catch (err) {}
      copy.textContent = (document.documentElement.lang === 'fr') ? 'Copié' : 'Copied';
      setTimeout(function () {
        copy.textContent = (document.documentElement.lang === 'fr') ? 'Copier' : 'Copy';
      }, 2000);
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeModals();
  });
})();
