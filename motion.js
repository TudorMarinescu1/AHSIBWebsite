/* Motion shared by every page (styled in the "Motion" part of styles.css).
   - Headlines that set themselves: each page's main heading rises into
     place word by word as the page opens, then the intro sentence fades in.
   - Scoreboard numbers: anything marked data-scoreboard rolls its digits
     into place, like the stadium scoreboard, when it reaches the screen. If
     the Content sheet changes the number later, it rolls to the new one.
   - Words follow the pointer: on a computer, the giant .huge words (TOK,
     HL, Juniors) and the big terms of each pathway's formula (3 HL, TOK,
     Any, 3 of 6) grow letter by letter as the mouse comes near. They never
     shrink below their normal size.
   - A gold wipe between pages, only for site menu links (the top bar's
     menus and the phone menu) that go to a different menu group, like
     Pathways to Courses. Other links load the page normally.
   With "reduce motion" on, none of it runs and everything is simply there. */
(() => {
  const root = document.documentElement;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));

  // ---------- Headlines that set themselves ----------
  // The <head> of each page adds the "heading-rise" class before the first paint
  // (when motion is allowed), which keeps the heading hidden until this runs.
  // If this file is slow or fails, a CSS fallback shows the heading anyway
  // after 1.5 seconds, so it's never left hidden.
  (() => {
    if (!root.classList.contains('heading-rise')) return;
    const box = document.querySelector('.page-hero, .hero-content');
    const heading = box?.querySelector('h1');
    // Too late to look intentional (slow connection): just show it.
    if (!heading || reduceMotion.matches || performance.now() > 1300) {
      root.classList.remove('heading-rise');
      return;
    }
    const original = [...heading.childNodes].map((node) => node.cloneNode(true));
    let count = 0;
    // Wrap every word in two spans: the outer one clips, the inner one rises.
    // Spaces stay plain text so lines break where they did; <br> stays put;
    // words joined by a non-breaking space stay one word.
    const wrapWords = (parent) => {
      [...parent.childNodes].forEach((node) => {
        if (node.nodeType === Node.ELEMENT_NODE) { wrapWords(node); return; }
        if (node.nodeType !== Node.TEXT_NODE || !node.textContent.trim()) return;
        const parts = node.textContent.split(/( +)/);
        const pieces = parts.filter(Boolean).map((part) => {
          if (/^ +$/.test(part)) return document.createTextNode(part);
          const outer = document.createElement('span');
          const inner = document.createElement('span');
          outer.className = 'rise-word';
          inner.style.setProperty('--i', count++);
          inner.textContent = part;
          outer.append(inner);
          return outer;
        });
        node.replaceWith(...pieces);
      });
    };
    wrapWords(heading);
    box.classList.add('is-rising');
    // Once the last word lands, put the heading back exactly as it was.
    const words = heading.querySelectorAll('.rise-word > span');
    const last = words[words.length - 1];
    let restored = false;
    const restore = () => {
      if (restored) return;
      restored = true;
      heading.replaceChildren(...original);
      root.classList.remove('heading-rise');
    };
    if (last) last.addEventListener('animationend', restore, { once: true });
    setTimeout(restore, 2500); // backup if the animation never runs
  })();

  // ---------- Scoreboard numbers ----------
  // Each digit becomes a short column of 0 to 9 that slides to its number.
  // The real number stays readable by screen readers the whole time, and the
  // plain text goes back in once the digits stop.
  (() => {
    const boards = document.querySelectorAll('[data-scoreboard]');
    if (!boards.length || !('IntersectionObserver' in window)) return;
    const ROLL_MS = 1400;
    const STAGGER_MS = 110;

    boards.forEach((board) => {
      let value = board.textContent.trim();
      let seen = false;
      let timer = 0;

      const watcher = new MutationObserver(() => {
        const next = board.textContent.trim();
        if (next === value) return;
        const from = seen ? value : '';
        value = next;
        // A new number from the Content sheet: roll to it if it's already
        // been rolled once (otherwise it'll roll when it reaches the screen).
        if (seen && !reduceMotion.matches) roll(from, next);
      });
      const quietly = (change) => {
        change();
        watcher.takeRecords();
      };
      watcher.observe(board, { childList: true, characterData: true, subtree: true });

      function roll(from, to) {
        clearTimeout(timer);
        if (!to) return;
        quietly(() => {
          const style = getComputedStyle(board);
          const lineHeight = parseFloat(style.lineHeight) || parseFloat(style.fontSize) * 1.1;
          board.style.setProperty('--sb-h', `${lineHeight}px`);
          const spoken = document.createElement('span');
          spoken.className = 'visually-hidden';
          spoken.textContent = to;
          const row = document.createElement('span');
          row.className = 'sb-row';
          row.setAttribute('aria-hidden', 'true');
          const cells = [...to].map((character) => {
            const cell = document.createElement('span');
            cell.className = 'sb-cell';
            cell.textContent = character;
            row.append(cell);
            return cell;
          });
          board.replaceChildren(spoken, row);
          // Each column is exactly as wide as its final digit, so nothing
          // shifts when the plain number goes back in.
          const widths = cells.map((cell) => cell.getBoundingClientRect().width);
          const fromDigits = from.replace(/\D/g, '').padStart(to.replace(/\D/g, '').length, '0');
          let digitIndex = 0;
          cells.forEach((cell, i) => {
            cell.style.width = `${widths[i]}px`;
            if (!/\d/.test(to[i])) return;
            const start = Number(fromDigits[digitIndex++] || 0);
            const strip = document.createElement('span');
            strip.className = 'sb-strip';
            strip.dataset.to = to[i];
            for (let d = 0; d <= 9; d++) {
              const digit = document.createElement('span');
              digit.textContent = d;
              strip.append(digit);
            }
            strip.style.transform = `translateY(${-start * lineHeight}px)`;
            cell.replaceChildren(strip);
          });
          void row.offsetWidth; // start from the old digits, then slide
          row.querySelectorAll('.sb-strip').forEach((strip, i) => {
            strip.style.transition = `transform ${ROLL_MS}ms cubic-bezier(.16,.84,.24,1) ${i * STAGGER_MS}ms`;
            strip.style.transform = `translateY(${-Number(strip.dataset.to) * lineHeight}px)`;
          });
        });
        const strips = board.querySelectorAll('.sb-strip').length;
        timer = setTimeout(() => quietly(() => {
          board.textContent = to;
          board.style.removeProperty('--sb-h');
        }), ROLL_MS + strips * STAGGER_MS + 100);
      }

      const onScreen = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting || seen) return;
        seen = true;
        onScreen.disconnect();
        if (!reduceMotion.matches) roll('', value);
      }, { threshold: 0.6 });
      onScreen.observe(board);
    });
  })();

  // ---------- Words follow the pointer ----------
  // Only with a mouse or trackpad: there's no pointer to follow on a phone.
  // Each letter grows (up to GROW times its size) the closer the mouse is.
  (() => {
    const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
    if (!finePointer.matches) return;
    const GROW = 1.18;
    const words = [...document.querySelectorAll('.huge:not([data-scoreboard]), .formula .eq b')]
      .filter((word) => word.children.length === 0 && word.textContent.trim());
    if (!words.length) return;

    // One span per letter for the eyes; the whole word for screen readers.
    const pressable = words.map((word) => {
      const text = word.textContent;
      const spoken = document.createElement('span');
      spoken.className = 'visually-hidden';
      spoken.textContent = text;
      const shown = document.createElement('span');
      shown.setAttribute('aria-hidden', 'true');
      const letters = [...text].map((character) => {
        const letter = document.createElement('span');
        letter.className = 'press-letter';
        letter.textContent = character;
        shown.append(letter);
        return letter;
      });
      word.replaceChildren(spoken, shown);
      return { word, letters, active: false, visible: false };
    });

    const onScreen = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const item = pressable.find((p) => p.word === entry.target);
        if (item) item.visible = entry.isIntersecting;
      });
    });
    pressable.forEach((item) => onScreen.observe(item.word));

    let pointer = null;
    let frame = 0;
    const relax = (item) => {
      item.letters.forEach((letter) => { letter.style.transform = ''; });
      item.active = false;
    };
    function update() {
      frame = 0;
      pressable.forEach((item) => {
        if (!pointer || !item.visible || reduceMotion.matches) {
          if (item.active) relax(item);
          return;
        }
        const box = item.word.getBoundingClientRect();
        const size = parseFloat(getComputedStyle(item.word).fontSize);
        const reach = size * 0.6; // how far outside the word it starts to react
        const inside = pointer.x > box.left - reach && pointer.x < box.right + reach
          && pointer.y > box.top - reach && pointer.y < box.bottom + reach;
        if (!inside) {
          if (item.active) relax(item);
          return;
        }
        item.active = true;
        item.letters.forEach((letter) => {
          const r = letter.getBoundingClientRect();
          const distance = Math.hypot(pointer.x - (r.left + r.width / 2), pointer.y - (r.top + r.height / 2));
          const near = 1 - clamp(distance / (size * 1.6));
          letter.style.transform = near > 0 ? `scale(${(1 + (GROW - 1) * near).toFixed(3)})` : '';
        });
      });
    }
    const queue = () => { if (!frame) frame = requestAnimationFrame(update); };
    document.addEventListener('pointermove', (event) => {
      if (event.pointerType !== 'mouse') return;
      pointer = { x: event.clientX, y: event.clientY };
      queue();
    }, { passive: true });
    // The mouse left the window.
    document.addEventListener('mouseout', (event) => {
      if (!event.relatedTarget) { pointer = null; queue(); }
    });
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('blur', () => { pointer = null; queue(); });
  })();

  // ---------- A gold wipe between pages ----------
  // styles.css turns on the browser's page-to-page transitions (where the
  // browser has them and motion is allowed) and draws the wipe. Here, every
  // transition is skipped unless the click was on a link in the site menu.
  (() => {
    let fromMenu = false;
    // A page's menu group: its dropdown (Home, Pathways, Courses, IB
    // Experiences), or the link itself for a page on its own (IB Student
    // Board). The wipe only plays between different groups, so going from
    // IB Diploma to IB Certificate just loads the page.
    const page = (path) => path.replace(/index\.html$/, '');
    const groupOf = (link) => link.closest('.nav-dropdown') || link;
    // The phone menu clones the desktop links without their dropdown elements.
    // Look up both menus in the desktop source so their groups compare the same.
    const menuLinks = [...document.querySelectorAll('.site-header .nav a[href]')];
    const findMenuLink = (path) => menuLinks.find((link) => page(link.pathname) === page(path));
    const here = findMenuLink(location.pathname);
    const hereGroup = here ? groupOf(here) : null;
    document.addEventListener('click', (event) => {
      const link = event.target.closest?.('a[href]');
      const menuLink = link?.closest('.site-header .nav, .site-header .mobile-nav')
        ? findMenuLink(link.pathname) : null;
      fromMenu = Boolean(link && menuLink
        && link.origin === location.origin && link.target !== '_blank'
        && groupOf(menuLink) !== hereGroup
        && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey);
    }, true);
    window.addEventListener('pageswap', (event) => {
      const wipe = event.viewTransition;
      fromMenu = fromMenu && !reduceMotion.matches;
      if (wipe) {
        // A skipped or interrupted wipe just means the page loads plainly;
        // don't report it as an error in the console.
        [wipe.ready, wipe.finished, wipe.updateCallbackDone].forEach((step) => step?.catch(() => {}));
        if (!fromMenu) wipe.skipTransition();
      }
      fromMenu = false;
    });
    // Coming back to this page from the back-forward cache: start fresh.
    window.addEventListener('pageshow', () => { fromMenu = false; });
  })();
})();
