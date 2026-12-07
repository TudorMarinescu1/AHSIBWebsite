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

  // Set by the homepage when you click a link on it (see home.js). Links
  // there open new tabs without a referrer, so this note is how we know.
  function cameFromHome() {
    let stamp = 0;
    try {
      stamp = Number(localStorage.getItem('ahs-left-home')) || 0;
      localStorage.removeItem('ahs-left-home');
    } catch (error) { /* storage blocked: fall back to the referrer */ }
    if (Date.now() - stamp < 10000) return true;
    return /\/home\/(index\.html)?$|\/AHSIBWebsite\/?$/.test(document.referrer.split(/[?#]/)[0]);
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
  // with the thin bar and grows it back (see home/index.html).
  function noteGoingHome(event) {
    const link = event.target.closest('a[href]');
    if (!link || link.origin !== location.origin || !/\/home\/(index\.html)?$/.test(link.pathname)) return;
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
