/* Shared by every page except the homepage.
   - The top bar is the thin version. Coming straight from the homepage, it
     starts at the homepage's full size and shrinks as the page opens.
   - The bar isn't pinned: scrolling down slides it away at 1/3 the speed of
     the page, so the page scrolls up underneath it until it's gone. On
     phones and narrow windows it stays pinned at the top. */
(() => {
  const header = document.querySelector('.site-header:not(.site-header--overlay)');
  if (!header) return;

  const root = document.documentElement;
  const PARALLAX = 1 / 3; // the bar moves at a third of the scroll speed
  const SHRINK_DELAY = 180; // ms the full-size bar shows before shrinking

  const homePath = new URL('.', document.currentScript.src).pathname;

  // Set by the homepage when you click a link on it (see home.js). Links
  // there open new tabs without a referrer, so this note is how we know.
  function cameFromHome() {
    let stamp = 0;
    try {
      stamp = Number(localStorage.getItem('ahs-left-home')) || 0;
      localStorage.removeItem('ahs-left-home');
    } catch (error) { /* storage blocked: fall back to the referrer */ }
    if (Date.now() - stamp < 10000) return true;
    try {
      const referrer = new URL(document.referrer);
      const path = referrer.pathname.replace(/index\.html$/, '');
      return referrer.origin === location.origin && (path === homePath || path === homePath + 'home/');
    } catch (error) { return false; }
  }

  // Measure the bar at full size and thin, without animating.
  function measure() {
    const wasCondensed = header.classList.contains('is-condensed');
    header.classList.add('no-transition');

    header.classList.remove('is-condensed');
    const full = header.offsetHeight;
    header.classList.add('is-condensed');
    const thin = header.offsetHeight;

    header.classList.toggle('is-condensed', wasCondensed);
    void header.offsetHeight;
    header.classList.remove('no-transition');

    root.style.setProperty('--header-full-space', `${full}px`);
    root.style.setProperty('--header-condensed-space', `${thin}px`);
    return { full, thin };
  }

  // Room reserved at the top of the page always matches the bar's size.
  function reserve(px) {
    root.style.setProperty('--header-space', `${px}px`);
  }

  // Clicking a link to the homepage: leave a note so the homepage starts
  // with the thin bar and grows it back (see the main index.html).
  function noteGoingHome(event) {
    const link = event.target.closest('a[href]');
    if (!link || link.origin !== location.origin || link.pathname.replace(/index\.html$/, '') !== homePath) return;
    try { localStorage.setItem('ahs-left-page', String(Date.now())); } catch (error) { /* storage blocked */ }
  }
  document.addEventListener('click', noteGoingHome);
  document.addEventListener('auxclick', noteGoingHome);

  // The bar's live height, so styles.css can let the page start behind it
  // while it stays attached to the page (and bounces with it).
  new ResizeObserver(() => {
    root.style.setProperty('--header-live', `${header.offsetHeight}px`);
  }).observe(header, { box: 'border-box' });

  const sizes = measure();

  if (cameFromHome()) {
    // Start big (like the homepage), then shrink with the page following.
    reserve(sizes.full);
    root.classList.add('header-arriving');
    setTimeout(() => {
      header.classList.add('is-condensed');
      reserve(sizes.thin);
      setTimeout(() => root.classList.remove('header-arriving'), 700);
    }, SHRINK_DELAY);
  } else {
    header.classList.add('no-transition');
    header.classList.add('is-condensed');
    reserve(sizes.thin);
    void header.offsetHeight;
    header.classList.remove('no-transition');
  }

  // Slide the bar away at a third of the scroll speed. With "reduce motion"
  // on in the device settings, it scrolls away with the page instead, like a
  // normal top bar, since the slower-moving layer is the motion that bothers
  // people.
  // On phones and narrow windows (the ones with the menu button) the bar
  // stays pinned at the top instead.
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const narrow = matchMedia('(max-width: 760px)');
  let ticking = false;
  function follow() {
    ticking = false;
    const limit = header.offsetHeight + 30; // a bit extra so the shadow clears too
    const speed = reduceMotion.matches ? 1 : PARALLAX;
    const shift = narrow.matches ? 0 : Math.min(window.scrollY * speed, limit);
    header.style.transform = shift ? `translateY(${-shift}px)` : '';
  }
  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(follow);
    }
  }, { passive: true });
  reduceMotion.addEventListener('change', follow);
  narrow.addEventListener('change', follow);
  follow();

  window.addEventListener('resize', () => {
    const s = measure();
    if (!root.classList.contains('header-arriving')) reserve(s.thin);
  });
  if (document.fonts) {
    document.fonts.ready.then(() => {
      const s = measure();
      if (!root.classList.contains('header-arriving')) reserve(s.thin);
    });
  }
})();

/* Jumping to a part of a box marked data-jump-center (the diploma page's
   gold core, for #tok, #ee, #cas and #core) shows the whole box in the
   middle of the screen instead of cutting off its top. If the box is taller
   than the screen (phones), its top goes just under the top bar, unless
   that would leave the part you jumped to off screen; then that part goes
   at the top. Works for links on the page and links from other pages. */
(() => {
  const boxes = document.querySelectorAll('[data-jump-center]');
  if (!boxes.length) return;
  const header = document.querySelector('.site-header');
  const narrow = matchMedia('(max-width: 760px)');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

  const targetOf = (hash) => {
    let id = '';
    try { id = decodeURIComponent(hash.slice(1)); } catch (error) { return null; }
    const target = id && document.getElementById(id);
    const box = target && target.closest('[data-jump-center]');
    return box ? { target, box } : null;
  };

  const jump = ({ target, box }, smooth) => {
    // The top bar stays pinned on phones; on wider screens it has slid away.
    const top = narrow.matches && header ? header.offsetHeight : 0;
    const room = window.innerHeight - top;
    const boxBox = box.getBoundingClientRect();
    const boxTop = boxBox.top + window.scrollY;
    let y;
    if (boxBox.height <= room) {
      y = boxTop - top - (room - boxBox.height) / 2;
    } else {
      y = boxTop - top;
      const part = target.getBoundingClientRect();
      if (part.bottom + window.scrollY > y + window.innerHeight) y = part.top + window.scrollY - top - 16;
    }
    window.scrollTo({ top: Math.max(0, y), behavior: smooth && !reduceMotion.matches ? 'smooth' : 'instant' });
  };

  document.addEventListener('click', (event) => {
    const link = event.target.closest?.('a[href*="#"]');
    if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (link.origin !== location.origin || link.pathname !== location.pathname) return;
    const found = targetOf(link.hash);
    if (!found) return;
    event.preventDefault();
    history.pushState(null, '', link.hash);
    jump(found, true);
    // Keyboard users continue from the part they jumped to.
    if (!found.target.hasAttribute('tabindex')) found.target.setAttribute('tabindex', '-1');
    found.target.focus({ preventScroll: true });
  });

  // Arriving from another page with #tok (or #ee, #cas, #core) in the address.
  const arrived = targetOf(location.hash);
  if (arrived) {
    const settle = () => jump(arrived, false);
    if (document.readyState === 'complete') settle();
    else window.addEventListener('load', settle, { once: true });
  }
})();
