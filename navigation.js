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
  let restoringDropdownFocus = false;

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
      nav.querySelector('a')?.focus();
    }
  }

  toggle.addEventListener('click', () => setMenu(!menuOpen));

  // The footer waits behind the page and is uncovered as you scroll to the
  // end (styles.css), but only when it fits on screen; a taller footer
  // scrolls normally so its top isn't hidden. On phones the top bar stays
  // pinned (site.js, home.js), so the footer has to fit below it.
  const footer = document.querySelector('body > .site-footer');
  if (footer) {
    const fit = () => {
      const room = innerHeight - (mobile.matches ? header.offsetHeight : 0);
      document.documentElement.classList.toggle('footer-reveal', footer.offsetHeight <= room);
      document.documentElement.style.setProperty('--footer-space', `${footer.offsetHeight}px`);
    };
    new ResizeObserver(fit).observe(footer, { box: 'border-box' });
    addEventListener('resize', fit);
    fit();

    // A fixed footer can receive focus while it is still covered by <main>.
    // Reveal it immediately so keyboard users can see the focused link.
    const main = document.querySelector('body > main');
    footer.addEventListener('focusin', () => {
      if (!document.documentElement.classList.contains('footer-reveal') || !main) return;
      if (main.getBoundingClientRect().bottom > footer.getBoundingClientRect().top + 1) {
        window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' });
      }
    });
  }

  // On phones every page is listed on one screen, and Home, Courses and
  // IB Experiences are just labels over their pages (navigation.css), so
  // they don't open or take focus there.
  [...nav.querySelectorAll(':scope > a, :scope > .nav-dropdown > summary, .nav-menu a')]
    .forEach((el, i) => el.style.setProperty('--rise', i));
  function labelMode() {
    dropdowns.forEach(item => {
      const summary = item.querySelector('summary');
      if (mobile.matches) summary.setAttribute('tabindex', '-1');
      else summary.removeAttribute('tabindex');
    });
  }
  labelMode();
  mobile.addEventListener('change', labelMode);
  dropdowns.forEach(item => item.querySelector('summary').addEventListener('click', event => {
    if (mobile.matches) event.preventDefault();
  }));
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
      else if (active) {
        active.open = false;
        restoringDropdownFocus = true;
        active.querySelector('summary').focus();
        restoringDropdownFocus = false;
      }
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

  // Desktop with a mouse or trackpad: a menu opens while you point at it, and
  // clicking its name (Home, Courses, IB Experiences) goes to its first page.
  // On a touchscreen, tapping the name opens and closes the menu instead, and
  // keyboard focus opens the dropdown on desktop.
  let lastPointer = 'mouse';
  document.addEventListener('pointerdown', event => { lastPointer = event.pointerType; }, true);

  // Place an open menu's row of links: starting right under its name (but
  // not running off the right edge), and on the homepage the same distance
  // under the names as on other pages, since that bar is taller.
  function placeRow(item) {
    const menu = item.querySelector('.nav-menu');
    const summary = item.querySelector('summary');
    if (!item.open || mobile.matches || !menu) return;
    const bar = header.getBoundingClientRect();
    const links = [...menu.querySelectorAll('a')];
    const gap = parseFloat(getComputedStyle(menu).columnGap) || 0;
    const width = links.reduce((sum, a) => sum + a.getBoundingClientRect().width, 0) + gap * (links.length - 1);
    const right = parseFloat(getComputedStyle(menu).paddingRight) || 0;
    const x = Math.min(summary.getBoundingClientRect().left - bar.left, bar.width - right - width);
    menu.style.setProperty('--menu-x', `${Math.max(0, x)}px`);
    const nameBottom = summary.getBoundingClientRect().bottom;
    const overlay = header.classList.contains('site-header--overlay');
    menu.style.setProperty('--menu-top', `${nameBottom - bar.top + 15}px`);
    // Invisible bridge from the name down to the row, so the menu stays
    // open while the mouse travels across the gap.
    const gapBelow = overlay ? 15 : bar.bottom - nameBottom;
    menu.style.setProperty('--menu-gap', `${Math.max(0, gapBelow) + 12}px`);
  }

  // The top bar changes size as you move between the homepage and the other
  // pages (it grows or shrinks for a moment). Keep any open row in place
  // while that happens, instead of leaving it where the bar was.
  new ResizeObserver(() => dropdowns.forEach(placeRow)).observe(header);

  dropdowns.forEach(item => {
    const summary = item.querySelector('summary');
    const firstPage = item.querySelector('.nav-menu a[href]');
    let closeTimer;

    summary.addEventListener('focus', () => {
      if (!mobile.matches && !restoringDropdownFocus && summary.matches(':focus-visible')) {
        item.open = true;
      }
    });

    // Desktop menus open as a row of links under the top bar (styles.css).
    item.addEventListener('toggle', () => placeRow(item));

    item.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'mouse' || mobile.matches) return;
      clearTimeout(closeTimer);
      item.open = true;
    });
    item.addEventListener('pointerleave', event => {
      if (event.pointerType !== 'mouse' || mobile.matches) return;
      closeTimer = setTimeout(() => {
        if (!item.contains(document.activeElement)) item.open = false;
      }, 150);
    });

    summary.addEventListener('click', event => {
      // event.detail is 0 for Enter or Space, so the keyboard keeps toggling.
      if (mobile.matches || lastPointer !== 'mouse' || event.detail === 0 || !firstPage) return;
      event.preventDefault();
      // Click the real link, so new-tab clicks and the top bar animation work.
      firstPage.dispatchEvent(new MouseEvent('click', {
        bubbles: true, cancelable: true, view: window,
        metaKey: event.metaKey, ctrlKey: event.ctrlKey, shiftKey: event.shiftKey, altKey: event.altKey,
      }));
    });
  });
})();
