/* Homepage hero: photo slideshow + day/dusk PAEC photo. */
(() => {
  const SLIDE_SECONDS = 11;

  /* ---------- Day or night for the PAEC photo ----------
     Shows the daytime PAEC photo while the sun is up where the visitor is,
     and the dusk photo after sunset. Location comes from the visitor's time
     zone (no "allow location" popup): anyone on Pacific time gets the
     school's exact location; anyone else gets a longitude estimated from
     their time zone, which is accurate to within about half an hour. */

  const SCHOOL = { lat: 34.150, lon: -118.757 }; // Agoura High School

  function visitorLocation() {
    const year = new Date().getFullYear();
    const janOffset = new Date(year, 0, 1).getTimezoneOffset();
    const julOffset = new Date(year, 6, 1).getTimezoneOffset();
    const standardUtcHours = -Math.max(janOffset, julOffset) / 60; // e.g. -8 for Pacific
    if (standardUtcHours === -8) return SCHOOL;
    return { lat: SCHOOL.lat, lon: standardUtcHours * 15 };
  }

  // Sun's height above the horizon, in degrees, at a moment and place.
  function sunElevation(date, lat, lon) {
    const rad = Math.PI / 180;
    const d = date.getTime() / 86400000 - 10957.5; // days since 1 Jan 2000, 12:00 UTC
    const meanAnomaly = (357.529 + 0.98560028 * d) * rad;
    const meanLongitude = 280.459 + 0.98564736 * d;
    const eclipticLongitude = (meanLongitude + 1.915 * Math.sin(meanAnomaly) + 0.02 * Math.sin(2 * meanAnomaly)) * rad;
    const obliquity = (23.439 - 0.00000036 * d) * rad;
    const rightAscension = Math.atan2(Math.cos(obliquity) * Math.sin(eclipticLongitude), Math.cos(eclipticLongitude));
    const declination = Math.asin(Math.sin(obliquity) * Math.sin(eclipticLongitude));
    const siderealHours = (18.697374558 + 24.06570982441908 * d) % 24;
    const hourAngle = (siderealHours * 15 + lon) * rad - rightAscension;
    const elevation = Math.asin(
      Math.sin(lat * rad) * Math.sin(declination) +
      Math.cos(lat * rad) * Math.cos(declination) * Math.cos(hourAngle)
    );
    return elevation / rad;
  }

  function isDaytime(date = new Date()) {
    const { lat, lon } = visitorLocation();
    return sunElevation(date, lat, lon) > -0.833; // standard sunrise/sunset threshold
  }

  function updateDayNightPhotos() {
    const useDay = isDaytime();
    document.querySelectorAll('img[data-day-src][data-night-src]').forEach((img) => {
      const next = useDay ? img.dataset.daySrc : img.dataset.nightSrc;
      if (img.getAttribute('src') !== next) img.setAttribute('src', next);
    });
  }

  updateDayNightPhotos();
  setInterval(updateDayNightPhotos, 60 * 1000);

  /* ---------- Slideshow ---------- */

  const hero = document.querySelector('.hero');
  if (!hero) return;
  const slides = [...hero.querySelectorAll('.hero-slide')];
  const thumbs = [...hero.querySelectorAll('.hero-thumb')];
  const progress = hero.querySelector('.hero-progress');
  const bar = progress && progress.querySelector('span');
  // Photos only change by themselves when "reduce motion" is off in the
  // device settings. Checked each time, so changing the setting applies
  // right away.
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;

  if (progress) progress.style.setProperty('--slide-duration', `${SLIDE_SECONDS}s`);

  function restartTimer() {
    if (!progress) return;
    if (reduceMotion.matches) {
      progress.classList.remove('is-running');
      return;
    }
    progress.classList.remove('is-running');
    void progress.offsetWidth; // restart the CSS animation
    progress.classList.add('is-running');
  }

  function show(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle('is-active', i === current));
    thumbs.forEach((thumb, i) => {
      thumb.classList.toggle('is-active', i === current);
      if (i === current) thumb.setAttribute('aria-current', 'true');
      else thumb.removeAttribute('aria-current');
    });
    restartTimer();
  }

  thumbs.forEach((thumb, i) => thumb.addEventListener('click', () => show(i)));
  if (bar) bar.addEventListener('animationend', () => {
    if (!reduceMotion.matches) show(current + 1);
  });
  reduceMotion.addEventListener('change', restartTimer);

  show(0);
})();

/* Leaving the homepage: leave a note so the next page knows to start with the
   full-size top bar and shrink it (see site.js). Works for links that open in
   a new tab too, which don't pass along where they came from. */
(() => {
  function note(event) {
    const link = event.target.closest('a[href]');
    if (!link || link.origin !== location.origin || link.pathname === location.pathname) return;
    try { localStorage.setItem('ahs-left-home', String(Date.now())); } catch (error) { /* storage blocked */ }
  }
  document.addEventListener('click', note);
  document.addEventListener('auxclick', note);

  // Back from another page: the inline script in index.html started the bar
  // thin, so let it grow back to full size now.
  if (document.documentElement.classList.contains('header-returning')) {
    const header = document.querySelector('.site-header');
    setTimeout(() => {
      header.classList.remove('is-condensed');
      setTimeout(() => document.documentElement.classList.remove('header-returning'), 700);
    }, 180);
  }

  // The bar isn't pinned: scrolling down slides it away at half the
  // page's speed (other pages use a third; see site.js). With "reduce
  // motion" on, it scrolls away with the page like a normal top bar.
  // On phones and narrow windows it stays pinned at the top, and turns
  // navy once the page moves so its white text stays readable.
  const bar = document.querySelector('.site-header--overlay');
  if (bar) {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const narrow = window.matchMedia('(max-width: 760px)');
    let ticking = false;
    const follow = () => {
      ticking = false;
      const speed = reduceMotion.matches ? 1 : 1 / 2;
      const shift = narrow.matches ? 0 : Math.min(window.scrollY * speed, bar.offsetHeight + 30);
      bar.style.transform = shift ? `translateY(${-shift}px)` : '';
      bar.classList.toggle('is-scrolled', narrow.matches && window.scrollY > 8);
    };
    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(follow);
      }
    }, { passive: true });
    reduceMotion.addEventListener('change', follow);
    narrow.addEventListener('change', follow);
    follow();
  }
})();
