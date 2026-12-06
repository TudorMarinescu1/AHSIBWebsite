/* Shared by every page except the homepage: the top bar is full height at the
   top of the page and gets thinner once you scroll down. */
(() => {
  const header = document.querySelector('.site-header:not(.site-header--overlay)');
  if (!header) return;

  const root = document.documentElement;
  const SHRINK_AFTER = 24; // pixels scrolled before the bar gets thinner

  // Measure the bar at full height and when thin, without animating, so the
  // page can reserve exactly the full-height space (nothing jumps on scroll)
  // and sticky things can sit just below the thin bar.
  function measure() {
    const wasCondensed = header.classList.contains('is-condensed');
    header.classList.add('no-transition');

    header.classList.remove('is-condensed');
    root.style.setProperty('--header-space', `${header.offsetHeight}px`);

    header.classList.add('is-condensed');
    root.style.setProperty('--header-condensed-space', `${header.offsetHeight}px`);

    header.classList.toggle('is-condensed', wasCondensed);
    void header.offsetHeight; // apply the restored size before animations return
    header.classList.remove('no-transition');
  }

  function update() {
    header.classList.toggle('is-condensed', window.scrollY > SHRINK_AFTER);
  }

  measure();
  update();
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', measure);
  if (document.fonts) document.fonts.ready.then(measure);
})();
