/* Search, on every page: the magnifier in the top bar, or Cmd+K (Ctrl+K).
   It opens with every page, class and link on one screen; typing clears the
   rest away, and one line under the results answers for the one you're on.

   There's no list to keep up to date. The first time it opens, it reads the
   site's own pages, the class list (app.js) and the college lists
   (commitments.js), then the Content sheet (content-sheet.js), so a new
   question, board member or college can be found without changing anything
   here. Only these are written below: the pages (PAGES), other words people
   use for things (SYNONYMS, SAY), and places that aren't a page or a heading,
   like the suggestion box and Instagram (places). */
(() => {
  const SITE = new URL('.', document.currentScript.src).href; // the site's main folder
  const opener = document.querySelector('.site-search-open');
  if (!opener) return;

  const here = location.pathname.split('/').slice(-2)[0]; // this page's folder
  const $ = (selector, el = document) => el.querySelector(selector);
  const $$ = (selector, el = document) => [...el.querySelectorAll(selector)];
  const clean = (text) => String(text ?? '').replace(/\s+/g, ' ').trim();
  const escape = (text) => String(text).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const make = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const slug = (text) => clean(text).toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const count = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- What can be found ---------- */

  // Each page's folder: its name in the menu, and other words for it.
  const PAGES = {
    home: ['About IB at AHS', 'home main front'],
    families: ['For Families', 'parents parent mom dad guardian'],
    students: ['For Students', '9th 10th freshman sophomore prepare'],
    faq: ['FAQ', 'questions help'],
    diploma: ['IB Diploma', 'requirements full diploma'],
    'merit-scholar': ['AHS IB Merit Scholar', 'pathway'],
    certificate: ['IB Course Candidate', 'certificate individual classes'],
    courses: ['Course Catalog', 'classes list'],
    planner: ['Schedule Builder', 'planner plan my classes four year pick choose'],
    exams: ['Exams', 'tests testing scores'],
    alumni: ['Alumni', 'graduates former stories videos interviews'],
    'university-admissions': ['University Admissions', 'colleges college commitments'],
    'student-board': ['IB Student Board', 'officers president contact'],
  };
  const link = (folder, hash = '') => `${SITE}${folder}/index.html${hash}`;

  // Words that count as a match for another word.
  const SYNONYMS = {
    cost: ['fee', 'fees', '$135'], costs: ['fee', 'fees', '$135'], price: ['fee', '$135'], pay: ['fee', '$135'], money: ['fee', '$135'], expensive: ['fee', '$135'],
    test: ['exam'], tests: ['exam'], parent: ['families'], parents: ['families'], class: ['course'], classes: ['course'], stats: ['stat'], gym: ['kinesiology'], sports: ['sport'],
    signup: ['register'], join: ['register', 'requirement'], deadline: ['october'], deadlines: ['october'], due: ['october'], email: ['coordinator'], contact: ['coordinator'], teacher: ['coordinator'],
    fail: ['happens'], failing: ['happens'], hours: ['cas'], volunteer: ['volunteering', 'cas'], service: ['cas'], essay: ['extended'], history: ['americas'], weighted: ['gpa'], movie: ['film'],
    precalc: ['precalculus'], calc: ['precalculus', 'analysis'], bio: ['science'],
  };
  // Whole phrases people type, in the site's words.
  const SAY = [
    [/\bhow much (is|are|does|do|will)\b.*/, 'cost'],
    [/\bdue dates?\b/, 'deadline'],
    [/\b(scores?|results?) (come|out|released?)\b.*/, 'scores july'],
    [/\bsign(ing)? up\b/, 'register'],
    [/\bwhere is (ahs|agoura|the school)\b.*/, 'directions'],
    [/\bon track\b/, 'diploma checks'],
    [/\bwho made\b.*/, 'website designer'],
  ];
  // Words that don't help find anything.
  const SKIP = new Set('am im found out come talk please show site page a an the is are do does i my me you your to of for in on and or what whats how when where which who can it ib at be if with much many there get vs versus have take want need should would will about'.split(' '));

  // The h2 and h3 headings on a page, each with the text under it and an
  // address ("s-" and its words when it has no id of its own).
  function headings(doc) {
    const root = doc.querySelector('main');
    if (!root) return [];
    const list = [];
    const used = new Set();
    let current = null;
    const walker = doc.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (node.nodeType === Node.TEXT_NODE) {
        if (current && !current.el.contains(node)) current.text += ` ${node.data}`;
      } else if (/^H[23]$/.test(node.tagName) && clean(node.textContent)) {
        const copy = node.cloneNode(true);
        const small = copy.querySelector('small');
        small?.remove();
        copy.querySelectorAll('br').forEach((br) => br.replaceWith(' '));
        const title = clean(copy.textContent);
        let id = node.id || `s-${slug(title)}`;
        while (used.has(id)) id += '-2';
        used.add(id);
        current = { el: node, id, title, text: small ? `${clean(small.textContent)}. ` : '' };
        list.push(current);
      }
    }
    list.forEach((heading) => { heading.text = clean(heading.text); });
    return list;
  }

  const readQuestions = (doc) => $$('.faq-item', doc).map((el) => ({ el, question: clean($('.faq-q', el).textContent), answer: clean($('.faq-a', el).textContent) }));

  const single = (role) => role.replace(/(President|Coordinator)s$/, '$1');
  const readPeople = (doc) => $$('.presidents-list li, .roster-list .names li', doc).map((el) => ({
    el,
    role: single(clean($('h3', el.closest('.presidents-list') || el.closest('.roster-list > li')).textContent)),
    name: clean((el.querySelector('strong') || el).textContent),
    email: clean(el.querySelector('a')?.textContent),
  }));

  const getText = (file) => fetch(SITE + file, { cache: 'no-cache' }).then((r) => (r.ok ? r.text() : Promise.reject(new Error(r.status))));
  const getPage = (folder) => getText(`${folder}/index.html`).then((html) => new DOMParser().parseFromString(html, 'text/html')).catch(() => null);

  // A list written in one of the site's scripts, without running the rest.
  const readList = (code, upTo, name) => new Function(`${code.slice(0, code.indexOf(upTo))}\nreturn ${name};`)();
  const getClasses = () => (typeof courses !== 'undefined' ? Promise.resolve(courses)
    : getText('app.js').then((code) => readList(code, '\n// search.js reads the list above', 'courses')).catch(() => []));
  const getColleges = () => getText('university-admissions/commitments.js').then((code) => readList(code.replace(/\r/g, ''), '\nconst ', 'classes')).catch(() => []);

  // What's written into the pages themselves.
  async function readSite() {
    const [classList, colleges, ...docs] = await Promise.all([getClasses(), getColleges(), ...Object.keys(PAGES).map(getPage)]);
    const pages = Object.fromEntries(Object.keys(PAGES).map((folder, i) => [folder, docs[i]]));
    return {
      pages, classList, colleges,
      questions: pages.faq ? readQuestions(pages.faq) : [],
      people: pages['student-board'] ? readPeople(pages['student-board']) : [],
    };
  }

  // What's in the Content sheet now. A tab that can't be read is left out,
  // so search keeps what's written into the page.
  async function readSheet(known) {
    if (!window.contentSheet) {
      await new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = `${SITE}content-sheet.js`;
        script.onload = resolve;
        script.onerror = reject;
        document.head.append(script);
      });
    }
    const sheet = window.contentSheet;
    const fresh = {};
    await Promise.allSettled([
      sheet.records({ gid: 0, name: 'FAQ', columns: ['question', 'answer'] }).then((rows) => {
        const answer = (text) => text.split(/\r?\n/).map((line) => sheet.plain(line).replace(/^[-*•]\s+/, '')).join(' ');
        fresh.questions = rows.map((row) => ({ question: sheet.plain(row.question), answer: clean(answer(row.answer)) })).filter((q) => q.question && q.answer);
      }),
      sheet.records({ gid: 2, name: 'Student Board', columns: ['role', 'name'] }).then((rows) => {
        let role = '';
        fresh.people = rows.map((row) => {
          role = sheet.plain(row.role) || role;
          return { role: single(role), name: sheet.plain(row.name), email: sheet.plain(row.email) };
        }).filter((person) => person.role && person.name);
      }),
      sheet.collegeClasses(new Map(known.flatMap((c) => c.schools.map(([name, , site]) => [name.toLowerCase(), site])))).then((list) => { fresh.colleges = list; }),
    ]);
    return fresh;
  }

  // Places that aren't a page or a heading: forms, other websites, filtered
  // lists and tools. Form and website addresses come from the site's own
  // footer, so they stay right. `quick` ones are listed before you type.
  function places({ pages, classList, colleges }) {
    const doc = Object.values(pages).find(Boolean) || document;
    const footer = (words) => $$('.site-footer a', doc).find((a) => a.textContent.includes(words))?.getAttribute('href');
    const address = $('.footer-address', doc);
    const names = (list) => `${list.map((c) => c.title).join(', ')}.`;
    const groups = [...new Set(classList.map((c) => c.group))].filter((group) => /^Group \d/.test(group)).sort();
    const groupWords = {
      1: 'english literature books',
      2: 'languages foreign world language french',
      3: 'history psychology social studies economics business geography',
      4: 'science biology chemistry physics',
      5: 'math maths calculus algebra statistics',
      6: 'art arts theater theatre dance drama visual band orchestra choir electives',
    };
    return [
      { quick: true, title: 'Suggestion box', kind: 'Google Form', keys: 'suggest suggestions idea ideas feedback request feature improve comment opinion form', text: 'Ideas for IB at AHS or this site.', url: footer('Suggestion box'), boost: 7 },
      { quick: true, title: 'Report a bug', kind: 'Google Form', keys: 'bugs broken problem issue error glitch typo wrong mistake fix website not working form', text: 'Something broken on this site?', url: footer('Report a bug'), boost: 7 },
      { quick: true, title: 'Instagram', kind: '@ibinstagoura', keys: 'insta ig ibinstagoura social media follow news events updates', text: 'IB news and events at AHS.', url: footer('Instagram'), boost: 7 },
      { quick: true, title: 'AHS Counseling', kind: 'Counseling site', keys: 'counselor counselors counsellor guidance advisor schedule change', text: 'Your counselor can help you plan your schedule.', url: 'https://sites.google.com/lvusd.org/ahscounseling/home', boost: 6 },
      { quick: true, title: 'Todd Shipley', kind: 'Email the IB coordinator', keys: 'ib diploma program coordinator email contact teacher help mr', text: 'tshipley@lvusd.org. Ask about exam registration, fees, which classes you can take, and sending your results to colleges.', url: 'mailto:tshipley@lvusd.org', boost: 9 },
      { title: 'Agoura High School website', kind: 'agourahighschool.net', keys: 'ahs school site', text: '', url: footer('website'), boost: 4 },
      { title: 'Directions to Agoura High School', kind: 'Google Maps', keys: 'address map location where parking driver avenue ahs', text: clean(address?.textContent), url: address?.getAttribute('href'), boost: 3 },
      ...(classList.length ? [
        { title: 'HL classes', kind: 'Course Catalog', keys: 'higher level courses list', text: names(classList.filter((c) => c.level === 'HL')), url: link('courses', '?level=hl'), boost: 5 },
        { title: 'SL classes', kind: 'Course Catalog', keys: 'standard level courses list', text: names(classList.filter((c) => c.level === 'SL')), url: link('courses', '?level=sl'), boost: 5 },
      ] : []),
      ...groups.map((group) => {
        const [number, name] = group.split(/:\s*/);
        const n = number.slice(-1);
        return { title: `${number}: ${name[0]}${name.slice(1).toLowerCase()}`, kind: 'Course Catalog', keys: `subject groups ${groupWords[n] || ''}`, text: names(classList.filter((c) => c.group === group)), url: link('courses', `#group-${n}`), boost: 4 };
      }),
      { title: 'Register for exams', kind: 'Exams', keys: 'registration sign up signup deadline october', text: clean(pages.exams?.querySelector('#register')?.closest('section')?.querySelector('p')?.textContent), url: link('exams', '#register'), boost: 4 },
      { title: 'Internal assessments', kind: 'Exams', keys: 'ia ias internal assessment coursework', text: 'Every IB subject includes one. Your teacher marks it, then the IB checks a sample.', url: link('exams', '#ia'), boost: 3 },
      { title: 'Print your schedule', kind: 'Schedule Builder', keys: 'printer pdf save download plan export share', text: 'Open your plan, then press the print button.', url: link('planner', '#printPlan'), boost: 3 },
      { title: 'Diploma checks', kind: 'Schedule Builder', keys: 'on track am i requirements check my plan missing', text: 'See what your plan still needs for the full diploma.', url: link('planner', '#diplomaChecks'), boost: 3 },
      ...colleges.map(({ year, schools }) => ({
        title: `Class of ${year}`, kind: 'University Admissions', keys: `${year} graduates seniors commitments`,
        text: `${count(schools.reduce((n, school) => n + school[1], 0), 'IB Diploma student')} at ${count(new Set(schools.map((school) => school[2])).size, 'college')}.`,
        url: link('university-admissions', `#class-${year}`), boost: 4,
      })),
    ].filter((item) => item.url);
  }

  // "IBMAISL", "MAI" and the like for a class's name.
  function acronym(title) {
    const words = title.split(/\s+/).filter((word) => word.toLowerCase() !== 'and');
    const level = words.find((word) => /^(HL|SL)$/.test(word)) || '';
    const letters = words.map((word) => (/^(HL|SL|IB)$/.test(word) ? '' : word[0])).join('');
    return [letters, letters + level, `IB${letters}`, `IB${letters}${level}`].join(' ');
  }

  const plainWords = (text) => ` ${text.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9$]+/g, ' ').trim()} `;

  // Every result: { kind, title, keys (other words for it), text, url, boost
  // (how much it's favored) }.
  function makeIndex(site) {
    const items = [];
    Object.entries(PAGES).forEach(([folder, [title, keys]]) => {
      const doc = site.pages[folder];
      items.push({ kind: 'Page', title, keys, text: clean(doc?.querySelector('.lead, .hero-content p')?.textContent), url: link(folder), boost: 6 });
      // The FAQ, the catalog and the roster get a result for each question,
      // class and person below; the Schedule Builder and Alumni are tools.
      if (!doc || ['faq', 'courses', 'planner', 'alumni'].includes(folder)) return;
      headings(doc).forEach((heading) => {
        if (heading.text.length <= 20 || heading.title === 'Todd Shipley' || /^Group \d/.test(heading.title) || heading.el.closest('.roster-list, .presidents-list')) return;
        items.push({ kind: title, title: heading.title, keys: '', text: heading.text, url: link(folder, `#${heading.id}`), boost: 0 });
      });
    });
    site.questions.forEach(({ question, answer }) => items.push({ kind: 'Question', title: question, keys: '', text: answer, url: link('faq', `#q-${slug(question)}`), boost: 3 }));
    site.people.forEach(({ role, name, email }) => items.push({
      kind: role, title: name, keys: `${role} ${role === 'President' ? 'presidents' : ''} student board member`, text: email || 'IB Student Board', url: link('student-board', `#person-${slug(name)}`), boost: 4,
    }));
    site.classList.forEach((c) => {
      const core = c.level === 'Core';
      items.push({
        kind: core ? 'The core' : 'Class', title: c.title, keys: `${acronym(c.title)} ${(c.aka || []).join(' ')} ${core ? '' : c.group.replace(/^Group \d:/, '')} ${{ tok: 'TOK', ee: 'EE', cas: 'creativity activity service' }[c.id] || ''}`,
        text: `${c.note ? `${c.note}. ` : ''}${[...c.details, ...(c.assessments || []).map((part) => `${part}.`)].join(' ')}`,
        url: core ? link('diploma', `#${c.id}`) : link('courses', `#class-${c.id}`), boost: 5,
      });
    });
    const totals = new Map();
    site.colleges.forEach(({ year, schools }) => schools.forEach(([name, students, website]) => {
      const total = totals.get(name) || { students: 0, years: new Set(), website };
      total.students += students;
      total.years.add(year);
      totals.set(name, total);
    }));
    totals.forEach(({ students, years: all, website }, name) => {
      const sorted = [...all].sort();
      items.push({
        kind: 'College', title: name, keys: '', url: link('university-admissions', `#college-${website}`), boost: 1,
        text: `${count(students, 'IB Diploma student')} committed here (${sorted.length > 1 ? `Classes of ${sorted[0]} to ${sorted.at(-1)}` : `Class of ${sorted[0]}`}).`,
      });
    });
    items.push(...places(site));
    items.forEach((item) => { item.inTitle = plainWords(item.title); item.inKeys = plainWords(item.keys); item.inText = plainWords(item.text); });
    const vocabulary = new Set(items.flatMap((item) => `${item.inTitle}${item.inKeys}${item.inText}`.split(' ')).filter((word) => word.length > 3));
    Object.keys(SYNONYMS).forEach((word) => vocabulary.add(word));
    return { items, vocabulary };
  }

  let index = null;
  let loading = null;
  function load() {
    loading ||= readSite().then((site) => {
      index = makeIndex(site);
      readSheet(site.colleges).then((fresh) => { index = makeIndex({ ...site, ...fresh }); refresh(); }).catch(() => { /* keep what's written into the pages */ });
    });
    return loading;
  }

  /* ---------- Finding and ranking ---------- */

  // How well one word matches: the title counts most, then its other words,
  // then its text; whole words count more than beginnings.
  function weigh(item, word) {
    const at = (text, whole, start) => (text.includes(` ${word} `) ? whole : text.includes(` ${word}`) ? start : 0);
    return Math.max(at(item.inTitle, 16, 11), at(item.inKeys, 14, 8), at(item.inText, 4, 3));
  }
  // A short synonym has to be the whole word, so "fee" isn't "feedback".
  const weighSynonyms = (item, word) => (SYNONYMS[word] || []).map((other) => (
    other.length > 3 || `${item.inTitle}${item.inKeys}${item.inText}`.includes(` ${other} `) ? weigh(item, other) * 0.85 : 0));
  const score = (item, word) => Math.max(weigh(item, word), ...weighSynonyms(item, word));
  const notTwice = (item, i, all) => !all.slice(0, i).some((other) => other.title === item.title && (other.boost || other.kind === item.kind));

  // Results that have every word, best first, without the weak matches.
  function rank(items, words) {
    const found = items.map((item) => {
      const scores = words.map((word) => score(item, word));
      return scores.every(Boolean) ? { item, match: scores.reduce((a, b) => a + b, 0) } : null;
    }).filter(Boolean);
    const best = Math.max(...found.map((r) => r.match));
    return found.filter((r) => r.match >= 0.45 * best)
      .sort((a, b) => b.match + b.item.boost - a.match - a.item.boost)
      .map((r) => r.item).filter(notTwice);
  }

  // How many letters apart two words are (swapped letters count as one).
  function distance(a, b) {
    let row = [...Array(b.length + 1).keys()];
    let before;
    for (let i = 1; i <= a.length; i++) {
      const next = [i];
      for (let j = 1; j <= b.length; j++) {
        next[j] = Math.min(next[j - 1] + 1, row[j] + 1, row[j - 1] + (a[i - 1] !== b[j - 1]));
        if (before && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) next[j] = Math.min(next[j], before[j - 2] + 1);
      }
      before = row;
      row = next;
    }
    return row[b.length];
  }
  // The site's word closest to a misspelled one: one letter off, or two in a
  // long word, so "harvard" doesn't become Barnard.
  function spell(word, vocabulary) {
    if (word.length < 4 || [...vocabulary].some((known) => known.startsWith(word))) return word;
    let best = word;
    let nearest = word.length > 8 ? 3 : 2;
    vocabulary.forEach((known) => {
      if (Math.abs(known.length - word.length) > 2) return;
      const d = distance(word, known);
      if (d < nearest) { nearest = d; best = known; }
    });
    return best;
  }

  // { results, words, note }. The note says when it isn't a plain match.
  function find(typed) {
    const { items, vocabulary } = index;
    const query = SAY.reduce((text, [from, to]) => text.replace(from, to), typed.toLowerCase());
    const all = plainWords(query).trim().split(' ').filter(Boolean);
    const useful = all.filter((word) => !SKIP.has(word));
    const words = useful.length ? useful : all;
    if (!words.length) return { results: [], words, note: '' };

    let results = rank(items, words);
    if (results.length) return { results, words, note: '' };
    if (words.length > 1) { // "ib mai sl" as one acronym
      results = rank(items, [all.join('')]);
      if (results.length) return { results, words: [all.join('')], note: '' };
    }
    const spelled = words.map((word) => spell(word, vocabulary));
    if (spelled.join() !== words.join()) {
      results = rank(items, spelled);
      if (results.length) return { results, words: spelled, note: `Showing “${spelled.join(' ')}”.` };
    }
    // Nothing has every word, so show what has the most of them.
    const some = items.map((item) => {
      const scores = spelled.map((word) => score(item, word)).filter(Boolean);
      return { item, hits: scores.length, match: item.boost + scores.reduce((a, b) => a + b, 0) };
    }).filter((r) => r.hits);
    const most = Math.max(0, ...some.map((r) => r.hits));
    results = some.filter((r) => r.hits === most).sort((a, b) => b.match - a.match).map((r) => r.item).filter(notTwice);
    return { results, words: spelled, note: results.length ? 'Closest matches.' : '' };
  }
  function search(typed) {
    const found = find(typed);
    // A title that is exactly what you typed goes first, then one holding
    // your whole question ("when are exams").
    const exact = plainWords(typed);
    const withoutIb = (text) => text.replace(/ ib /g, ' ');
    const whole = (item) => (item.inTitle === exact ? 2 : exact.trim().split(' ').length > 2 && withoutIb(item.inTitle).includes(withoutIb(exact)) ? 1 : 0);
    found.results = [...found.results].sort((a, b) => whole(b) - whole(a));
    return found;
  }

  // The part of a result's text that answers, in whole sentences.
  function answer(item, words, max = 170) {
    const text = clean(item.text);
    if (text.length <= max) return text;
    const all = words.flatMap((word) => [word, ...(SYNONYMS[word] || [])]);
    const parts = text.replace(/\s+([,.;:])/g, '$1').split(/(?<=[.!?]["”’)]?)\s+(?=[A-Z“"$0-9])/).filter((part) => part.length > 8);
    const hits = parts.map((part) => all.filter((word) => plainWords(part).includes(` ${word}`)).length);
    let i = item.kind === 'Question' ? 0 : Math.max(0, hits.indexOf(Math.max(...hits)));
    let out = parts[i] || '';
    while (parts[i + 1] && `${out} ${parts[i + 1]}`.length <= max) out += ` ${parts[++i]}`;
    return out.length > max ? `${out.slice(0, out.lastIndexOf(' ', max))}…` : out;
  }

  /* ---------- Landing on a result ----------
     Headings, questions, people and colleges don't have ids in the pages, so
     their addresses ("#q-…", "#person-…", "#college-…") are looked up here.
     Every other "#…" link works the way it always has. */
  const LOOKED_UP = {
    faq: /^q-/, 'student-board': /^(person|s)-/, 'university-admissions': /^(class-\d|college-|s-)/,
  }[here] || /^s-/;
  const hashId = () => { try { return decodeURIComponent(location.hash.slice(1)); } catch (error) { return ''; } };

  function landOnCollege(id) {
    const stage = $('#stage');
    if (!stage || typeof switchClass !== 'function' || typeof years === 'undefined') return;
    const website = id.startsWith('college-') ? id.slice(8) : '';
    // A college opens the newest class that went there.
    const i = website ? years.findLastIndex((c) => c.schools.some((school) => school[2] === website)) : years.findIndex((c) => `class-${c.year}` === id);
    if (i < 0) return;
    if (stage.dataset.year !== String(years[i].year)) switchClass(i);
    // Then scroll to its row, the same as a click on its logo.
    if (website) setTimeout(() => stage.dispatchEvent(new CustomEvent('collegepick', { detail: { college: website } })), 700);
    else $('.ua-deck')?.scrollIntoView({ block: 'center', behavior: 'instant' });
  }

  function land() {
    const id = hashId();
    if (!LOOKED_UP.test(id)) return;
    if (/^(class|college)-/.test(id)) { landOnCollege(id); return; }
    let el;
    if (id.startsWith('q-')) {
      el = readQuestions(document).find((q) => `q-${slug(q.question)}` === id)?.el;
      const topic = el?.closest('.faq-group.is-collapsed');
      if (topic) $('.faq-topic-toggle', topic)?.click();
      if (el) el.open = true;
    } else if (id.startsWith('person-')) el = readPeople(document).find((person) => `person-${slug(person.name)}` === id)?.el;
    else el = headings(document).find((heading) => heading.id === id)?.el;
    if (!el) return;
    $$('.site-search-landed').forEach((old) => old.classList.remove('site-search-landed'));
    void el.offsetWidth;
    el.classList.add('site-search-landed');
    el.scrollIntoView({ block: 'start', behavior: 'instant' });
  }

  addEventListener('hashchange', land);
  function arrive() {
    if (!LOOKED_UP.test(hashId())) return;
    let moved = false;
    ['wheel', 'touchstart', 'keydown'].forEach((type) => addEventListener(type, () => { moved = true; }, { once: true, passive: true }));
    const again = () => { if (!moved) land(); };
    land();
    if (here === 'university-admissions' && /^(class|college)-/.test(hashId())) return;
    document.fonts?.ready.then(() => setTimeout(again, 60)); // the font moves things
    // The FAQ and the roster are redrawn when the Content sheet loads.
    const redrawn = $('.faq-groups, .roster-list');
    if (redrawn) new MutationObserver((changes, observer) => { observer.disconnect(); again(); }).observe(redrawn, { childList: true });
  }
  if (document.readyState === 'complete') arrive();
  else addEventListener('DOMContentLoaded', arrive, { once: true });

  /* ---------- The search itself ---------- */
  const dialog = make(`
    <dialog class="site-search" aria-label="Search the site">
      <div class="site-search-top">
        <input type="text" placeholder="Search" aria-label="Search the site" role="combobox" aria-controls="site-search-list" aria-autocomplete="list" aria-expanded="false" autocomplete="off" autocapitalize="none" spellcheck="false" enterkeyhint="go">
        <p class="site-search-note" role="status"></p>
      </div>
      <div class="site-search-list" id="site-search-list" role="listbox" aria-label="Results"></div>
      <p class="site-search-answer" hidden></p>
      <button class="site-search-close" type="button" aria-label="Close search"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true" focusable="false"><path d="m5 5 14 14M19 5 5 19"/></svg></button>
    </dialog>`);
  document.body.append(dialog);
  const input = $('input', dialog);
  const list = $('.site-search-list', dialog);
  const note = $('.site-search-note', dialog);
  const line = $('.site-search-answer', dialog);
  const MOST = 9; // results shown at once
  const ASK = { kind: 'tshipley@lvusd.org', title: 'Ask Todd Shipley', text: '', url: 'mailto:tshipley@lvusd.org' };

  let shown = []; // the results on screen, in order
  let words = []; // the words they matched
  let rows = new Map(); // result → its link
  let active = -1; // the one Enter opens
  const keyOf = (item) => `${item.url} ${item.title}`;
  const groupOf = (item) => (item.kind === 'Page' ? 0 : item.quick ? 2 : 1);
  const options = () => $$('[role=option]', list);

  function point(i) {
    const all = options();
    all[active]?.setAttribute('aria-selected', 'false');
    active = all.length && i !== null ? (i + all.length) % all.length : -1;
    const row = all[active];
    if (!row) { input.removeAttribute('aria-activedescendant'); return; }
    row.setAttribute('aria-selected', 'true');
    input.setAttribute('aria-activedescendant', row.id);
    row.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    if (!words.length) return;
    const item = shown[active];
    line.innerHTML = `${item.kind ? `<b>${escape(item.kind)}</b> ` : ''}${escape(answer(item, words))}`;
  }

  function makeRow(item) {
    const away = /^https?:/.test(item.url) && !item.url.startsWith(SITE) ? ' target="_blank" rel="noopener noreferrer"' : '';
    const name = item.kind === 'Class' ? item.title.replace(/^IB /, '') : item.title;
    return make(`<a role="option" aria-selected="false" tabindex="-1" href="${escape(item.url)}"${away}><span>${escape(name)}</span></a>`);
  }

  // Names that stay slide to their new place; the rest fade away.
  function show(items, matched) {
    const was = new Map([...rows].map(([key, el]) => [key, el.getBoundingClientRect()]));
    const next = new Map();
    const content = [];
    items.forEach((item, i) => {
      const key = keyOf(item);
      const el = rows.get(key) || makeRow(item);
      el.id = `site-search-${i}`;
      el.setAttribute('aria-selected', 'false');
      el.classList.toggle('is-quiet', !matched.length && groupOf(item) > 0);
      // Before you type, pages, classes and links each start their own line.
      if (!matched.length && i && groupOf(item) !== groupOf(items[i - 1])) content.push(make('<i class="site-search-break" aria-hidden="true"></i>'));
      next.set(key, el);
      content.push(el);
    });
    const leaving = [...rows].filter(([key]) => !next.has(key));
    const moving = !calm.matches && dialog.open && rows.size > 0;
    list.replaceChildren(...content);
    if (moving) {
      next.forEach((el, key) => {
        const from = was.get(key);
        const to = el.getBoundingClientRect();
        if (!from) el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: 'ease-out' });
        else if (Math.abs(from.left - to.left) + Math.abs(from.top - to.top) > 1) {
          el.animate([{ transform: `translate(${from.left - to.left}px, ${from.top - to.top}px)` }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' });
        }
      });
      const box = list.getBoundingClientRect();
      leaving.forEach(([key, el]) => {
        const from = was.get(key);
        const ghost = make(`<span class="site-search-leaving" aria-hidden="true"></span>`);
        ghost.append(...el.cloneNode(true).childNodes);
        ghost.style.cssText = `left: ${from.left - box.left}px; top: ${from.top - box.top}px; width: ${from.width + 1}px`;
        list.append(ghost);
        ghost.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 170, fill: 'forwards' }).finished.then(() => ghost.remove(), () => {});
      });
    }
    rows = next;
    shown = items;
    words = matched;
    active = -1;
    line.hidden = !matched.length;
    line.textContent = '';
    input.setAttribute('aria-expanded', String(items.length > 0));
    point(matched.length ? 0 : null);
  }

  function update() {
    const typed = input.value.trim();
    if (!index) return; // load() calls back when it's ready
    if (!typed) {
      note.textContent = '';
      show(index.items.filter((item) => item.quick || ['Page', 'Class', 'The core'].includes(item.kind)).sort((a, b) => groupOf(a) - groupOf(b)), []);
      sizeList();
      return;
    }
    const found = search(typed);
    show(found.results.length ? found.results.slice(0, MOST) : [ASK], found.results.length ? found.words : []);
    note.textContent = found.results.length ? found.note : `Nothing for “${typed}”.`;
  }
  // The Content sheet came in while search was open: redraw only if that
  // changes the results.
  function refresh() {
    if (!dialog.open || !input.value.trim()) return;
    const fresh = search(input.value.trim()).results.slice(0, MOST);
    if (fresh.length && fresh.map(keyOf).join() !== shown.map(keyOf).join()) update();
  }

  // Before you type, the biggest type that shows everything without
  // scrolling. Small phones stop at a comfortable size and scroll instead.
  function sizeList() {
    if (input.value.trim()) return;
    for (let size = 60; size >= 17; size -= 1) {
      dialog.style.setProperty('--list-size', `${size}px`);
      if (dialog.scrollHeight <= dialog.clientHeight) break;
    }
  }
  // A long question gets smaller type instead of running off the edge.
  function sizeInput() {
    input.style.fontSize = '';
    const room = input.clientWidth / input.scrollWidth;
    if (room < 1) input.style.fontSize = `${parseFloat(getComputedStyle(input).fontSize) * Math.max(0.4, room * 0.98)}px`;
  }

  function open() {
    if ($('dialog[open]')) return;
    input.value = '';
    rows = new Map();
    list.replaceChildren();
    note.textContent = '';
    line.hidden = true;
    dialog.showModal();
    input.focus();
    sizeInput();
    load().then(update);
  }

  opener.addEventListener('click', open);
  ['pointerenter', 'focus'].forEach((type) => opener.addEventListener(type, load, { once: true })); // a head start
  addEventListener('keydown', (event) => {
    const apple = /mac|iphone|ipad/i.test(navigator.platform || navigator.userAgent);
    const command = apple ? event.metaKey && !event.ctrlKey : event.ctrlKey && !event.metaKey;
    if (!command || event.shiftKey || event.altKey || event.key.toLowerCase() !== 'k') return;
    event.preventDefault();
    if (dialog.open) dialog.close();
    else open();
  });

  input.addEventListener('input', () => { dialog.scrollTop = 0; sizeInput(); update(); });
  input.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const down = event.key === 'ArrowDown';
      point(active < 0 ? (down ? 0 : -1) : active + (down ? 1 : -1));
    } else if (event.key === 'Enter' && !event.isComposing) {
      event.preventDefault();
      if (input.value.trim() || active >= 0) options()[Math.max(active, 0)]?.click();
    }
  });
  list.addEventListener('pointermove', (event) => {
    const i = options().indexOf(event.target.closest('[role=option]'));
    if (i >= 0 && i !== active) point(i);
  });
  list.addEventListener('click', (event) => {
    const row = event.target.closest('a');
    if (!row || event.metaKey || event.ctrlKey || event.shiftKey) return;
    dialog.close();
    // Picking the spot you're already at scrolls back to it.
    if (row.href === location.href && LOOKED_UP.test(hashId())) { event.preventDefault(); land(); }
  });
  $('.site-search-close', dialog).addEventListener('click', () => dialog.close());

  addEventListener('resize', () => { if (dialog.open) { sizeInput(); sizeList(); } });
  // On phones, leave room to scroll the last results above the keyboard.
  window.visualViewport?.addEventListener('resize', () => {
    dialog.style.setProperty('--keyboard', `${Math.max(0, innerHeight - visualViewport.height)}px`);
  });
})();
