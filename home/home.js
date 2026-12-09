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

  // Touch screens: fix the photo's height when the page opens. In-app
  // browsers (like the Google app) resize the whole page as their toolbars
  // slide away, which made the full-screen photo grow while you scrolled.
  // It only changes again when the width does (turning the phone).
  if (window.matchMedia('(pointer: coarse)').matches) {
    let lockedWidth = 0;
    const lockHeight = () => {
      if (window.innerWidth === lockedWidth) return;
      lockedWidth = window.innerWidth;
      hero.style.setProperty('--hero-h', `${window.innerHeight}px`);
    };
    lockHeight();
    window.addEventListener('resize', lockHeight);
  }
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

/* Layers at different speeds over the stadium photo: as the section scrolls
   past, the photo drifts slower than the page while the gold (239) and
   blue (104) blocks move faster, gold the most, so the numbers float above
   the photo (home.css). Everything is in its normal spot when the section
   is in the middle of the screen. Off on phones (the blocks sit under the
   photo there) and with reduced motion. */
(() => {
  const campus = document.querySelector('.campus');
  if (!campus || !campus.querySelector('.campus-frame')) return;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const desktopPointer = window.matchMedia('(min-width: 761px) and (hover: hover) and (pointer: fine)');
  let ticking = false;
  let near = false;

  const place = () => {
    ticking = false;
    const on = near && !reduceMotion.matches && desktopPointer.matches;
    campus.classList.toggle('is-layered', on);
    if (!on) return;
    const box = campus.getBoundingClientRect();
    const view = window.innerHeight;
    // -0.5 as the section comes up from the bottom, 0 in the middle, 0.5 as
    // it leaves at the top.
    const progress = Math.min(0.5, Math.max(-0.5, (view / 2 - (box.top + box.height / 2)) / (view + box.height)));
    campus.style.setProperty('--photo-y', `${(progress * 70).toFixed(1)}px`);
    campus.style.setProperty('--gold-y', `${(progress * -190).toFixed(1)}px`);
    campus.style.setProperty('--blue-y', `${(progress * -110).toFixed(1)}px`);
  };
  const queue = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(place);
    }
  };
  // Only do the work while the section is on screen.
  new IntersectionObserver(([entry]) => {
    near = entry.isIntersecting;
    queue();
  }, { rootMargin: '100px 0px' }).observe(campus);
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  reduceMotion.addEventListener('change', queue);
  desktopPointer.addEventListener('change', queue);
})();

/* The numbers over the stadium photo and the newest class's colleges come
   from the Colleges and College list tabs of the "AHS IB Website – Content"
   sheet (content-sheet.js), the same lists as the University Admissions
   globes.
   What's written into index.html stays if the sheet can't load. */
(() => {
  const sheet = window.contentSheet;
  const students = document.querySelector('.fact--one strong');
  const studentsText = document.querySelector('.fact--one p');
  const colleges = document.querySelector('.fact--two strong');
  const heading = document.querySelector('.class-list h2');
  const list = document.querySelector('.class-list p');
  if (!sheet || !students || !studentsText || !colleges || !heading || !list) return;

  const format = (n) => n.toLocaleString('en-US');
  const sum = (schools) => schools.reduce((total, school) => total + school[1], 0);
  const keepTogether = (text) => text.replace(/ /g, ' ');

  sheet.collegeClasses().then((classes) => { // newest first
    if (!classes.length) return;
    const newest = classes[0];
    const years = classes.map((c) => c.year);

    const setTotal = window.setScoreboardValue ?? ((el, value) => { el.textContent = value; });
    setTotal(students, format(classes.reduce((total, c) => total + sum(c.schools), 0)));
    studentsText.textContent = `IB Diploma students from Agoura High in the Classes of ${Math.min(...years)} through ${Math.max(...years)}.`;
    setTotal(colleges, format(new Set(classes.flatMap((c) => c.schools.map((school) => school[2]))).size));

    const count = sum(newest.schools);
    const note = document.createElement('span');
    note.textContent = `${format(count)} IB Diploma ${count === 1 ? 'student' : 'students'}, headed to`;
    heading.replaceChildren(`Class of ${newest.year}`, note);

    // "College / College² / College", each name kept on one line.
    const items = [];
    newest.schools.forEach(([name, many], i) => {
      items.push(keepTogether(name));
      if (many > 1) {
        const sup = document.createElement('sup');
        sup.setAttribute('aria-label', `${many} students`);
        sup.textContent = many;
        items.push(sup);
      }
      if (i < newest.schools.length - 1) {
        const slash = document.createElement('i');
        slash.setAttribute('aria-hidden', 'true');
        slash.textContent = '/';
        items.push(' ', slash, ' ');
      }
    });
    list.replaceChildren(...items);
  }).catch(() => { /* keep the numbers written into the page */ });
})();

// The "11th and 12th graders" note opens under the sentence (home.css). Its
// height goes in --note-h so the space under the buttons can shrink by the
// same amount, which keeps the headline still while the buttons move down.
(() => {
  const content = document.querySelector('.hero-content');
  const inner = content?.querySelector('.grade-note-line > div');
  if (!inner) return;
  // The line opens with a 12px pull-up (margin-top: -12px), so subtract it.
  const measure = () => content.style.setProperty('--note-h', `${Math.max(0, inner.scrollHeight - 12)}px`);
  measure();
  window.addEventListener('resize', measure);
  document.fonts?.ready.then(measure);

  // Opening the note can lift the sentence a few pixels on short screens, so
  // once a mouse opens it, keep it open until the pointer leaves both the
  // sentence and the note.
  const link = content.querySelector('.grade-note a');
  const zone = [link.closest('p'), inner.parentElement];
  link.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'mouse') content.classList.add('note-open');
  });
  zone.forEach((part) => part.addEventListener('pointerleave', (event) => {
    if (!zone.some((other) => other.contains(event.relatedTarget))) content.classList.remove('note-open');
  }));
})();
