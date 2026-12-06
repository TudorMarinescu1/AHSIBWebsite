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
  const autoplay = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let current = 0;

  if (progress) progress.style.setProperty('--slide-duration', `${SLIDE_SECONDS}s`);

  function restartTimer() {
    if (!autoplay || !progress) return;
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
  if (bar) bar.addEventListener('animationend', () => show(current + 1));

  show(0);
})();
