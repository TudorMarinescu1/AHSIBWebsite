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

  // ---------- Totals across every class ----------
  const totals = document.querySelector('.ua-totals');
  const countTotals = () => {
    if (!totals) return;
    const years = classes.map((c) => c.year);
    const colleges = new Set(classes.flatMap((c) => c.schools.map((school) => school[2])));
    const values = {
      students: format(classes.reduce((sum, c) => sum + sumStudents(c.schools), 0)),
      colleges: format(colleges.size),
      classes: format(classes.length),
      'first-year': String(Math.min(...years)),
      'last-year': String(Math.max(...years)),
    };
    totals.querySelectorAll('[data-total]').forEach((el) => {
      el.textContent = values[el.dataset.total] ?? '';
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
})();
