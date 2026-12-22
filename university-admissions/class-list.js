/* University Admissions: the totals under "IB Diploma students' next
   chapter" and the big list of colleges for the class picked in the globes.
   Both come from commitments.js (its `classes`, `fullNames`, `emblems`,
   `schoolColors` and `prestigeOrder`), so adding a class there updates this
   page too. When the Colleges tab of the Content sheet loads,
   commitments.js swaps its lists in and fires `classesupdate`. This file
   must load after commitments.js, which marks the class on show as
   #stage's data-year and fires a `classchange` event on #stage every time
   the class changes. */
(() => {
  if (typeof classes === 'undefined' || !Array.isArray(classes) || !classes.length) return;
  const longNames = typeof fullNames === 'undefined' ? {} : fullNames;
  const logos = typeof emblems === 'undefined' ? {} : emblems;
  const colors = typeof schoolColors === 'undefined' ? {} : schoolColors;
  const abbreviations = typeof fallbackAbbreviations === 'undefined' ? {} : fallbackAbbreviations;
  const order = typeof prestigeIndexes === 'undefined' ? {} : prestigeIndexes;

  // Short names for the big list, by website, where the name in the class
  // list is misspelled, unclear, or written differently from year to year.
  // Anything not listed here shows the name from the class list.
  const shortNames = {
    'umich.edu': 'University of Michigan',
    'msu.edu': 'Michigan State',
    'berkeley.edu': 'UC Berkeley',
    'ucsc.edu': 'UC Santa Cruz',
    'ucsd.edu': 'UC San Diego',
    'ucsb.edu': 'UC Santa Barbara',
    'uci.edu': 'UC Irvine',
    'colorado.edu': 'CU Boulder',
    'calpoly.edu': 'Cal Poly SLO',
    'iu.edu': 'Indiana University',
    'wisc.edu': 'University of Wisconsin',
    'viterbo.edu': 'Viterbo University',
    'sbcc.edu': 'Santa Barbara City College',
    'lclark.edu': 'Lewis & Clark College',
    'acu.edu': 'Abilene Christian University',
    'brynmawr.edu': 'Bryn Mawr College',
    'otis.edu': 'Otis College of Art and Design',
    'kcl.ac.uk': 'King’s College London',
  };

  // Where the full name would only repeat the short one, say where it is.
  const places = {
    'bangor.ac.uk': 'Bangor, Wales',
  };

  const format = (n) => n.toLocaleString('en-US');
  const sumStudents = (schools) => schools.reduce((sum, school) => sum + school[1], 0);
  const plural = (n, one, many) => `${format(n)} ${n === 1 ? one : many}`;

  // U.S. News Best Colleges, National Universities, ranked 35 or better (ties
  // included), by website. A class uses the edition from the fall it applied:
  // the Class of 2026 applied in fall 2025, when the 2026 edition came out.
  // Until a new class has its own list here, it uses the newest one.
  // Source: Aron Frishberg's archive of U.S. News rankings, built from Andrew
  // G. Reiter's historical data. Add a year here when a new class is added.
  // https://github.com/frishberg/Archive-of-US-News-College-Rankings/blob/main/data.csv
  const usNewsTop35 = {
    2026: ['princeton.edu','mit.edu','harvard.edu','yale.edu','stanford.edu','uchicago.edu','upenn.edu','jhu.edu','duke.edu','northwestern.edu','caltech.edu','cornell.edu','dartmouth.edu','brown.edu','columbia.edu','berkeley.edu','vanderbilt.edu','rice.edu','ucla.edu','wustl.edu','nd.edu','cmu.edu','umich.edu','emory.edu','georgetown.edu','virginia.edu','unc.edu','usc.edu','ucsd.edu','ufl.edu','utexas.edu','nyu.edu','uci.edu','ucdavis.edu','gatech.edu'],
    2025: ['princeton.edu','mit.edu','harvard.edu','stanford.edu','yale.edu','jhu.edu','caltech.edu','duke.edu','northwestern.edu','upenn.edu','uchicago.edu','cornell.edu','brown.edu','columbia.edu','dartmouth.edu','ucla.edu','berkeley.edu','vanderbilt.edu','rice.edu','nd.edu','wustl.edu','cmu.edu','umich.edu','emory.edu','georgetown.edu','virginia.edu','usc.edu','unc.edu','ucsd.edu','nyu.edu','ufl.edu','utexas.edu','uci.edu','ucdavis.edu','illinois.edu','gatech.edu'],
    2024: ['princeton.edu','mit.edu','harvard.edu','stanford.edu','yale.edu','upenn.edu','caltech.edu','duke.edu','jhu.edu','northwestern.edu','brown.edu','uchicago.edu','cornell.edu','columbia.edu','ucla.edu','berkeley.edu','rice.edu','dartmouth.edu','vanderbilt.edu','nd.edu','umich.edu','georgetown.edu','unc.edu','wustl.edu','emory.edu','cmu.edu','virginia.edu','usc.edu','ufl.edu','ucsd.edu','ucdavis.edu','utexas.edu','uci.edu','gatech.edu','nyu.edu','ucsb.edu','wisc.edu','illinois.edu'],
    2023: ['princeton.edu','mit.edu','harvard.edu','yale.edu','stanford.edu','uchicago.edu','upenn.edu','jhu.edu','caltech.edu','duke.edu','northwestern.edu','dartmouth.edu','brown.edu','vanderbilt.edu','wustl.edu','rice.edu','cornell.edu','columbia.edu','nd.edu','ucla.edu','berkeley.edu','emory.edu','georgetown.edu','cmu.edu','umich.edu','virginia.edu','usc.edu','nyu.edu','ufl.edu','unc.edu','wfu.edu','tufts.edu','ucsb.edu','ucsd.edu','uci.edu'],
    2022: ['princeton.edu','mit.edu','harvard.edu','columbia.edu','yale.edu','stanford.edu','uchicago.edu','upenn.edu','jhu.edu','caltech.edu','duke.edu','northwestern.edu','dartmouth.edu','brown.edu','vanderbilt.edu','wustl.edu','rice.edu','cornell.edu','nd.edu','ucla.edu','emory.edu','berkeley.edu','georgetown.edu','umich.edu','cmu.edu','virginia.edu','usc.edu','nyu.edu','ufl.edu','unc.edu','wfu.edu','tufts.edu','ucsb.edu','ucsd.edu','rochester.edu'],
    2021: ['princeton.edu','harvard.edu','columbia.edu','mit.edu','yale.edu','stanford.edu','uchicago.edu','upenn.edu','jhu.edu','caltech.edu','northwestern.edu','duke.edu','dartmouth.edu','brown.edu','vanderbilt.edu','wustl.edu','rice.edu','cornell.edu','nd.edu','ucla.edu','emory.edu','berkeley.edu','georgetown.edu','umich.edu','usc.edu','cmu.edu','virginia.edu','unc.edu','wfu.edu','nyu.edu','ufl.edu','tufts.edu','ucsb.edu','rochester.edu','ucsd.edu','uci.edu','bc.edu','gatech.edu'],
    2020: ['princeton.edu','harvard.edu','mit.edu','yale.edu','columbia.edu','stanford.edu','uchicago.edu','upenn.edu','northwestern.edu','jhu.edu','duke.edu','caltech.edu','dartmouth.edu','brown.edu','nd.edu','vanderbilt.edu','rice.edu','cornell.edu','wustl.edu','ucla.edu','emory.edu','berkeley.edu','usc.edu','georgetown.edu','cmu.edu','umich.edu','wfu.edu','virginia.edu','nyu.edu','unc.edu','tufts.edu','rochester.edu','gatech.edu','ufl.edu','ucsb.edu'],
    2019: ['princeton.edu','harvard.edu','mit.edu','yale.edu','uchicago.edu','columbia.edu','stanford.edu','upenn.edu','duke.edu','jhu.edu','northwestern.edu','caltech.edu','dartmouth.edu','brown.edu','vanderbilt.edu','rice.edu','cornell.edu','nd.edu','wustl.edu','ucla.edu','berkeley.edu','emory.edu','georgetown.edu','usc.edu','cmu.edu','virginia.edu','umich.edu','wfu.edu','tufts.edu','nyu.edu','unc.edu','ucsb.edu','uci.edu','rochester.edu','ufl.edu','gatech.edu','brandeis.edu'],
    2018: ['princeton.edu','harvard.edu','yale.edu','uchicago.edu','mit.edu','stanford.edu','columbia.edu','upenn.edu','duke.edu','caltech.edu','jhu.edu','northwestern.edu','dartmouth.edu','brown.edu','vanderbilt.edu','rice.edu','cornell.edu','wustl.edu','nd.edu','georgetown.edu','ucla.edu','berkeley.edu','emory.edu','usc.edu','cmu.edu','virginia.edu','wfu.edu','umich.edu','tufts.edu','nyu.edu','unc.edu','bc.edu','wm.edu','rochester.edu','gatech.edu','brandeis.edu'],
    2017: ['princeton.edu','harvard.edu','yale.edu','uchicago.edu','stanford.edu','columbia.edu','mit.edu','upenn.edu','duke.edu','jhu.edu','dartmouth.edu','caltech.edu','northwestern.edu','brown.edu','vanderbilt.edu','rice.edu','cornell.edu','nd.edu','wustl.edu','berkeley.edu','emory.edu','georgetown.edu','usc.edu','ucla.edu','cmu.edu','virginia.edu','umich.edu','wfu.edu','tufts.edu','unc.edu','bc.edu','rochester.edu','wm.edu','gatech.edu','brandeis.edu'],
    2016: ['princeton.edu','harvard.edu','yale.edu','stanford.edu','uchicago.edu','columbia.edu','mit.edu','duke.edu','upenn.edu','jhu.edu','caltech.edu','northwestern.edu','dartmouth.edu','brown.edu','vanderbilt.edu','wustl.edu','cornell.edu','rice.edu','nd.edu','berkeley.edu','emory.edu','georgetown.edu','ucla.edu','cmu.edu','usc.edu','virginia.edu','wfu.edu','tufts.edu','umich.edu','unc.edu','bc.edu','nyu.edu','rochester.edu','wm.edu','brandeis.edu'],
    2015: ['princeton.edu','harvard.edu','yale.edu','stanford.edu','uchicago.edu','columbia.edu','mit.edu','upenn.edu','duke.edu','caltech.edu','dartmouth.edu','jhu.edu','northwestern.edu','wustl.edu','cornell.edu','brown.edu','vanderbilt.edu','nd.edu','rice.edu','berkeley.edu','emory.edu','georgetown.edu','ucla.edu','virginia.edu','cmu.edu','usc.edu','wfu.edu','tufts.edu','umich.edu','unc.edu','bc.edu','nyu.edu','rochester.edu','wm.edu','brandeis.edu'],
  };
  const newestTop35 = Math.max(...Object.keys(usNewsTop35).map(Number));
  const top35For = (year) => usNewsTop35[Math.min(year, newestTop35)] || [];
  const topStudents = (c) => c.schools
    .filter((school) => top35For(c.year).includes(school[2]))
    .reduce((sum, school) => sum + school[1], 0);

  // ---------- Totals across every class ----------
  const totals = document.querySelector('.ua-totals');
  const countTotals = () => {
    if (!totals) return;
    const years = classes.map((c) => c.year);
    const colleges = new Set(classes.flatMap((c) => c.schools.map((school) => school[2])));
    const values = {
      students: format(classes.reduce((sum, c) => sum + sumStudents(c.schools), 0)),
      colleges: format(colleges.size),
      top35: format(classes.reduce((sum, c) => sum + topStudents(c), 0)),
      'first-year': String(Math.min(...years)),
      'last-year': String(Math.max(...years)),
    };
    totals.querySelectorAll('[data-total]').forEach((el) => {
      const value = values[el.dataset.total] ?? '';
      if (el.hasAttribute('data-scoreboard') && window.setScoreboardValue) window.setScoreboardValue(el, value);
      else el.textContent = value;
    });
    totals.hidden = false;
  };
  countTotals();

  // ---------- Each college's colors ----------
  // The text on a college's color is white or ink, whichever reads better.
  // Its second color marks "2 students" when it's readable there too.
  // Colleges without colors in commitments.js keep the CSS default: the
  // site's blue with gold.
  const WHITE = '#ffffff';
  const INK = '#0d0d12';
  const luminance = (hex) => {
    const [r, g, b] = hex.slice(1).match(/../g).map((pair) => {
      const c = parseInt(pair, 16) / 255;
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const contrast = (a, b) => {
    const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (light + 0.05) / (dark + 0.05);
  };
  const paint = (item, domain) => {
    const [background, accent] = colors[domain] || [];
    if (!/^#[0-9a-f]{6}$/i.test(background || '')) return;
    const text = contrast(background, WHITE) >= contrast(background, INK) ? WHITE : INK;
    const mark = /^#[0-9a-f]{6}$/i.test(accent || '') && contrast(background, accent) >= 4.5 ? accent : text;
    item.style.setProperty('--row-bg', background);
    item.style.setProperty('--row-text', text);
    item.style.setProperty('--row-mark', mark);
  };

  // ---------- One row per college ----------
  const makeRow = ([sourceName, count, domain]) => {
    const title = shortNames[domain] || sourceName;
    const longName = longNames[domain];
    const detail = longName && longName !== title ? longName : places[domain] || '';

    const item = document.createElement('li');
    item.dataset.college = domain;
    paint(item, domain);
    const row = document.createElement('div');

    // The same logo as the college's moon on the globes. Its initials show
    // underneath in case the picture doesn't load.
    const logo = document.createElement('span');
    logo.className = 'ua-logo';
    logo.setAttribute('aria-hidden', 'true');
    logo.textContent = abbreviations[domain] || (longName || sourceName).split(/\s+/).slice(0, 2).map((word) => word[0]).join('').toUpperCase();
    if (logos[domain]) {
      const img = document.createElement('img');
      img.src = `university-emblems/${logos[domain]}`;
      img.alt = '';
      img.width = 64;
      img.height = 64;
      img.decoding = 'async';
      img.addEventListener('error', () => img.remove());
      logo.append(img);
    }

    const big = document.createElement('b');
    big.textContent = title;
    row.append(logo, big);
    if (count > 1 || detail) {
      const info = document.createElement('span');
      info.className = 'ua-detail';
      if (count > 1) {
        const many = document.createElement('em');
        many.textContent = `${format(count)} students`;
        info.append(many);
      }
      info.append(detail);
      row.append(info);
    }
    item.append(row);
    return item;
  };

  // ---------- The class picked in the globes, as a big list ----------
  const section = document.querySelector('.ua-year');
  if (!section) return;
  const stage = document.querySelector('#stage');
  const heading = section.querySelector('h2');
  const summary = section.querySelector('.ua-year-summary');
  const live = section.querySelector('.ua-year-live');
  const list = section.querySelector('ul');
  let byYear;
  let newest;
  const index = () => {
    byYear = new Map(classes.map((c) => [String(c.year), c]));
    newest = classes.reduce((a, b) => (b.year > a.year ? b : a));
  };
  index();
  let shown = null;

  const show = (year, announce) => {
    const data = byYear.get(String(year)) || newest;
    if (data === shown) return;
    shown = data;
    const students = sumStudents(data.schools);
    const colleges = new Set(data.schools.map((school) => school[2])).size;
    const words = `${plural(students, 'IB Diploma student', 'IB Diploma students')}, ${plural(colleges, 'college', 'colleges')}.`;
    heading.textContent = `Class of ${data.year}`;
    summary.textContent = words;
    // Screen readers hear the new class when it changes, not on page load.
    if (announce && live) live.textContent = `Class of ${data.year}: ${words}`;

    // Same order as commitments.js's prestigeOrder for that class; colleges
    // it doesn't list keep their order from the class list, at the end.
    const positions = order[data.year];
    const schools = data.schools
      .map((school, index) => ({ school, index, position: positions?.get(school[2]) ?? Infinity }))
      .sort((a, b) => a.position - b.position || a.index - b.index)
      .map(({ school }) => school);
    list.replaceChildren(...schools.map(makeRow));
    section.hidden = false;
  };

  show(stage?.dataset.year, false);
  stage?.addEventListener('classchange', (event) => show(event.detail?.year, true));
  // commitments.js swapped in the lists from the Content sheet's Colleges
  // tab: count again and redraw quietly (it's not the reader's doing).
  stage?.addEventListener('classesupdate', () => {
    countTotals();
    index();
    shown = null;
    show(stage.dataset.year, false);
  });

  // ---------- Clicking a college in the globes ----------
  // Scroll down to its row, in the middle of the screen, and grow its logo
  // there for a moment (like its moon on the globes) to show which one it is.
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let pickedTimer = 0;
  let watcher = null;
  stage?.addEventListener('collegepick', (event) => {
    const row = [...list.children].find((item) => item.dataset.college === event.detail?.college);
    if (!row) return;
    watcher?.disconnect();
    clearTimeout(pickedTimer);
    list.querySelector('.is-picked')?.classList.remove('is-picked');
    row.scrollIntoView({ block: 'center', behavior: reduceMotion.matches ? 'instant' : 'smooth' });
    // Wait until the row is on screen.
    watcher = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      watcher.disconnect();
      row.classList.add('is-picked');
      pickedTimer = setTimeout(() => row.classList.remove('is-picked'), 1600);
    }, { rootMargin: '-20% 0px' });
    watcher.observe(row);
  });

  // ---------- Swipe through the classes ----------
  // A row of class blocks under the globes, oldest on the left like the
  // globes. Swipe it on a phone, drag it or scroll it with a mouse, and
  // click one to show that class in the globes; the class on show is gold.
  // With the keyboard it's one stop: the arrow keys (and Home and End) move
  // between classes. It follows the globes too, whichever way the class
  // changes, and is rebuilt when the Content sheet's lists load.
  const deck = document.querySelector('.ua-deck');
  if (!deck || typeof switchClass !== 'function' || typeof years === 'undefined') return;
  let cards = [];

  const build = () => {
    cards = years.map((data) => {
      const students = sumStudents(data.schools);
      const colleges = new Set(data.schools.map((school) => school[2])).size;
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'ua-class';
      card.dataset.year = data.year;
      card.setAttribute('aria-label', `Class of ${data.year}: ${plural(students, 'IB Diploma student', 'IB Diploma students')}, ${plural(colleges, 'college', 'colleges')}`);
      const small = document.createElement('small');
      small.textContent = 'Class of';
      const year = document.createElement('b');
      year.textContent = data.year;
      const counts = document.createElement('span');
      counts.append(plural(students, 'IB Diploma student', 'IB Diploma students'), document.createElement('br'), plural(colleges, 'college', 'colleges'));
      card.append(small, year, counts);
      return card;
    });
    deck.replaceChildren(...cards);
    deck.hidden = false;
  };

  // Scroll the row (not the page) so a class block is in the middle.
  const reveal = (card, smooth) => {
    const left = card.offsetLeft - (deck.clientWidth - card.offsetWidth) / 2;
    deck.scrollTo({ left: Math.max(0, left), behavior: smooth && !reduceMotion.matches ? 'smooth' : 'instant' });
  };

  const mark = (year, smooth) => {
    const pressed = cards.find((card) => card.dataset.year === String(year)) || cards[cards.length - 1];
    cards.forEach((card) => {
      card.setAttribute('aria-pressed', String(card === pressed));
      card.tabIndex = card === pressed ? 0 : -1;
    });
    if (pressed) reveal(pressed, smooth);
  };

  const pick = (card, fromKeyboard) => {
    const index = years.findIndex((data) => String(data.year) === card.dataset.year);
    if (index < 0) return;
    switchClass(index);
    // switchClass moves focus to the globes; keyboard users stay in the row.
    if (fromKeyboard) card.focus({ preventScroll: true });
  };

  build();
  mark(stage?.dataset.year, false);
  stage?.addEventListener('classchange', (event) => mark(event.detail?.year, true));
  stage?.addEventListener('classesupdate', () => {
    build();
    mark(stage.dataset.year, false);
  });

  deck.addEventListener('keydown', (event) => {
    const card = event.target.closest('.ua-class');
    if (!card) return;
    const at = cards.indexOf(card);
    const to = { ArrowLeft: at - 1, ArrowRight: at + 1, Home: 0, End: cards.length - 1 }[event.key];
    if (to === undefined) return;
    event.preventDefault();
    const next = cards[Math.min(cards.length - 1, Math.max(0, to))];
    if (next !== card) pick(next, true);
  });

  // Dragging with a mouse scrolls the row. A drag isn't a click, so the
  // class under the mouse when it's let go isn't picked.
  let drag = null;
  deck.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    drag = { x: event.clientX, left: deck.scrollLeft, moved: false, id: event.pointerId };
  });
  deck.addEventListener('pointermove', (event) => {
    if (!drag || event.pointerId !== drag.id) return;
    const dx = event.clientX - drag.x;
    if (!drag.moved && Math.abs(dx) > 6) {
      drag.moved = true;
      deck.classList.add('is-dragging');
      deck.setPointerCapture(event.pointerId);
    }
    if (drag.moved) deck.scrollLeft = drag.left - dx;
  });
  const letGo = (event) => {
    if (!drag || event.pointerId !== drag.id) return;
    const { moved } = drag;
    drag = null;
    if (!moved) return;
    deck.classList.remove('is-dragging');
    // Settle on the nearest block, the way a swipe snaps.
    const middle = deck.scrollLeft + deck.clientWidth / 2;
    const nearest = cards.reduce((best, card) =>
      (Math.abs(card.offsetLeft + card.offsetWidth / 2 - middle) < Math.abs(best.offsetLeft + best.offsetWidth / 2 - middle) ? card : best));
    reveal(nearest, true);
    deck.dataset.dragged = 'true';
    setTimeout(() => delete deck.dataset.dragged, 0);
  };
  deck.addEventListener('pointerup', letGo);
  deck.addEventListener('pointercancel', letGo);

  deck.addEventListener('click', (event) => {
    const card = event.target.closest('.ua-class');
    if (!card || deck.dataset.dragged) return;
    // event.detail is 0 for Enter or Space.
    pick(card, event.detail === 0);
  });
})();
