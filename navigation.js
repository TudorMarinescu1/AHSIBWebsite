(() => {
  const header = document.querySelector('.site-header');
  const nav = header?.querySelector('.nav');
  const toggle = header?.querySelector('.mobile-menu-toggle');
  if (!nav || !toggle) return;

  const dropdowns = [...nav.querySelectorAll('.nav-dropdown')];
  const mobile = matchMedia('(max-width: 760px)');
  const background = [...document.body.children].filter(el => el.matches('main, footer'));
  const brand = header.querySelector('.brand');
  let menuOpen = false;

  function closeDropdowns(except) {
    dropdowns.forEach(item => { if (item !== except) item.open = false; });
  }
  function mobilePanel(item) {
    nav.classList.toggle('has-submenu', !!item);
    dropdowns.forEach(dropdown => dropdown.classList.toggle('mobile-current', dropdown === item));
  }
  function setMenu(open, restoreFocus = true) {
    menuOpen = open;
    document.documentElement.classList.toggle('mobile-nav-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    background.forEach(el => { el.inert = open; });
    if (brand) brand.inert = open;
    if (!open) {
      closeDropdowns();
      mobilePanel(null);
      if (restoreFocus) toggle.focus();
    } else {
      nav.querySelector('summary, a')?.focus();
    }
  }

  toggle.addEventListener('click', () => setMenu(!menuOpen));
  dropdowns.forEach(item => {
    const summary = item.querySelector('summary');
    const back = item.querySelector('.mobile-nav-back');
    item.addEventListener('toggle', () => {
      if (item.open) {
        closeDropdowns(item);
        if (mobile.matches && menuOpen) {
          mobilePanel(item);
          back.focus();
        }
      } else if (mobile.matches && item.classList.contains('mobile-current')) {
        mobilePanel(null);
      }
    });
    back.addEventListener('click', () => {
      item.open = false;
      mobilePanel(null);
      summary.focus();
    });
    item.addEventListener('focusout', () => {
      requestAnimationFrame(() => {
        if (!mobile.matches && !item.contains(document.activeElement)) item.open = false;
      });
    });
  });
  document.addEventListener('click', event => {
    if (!header.contains(event.target)) closeDropdowns();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      const active = dropdowns.find(item => item.open);
      if (mobile.matches && menuOpen && active) {
        active.open = false;
        mobilePanel(null);
        active.querySelector('summary').focus();
      } else if (mobile.matches && menuOpen) setMenu(false);
      else if (active) { active.open = false; active.querySelector('summary').focus(); }
    }
    if (event.key === 'Tab' && mobile.matches && menuOpen) {
      const focusable = [toggle, ...nav.querySelectorAll('summary, a, button')].filter(el => el.getClientRects().length);
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });
  mobile.addEventListener('change', () => {
    if (!mobile.matches && menuOpen) setMenu(false, false);
    closeDropdowns();
    mobilePanel(null);
  });
})();
