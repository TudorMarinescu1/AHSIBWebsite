(() => {
  // Old explicit index.html links still load the same file. Clean their
  // address without another fetch or losing a course filter or fragment.
  // Only canonical content pages, never the custom 404 or file:// previews.
  if (document.querySelector('link[rel="canonical"]') &&
      /^https?:$/.test(location.protocol) && location.pathname.endsWith('/index.html')) {
    const url = new URL(location.href);
    url.pathname = url.pathname.slice(0, -'index.html'.length);
    try { history.replaceState(history.state, '', url.href); } catch (error) { /* keep the working URL */ }
  }

  const header = document.querySelector('.site-header');
  const nav = header?.querySelector('.nav');
  const toggle = header?.querySelector('.mobile-menu-toggle');
  if (!nav || !toggle) return;

  const dropdowns = [...nav.querySelectorAll('.nav-dropdown')];
  const mobile = matchMedia('(max-width: 760px)');
  const background = [...document.body.children].filter(el => el.matches('main, footer, .skip-link'));
  const brand = header.querySelector('.brand');

  // Closed desktop disclosures can hide their links from assistive technology
  // even when CSS makes them look open. Build a flat phone menu from the same
  // links, so the two layouts stay in sync without relying on that override.
  const mobileNav = document.createElement('nav');
  mobileNav.id = 'mobile-primary-nav';
  mobileNav.className = 'mobile-nav';
  mobileNav.setAttribute('aria-label', nav.getAttribute('aria-label') || 'Primary');
  let rise = 0;
  function copyLink(link) {
    const copy = link.cloneNode(true);
    if (copy.classList.contains('is-active')) copy.setAttribute('aria-current', 'page');
    copy.style.setProperty('--rise', rise++); // one after another
    return copy;
  }
  [...nav.children].forEach(item => {
    if (item.matches('a[href]')) {
      mobileNav.append(copyLink(item));
    } else if (item.matches('.nav-dropdown')) {
      const group = document.createElement('div');
      group.className = 'mobile-nav-group';
      group.setAttribute('role', 'group');
      // The group's name, faded, above its pages.
      const label = document.createElement('div');
      label.className = 'mobile-nav-label';
      label.id = `mobile-nav-label-${rise}`;
      label.textContent = item.querySelector('summary').textContent.trim();
      label.style.setProperty('--rise', rise++);
      group.setAttribute('aria-labelledby', label.id);
      group.append(label, ...[...item.querySelectorAll('.nav-menu a[href]')].map(copyLink));
      mobileNav.append(group);
    }
  });
  nav.after(mobileNav);
  toggle.setAttribute('aria-controls', mobileNav.id);
  let menuOpen = false;
  let restoringDropdownFocus = false;

  function closeDropdowns(except) {
    dropdowns.forEach(item => { if (item !== except) item.open = false; });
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
      if (restoreFocus) toggle.focus();
    } else {
      mobileNav.style.setProperty('--menu-top', `${header.offsetHeight}px`);
      mobileNav.scrollTop = 0;
      mobileNav.querySelector('a')?.focus({ preventScroll: true });
    }
  }

  toggle.addEventListener('click', () => setMenu(!menuOpen));
  // The magnifier stays in the bar while the menu is open; search takes over.
  const searchButton = header.querySelector('.site-search-open');
  searchButton?.addEventListener('click', () => { if (menuOpen) setMenu(false, false); });

  // The footer waits behind the page and is uncovered as you scroll to the
  // end (styles.css), but only when it fits on screen; a taller footer
  // scrolls normally so its top isn't hidden.
  // Only with a mouse or trackpad on a wide screen: on phones and tablets the
  // browser's toolbars grow and shrink the screen while you scroll, which
  // flipped the footer between fixed and normal right at the bottom of the
  // page and looked like a second bounce.
  const footer = document.querySelector('body > .site-footer');
  if (footer) {
    const roomy = matchMedia('(hover: hover) and (pointer: fine) and (min-width: 761px)');
    const fit = () => {
      document.documentElement.classList.toggle('footer-reveal', roomy.matches && footer.offsetHeight <= innerHeight);
      document.documentElement.style.setProperty('--footer-space', `${footer.offsetHeight}px`);
    };
    new ResizeObserver(fit).observe(footer, { box: 'border-box' });
    addEventListener('resize', fit);
    roomy.addEventListener('change', fit);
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

  dropdowns.forEach(item => {
    item.addEventListener('toggle', () => {
      if (item.open) closeDropdowns(item);
    });
    item.addEventListener('focusout', () => {
      requestAnimationFrame(() => {
        if (!item.contains(document.activeElement)) item.open = false;
      });
    });
  });
  document.addEventListener('click', event => {
    if (!header.contains(event.target)) closeDropdowns();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      if (menuOpen) {
        setMenu(false);
        return;
      }
      const active = dropdowns.find(item => item.open);
      if (active) {
        active.open = false;
        restoringDropdownFocus = true;
        active.querySelector('summary').focus();
        restoringDropdownFocus = false;
      }
    }
    if (event.key === 'Tab' && mobile.matches && menuOpen) {
      const focusable = [toggle, ...mobileNav.querySelectorAll('a[href]'), searchButton].filter(Boolean);
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });
  mobile.addEventListener('change', () => {
    if (!mobile.matches && menuOpen) setMenu(false, false);
    closeDropdowns();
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

/* A bounce at the top and bottom of the page for mouse wheels.
   Browsers only rubber-band for trackpads and touch screens. A mouse wheel
   that scrolls in steps (even with the browser smoothing it) just stops dead
   at the ends, so this adds a short spring that moves the page the same way
   the real bounce does: past the top it pulls down to show the dark
   background, past the bottom it pushes up. Trackpads keep their own bounce,
   and nothing moves when the device asks for reduced motion. */
(() => {
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const main = document.querySelector('body > main');
  const footer = document.querySelector('body > .site-footer');
  const header = document.querySelector('.site-header');
  if (!main || !('animate' in main)) return;

  let lastBounce = 0;

  // A wheel click reports whole "lines" (Firefox) or steps of 120 (Chrome,
  // Safari, Edge). Trackpads send small, uneven amounts.
  const isWheel = event => event.deltaMode !== 0
    || (Math.abs(event.wheelDeltaY || 0) >= 120 && event.wheelDeltaY % 120 === 0);

  addEventListener('wheel', event => {
    if (reduceMotion.matches || event.ctrlKey || !event.deltaY || !isWheel(event)) return;
    if (document.documentElement.classList.contains('mobile-nav-open')) return;
    const root = document.documentElement;
    const atTop = scrollY <= 0 && event.deltaY < 0;
    const atBottom = scrollY + innerHeight >= root.scrollHeight - 1 && event.deltaY > 0;
    if (!atTop && !atBottom) return;

    // One bounce per burst of wheel clicks.
    const now = performance.now();
    if (now - lastBounce < 700) return;
    lastBounce = now;

    const distance = atTop ? 42 : -42;
    const moving = [main];
    // The top bar rides along when it's attached to the page (every page but
    // the homepage); the footer rides along unless it's fixed behind the page.
    if (atTop && header && !header.classList.contains('site-header--overlay')) moving.push(header);
    if (atBottom && footer && !root.classList.contains('footer-reveal')) moving.push(footer);

    // A quick push out, then a slower settle back, like the real bounce.
    moving.forEach(el => el.animate(
      [
        { translate: '0 0', easing: 'cubic-bezier(0.2, 0.7, 0.3, 1)' },
        { translate: `0 ${distance}px`, offset: 0.3, easing: 'cubic-bezier(0.45, 0, 0.2, 1)' },
        { translate: '0 0' }
      ],
      { duration: 650 }
    ));
  }, { passive: true });
})();

/* The site's own popup, used instead of the browser's confirm() and alert()
   boxes so every message looks like the rest of the site.
     await siteDialog.confirm({ title, message, confirmLabel, cancelLabel })
       resolves true (confirm) or false (cancel, Esc, or a click outside).
       Add danger: true when confirming clears something, for a red button.
     await siteDialog.alert({ title, message, confirmLabel })
   Built on <dialog>, so focus stays inside it while it's open and returns
   to where it was afterward. */
window.siteDialog = (() => {
  let dialog;

  function build() {
    dialog = document.createElement('dialog');
    dialog.className = 'site-dialog';
    dialog.setAttribute('aria-labelledby', 'site-dialog-title');
    dialog.setAttribute('aria-describedby', 'site-dialog-message');
    dialog.innerHTML = `
      <form method="dialog">
        <h2 id="site-dialog-title"></h2>
        <p id="site-dialog-message"></p>
        <div class="site-dialog-actions">
          <button class="button secondary" value="cancel" type="submit"></button>
          <button class="button primary" value="confirm" type="submit"></button>
        </div>
      </form>`;
    // A click on the dimmed area outside the box counts as cancel.
    dialog.addEventListener('click', event => {
      if (event.target === dialog) dialog.close('cancel');
    });
    document.body.append(dialog);
  }

  function open({ title, message = '', confirmLabel = 'OK', cancelLabel = null, danger = false }) {
    if (!dialog) build();
    dialog.querySelector('h2').textContent = title;
    const text = dialog.querySelector('p');
    text.textContent = message;
    text.hidden = !message;
    const [cancel, confirm] = dialog.querySelectorAll('button');
    confirm.textContent = confirmLabel;
    confirm.classList.toggle('danger', danger);
    confirm.classList.toggle('primary', !danger);
    cancel.textContent = cancelLabel || '';
    cancel.hidden = !cancelLabel;
    dialog.returnValue = '';
    return new Promise(resolve => {
      dialog.addEventListener('close', () => resolve(dialog.returnValue === 'confirm'), { once: true });
      dialog.showModal();
      (cancelLabel ? cancel : confirm).focus();
    });
  }

  return {
    confirm: options => open({ confirmLabel: 'OK', cancelLabel: 'Cancel', ...options }),
    alert: options => open({ confirmLabel: 'OK', ...options, cancelLabel: null }),
  };
})();

/* The site's own dropdown. Every <select> on the site is swapped for a
   button that opens a list styled like the rest of the site, instead of the
   browser's built-in menu. The <select> stays in the page (hidden), so
   scripts keep reading and setting its value as usual and get its "change"
   event; a script that changes the value itself should fire "change" too,
   so the button shows it. Keyboard: Enter, Space or the arrow keys open
   it; the arrows, Home and End move; Enter or Space picks; Esc closes;
   typing a letter jumps to the option that starts with it. */
(() => {
  let count = 0;

  function enhance(select) {
    if (select.multiple || select.closest('.site-select')) return;
    const n = ++count;
    const label = select.getAttribute('aria-label')
      || (select.labels && select.labels[0] ? select.labels[0].textContent.trim() : '');

    const box = document.createElement('div');
    box.className = 'site-select';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'site-select-button';
    button.setAttribute('aria-haspopup', 'listbox');
    button.setAttribute('aria-expanded', 'false');
    const list = document.createElement('ul');
    list.className = 'site-select-list';
    list.id = `site-select-list-${n}`;
    list.setAttribute('role', 'listbox');
    list.tabIndex = -1;
    if (label) list.setAttribute('aria-label', label);
    list.hidden = true;
    button.setAttribute('aria-controls', list.id);

    const options = [...select.options].map((option, i) => {
      const item = document.createElement('li');
      item.id = `site-select-${n}-${i}`;
      item.setAttribute('role', 'option');
      item.textContent = option.textContent;
      if (option.disabled) item.setAttribute('aria-disabled', 'true');
      list.append(item);
      return item;
    });

    select.before(box);
    box.append(button, list, select);
    select.hidden = true;
    select.tabIndex = -1;
    button.disabled = select.disabled;

    let active = select.selectedIndex;
    const usable = (i) => i >= 0 && i < options.length && !select.options[i].disabled;

    const show = () => {
      const chosen = select.options[select.selectedIndex];
      button.textContent = chosen ? chosen.textContent : '';
      button.setAttribute('aria-label', label ? `${label}: ${button.textContent}` : button.textContent);
      options.forEach((item, i) => item.setAttribute('aria-selected', String(i === select.selectedIndex)));
    };
    const point = (i) => {
      if (!usable(i)) return;
      active = i;
      options.forEach((item, k) => item.classList.toggle('is-active', k === i));
      list.setAttribute('aria-activedescendant', options[i].id);
      options[i].scrollIntoView({ block: 'nearest' });
    };
    const open = () => {
      if (!list.hidden || button.disabled) return;
      list.hidden = false;
      button.setAttribute('aria-expanded', 'true');
      // Open upward when there's no room below.
      box.classList.remove('is-up');
      const room = window.innerHeight - button.getBoundingClientRect().bottom;
      if (room < list.offsetHeight + 12 && button.getBoundingClientRect().top > list.offsetHeight + 12) box.classList.add('is-up');
      point(select.selectedIndex >= 0 ? select.selectedIndex : 0);
      list.focus({ preventScroll: true });
    };
    const close = (refocus) => {
      if (list.hidden) return;
      list.hidden = true;
      button.setAttribute('aria-expanded', 'false');
      if (refocus) button.focus({ preventScroll: true });
    };
    const choose = (i) => {
      if (!usable(i)) return;
      const changed = select.selectedIndex !== i;
      select.selectedIndex = i;
      show();
      close(true);
      if (changed) select.dispatchEvent(new Event('change', { bubbles: true }));
    };
    const step = (from, by) => {
      let i = from + by;
      while (i >= 0 && i < options.length && !usable(i)) i += by;
      return usable(i) ? i : from;
    };

    button.addEventListener('click', () => (list.hidden ? open() : close(true)));
    button.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        open();
      }
    });
    list.addEventListener('keydown', (event) => {
      const keys = {
        ArrowDown: () => point(step(active, 1)),
        ArrowUp: () => point(step(active, -1)),
        Home: () => point(step(-1, 1)),
        End: () => point(step(options.length, -1)),
        Enter: () => choose(active),
        ' ': () => choose(active),
        Escape: () => close(true),
      };
      if (keys[event.key]) {
        event.preventDefault();
        keys[event.key]();
      } else if (event.key === 'Tab') {
        close(false);
      } else if (event.key.length === 1) {
        const letter = event.key.toLowerCase();
        const match = options.findIndex((item, i) => usable(i) && item.textContent.trim().toLowerCase().startsWith(letter));
        if (match >= 0) point(match);
      }
    });
    list.addEventListener('pointermove', (event) => {
      const item = event.target.closest('[role="option"]');
      if (item) point(options.indexOf(item));
    });
    list.addEventListener('click', (event) => {
      const item = event.target.closest('[role="option"]');
      if (item) choose(options.indexOf(item));
    });
    list.addEventListener('focusout', (event) => {
      if (!box.contains(event.relatedTarget)) close(false);
    });
    document.addEventListener('pointerdown', (event) => {
      if (!box.contains(event.target)) close(false);
    });
    select.addEventListener('change', show);
    show();
  }

  document.querySelectorAll('select').forEach(enhance);
})();
