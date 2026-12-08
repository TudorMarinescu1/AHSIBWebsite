/* FAQ page.
   - The questions come from the FAQ tab of a Google Sheet that anyone on the
     team can edit ("AHS IB Website – Content"). Each row is one question:
     its topic, the question and the answer. Questions with the same topic
     are shown together, in the order the topics first come up, and a blank
     topic keeps the topic of the row above. Links in an answer can be made
     in the sheet with Insert link (Cmd+K or Ctrl+K) or written as
     [text](address), and each line of it is a paragraph ("- " at the start
     of a line makes a bullet). The sheet's "How to edit" tab says the same
     for editors. The sheet must stay viewable by anyone with the link, or
     the page can't read it. The answers written into index.html are a
     backup that stays on screen if the sheet can't be loaded.
   - Live search. The topics are listed as one sentence in the blue band,
     with a count beside each, and the topic you're reading turns gold.
     A search down to three questions or fewer opens them and marks the
     words it found. */
(() => {
  const input = document.querySelector('.faq-search input');
  const index = document.querySelector('.faq-index');
  const indexLabel = index.querySelector('.faq-index-label');
  const groupsBox = document.querySelector('.faq-groups');
  const empty = document.querySelector('.faq-empty');

  const clean = (text) => text.replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();

  // "five topics", "12 topics", "1 question".
  const NUMBER_WORDS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
  const word = (n) => NUMBER_WORDS[n] || String(n);
  const plural = (n, one, many) => (n === 1 ? one : many);

  // Reading the sheet and turning links into <a> elements is shared with
  // other pages (content-sheet.js).
  const sheet = window.contentSheet;
  const addInline = sheet ? sheet.addInline : (text, to) => to.append(text);

  // Each line of an answer is a paragraph. Lines that start with "- " (or
  // "* " or "• ") are gathered into a bulleted list.
  function buildAnswer(text) {
    const box = document.createElement('div');
    box.className = 'faq-a';
    let list = null;
    for (const line of text.split(/\r?\n/).map(clean)) {
      if (!line) { list = null; continue; }
      const bullet = line.match(/^[-*•]\s+(.*)$/);
      if (bullet) {
        if (!list) { list = document.createElement('ul'); box.append(list); }
        const item = document.createElement('li');
        addInline(bullet[1], item);
        list.append(item);
      } else {
        list = null;
        const p = document.createElement('p');
        addInline(line, p);
        box.append(p);
      }
    }
    return box;
  }

  // The FAQ tab's rows (Topic | Question | Answer, from content-sheet.js)
  // into topics, in the order each topic first comes up.
  function toTopics(rows) {
    const topics = new Map();
    let topic = 'More questions';
    for (const row of rows) {
      topic = clean(row.topic || '') || topic;
      const question = clean(row.question || '');
      const answer = row.answer || '';
      if (!question || !clean(answer)) continue; // skip blank or half-written rows
      if (!topics.has(topic)) topics.set(topic, []);
      topics.get(topic).push({ question, answer });
    }
    return [...topics].map(([name, questions]) => ({ name, questions }));
  }

  function slug(text, used) {
    const base = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'topic';
    let id = base;
    for (let n = 2; used.has(id); n += 1) id = `${base}-${n}`;
    used.add(id);
    return id;
  }

  // Same markup as the built-in questions in index.html: each topic is a
  // section with its name and count on the left and the questions on the
  // right.
  function render(topics) {
    const used = new Set();
    index.replaceChildren(indexLabel);
    groupsBox.replaceChildren(empty);

    for (const topic of topics) {
      const id = slug(topic.name, used);
      const total = topic.questions.length;

      const link = document.createElement('a');
      link.href = `#${id}`;
      const name = document.createElement('span');
      name.textContent = topic.name;
      const count = document.createElement('small');
      count.textContent = total;
      link.append(name, count);
      index.append(' ', link);

      const group = document.createElement('section');
      group.className = 'faq-group section split';
      group.id = id;

      const head = document.createElement('div');
      head.className = 'faq-group-head';
      // Preserve the old topic address in saved links and bookmarks.
      if (id === 'exams-and-scores') {
        const alias = document.createElement('span');
        alias.id = 'exams';
        alias.setAttribute('aria-hidden', 'true');
        head.append(alias);
      }
      const heading = document.createElement('h2');
      heading.textContent = topic.name;
      const note = document.createElement('p');
      note.className = 'faq-count note';
      note.textContent = `${total} ${plural(total, 'question', 'questions')}`;
      head.append(heading, note);

      const body = document.createElement('div');
      body.className = 'faq-topic-body';
      body.id = `${id}-questions`;
      const list = document.createElement('div');
      for (const { question, answer } of topic.questions) {
        const item = document.createElement('details');
        item.className = 'faq-item';
        const summary = document.createElement('summary');
        const q = document.createElement('span');
        q.className = 'faq-q';
        q.textContent = question;
        const toggle = document.createElement('span');
        toggle.className = 'faq-toggle';
        toggle.setAttribute('aria-hidden', 'true');
        summary.append(q, toggle);
        item.append(summary, buildAnswer(answer));
        list.append(item);
      }
      body.append(list);

      group.append(head, body);
      groupsBox.append(group);
    }
  }

  // Each topic shrinks to its name and expands again with the arrow beside
  // it (down while shrunk, up while open). Topics the reader shrank stay
  // shrunk when the sheet's answers replace the built-in ones.
  const collapsedTopics = new Set();

  function setTopicOpen(group, open) {
    const button = group.querySelector('.faq-topic-toggle');
    if (!button) return;
    button.setAttribute('aria-expanded', String(open));
    group.classList.toggle('is-collapsed', !open);
    group.querySelector('.faq-topic-body').inert = !open;
    const name = button.querySelector('.faq-topic-name').textContent;
    if (open) collapsedTopics.delete(name);
    else collapsedTopics.add(name);
  }

  function makeCollapsible(group) {
    const heading = group.querySelector('h2');
    const body = group.querySelector('.faq-topic-body');
    if (!heading || !body || heading.querySelector('button')) return;
    const name = heading.textContent;

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'faq-topic-toggle';
    button.setAttribute('aria-controls', body.id);
    // The arrow sticks to the name's last word, so it never sits on a line
    // by itself.
    const label = document.createElement('span');
    label.className = 'faq-topic-name';
    const words = name.split(' ');
    const last = document.createElement('span');
    last.className = 'faq-topic-last';
    const arrow = document.createElement('span');
    arrow.className = 'expand-arrow';
    arrow.setAttribute('aria-hidden', 'true');
    last.append(words.pop(), arrow);
    label.append(words.length ? `${words.join(' ')} ` : '', last);
    button.append(label);
    heading.replaceChildren(button);

    button.addEventListener('click', () => {
      setTopicOpen(group, group.classList.contains('is-collapsed'));
    });
    setTopicOpen(group, !collapsedTopics.has(name));
  }

  function setUpTopics() {
    groupsBox.querySelectorAll('.faq-group').forEach(makeCollapsible);
  }
  setUpTopics();

  // Jumping to a topic from the list, or to a question inside one, opens it.
  function openTopicFor(hash) {
    let target = null;
    try { target = document.getElementById(decodeURIComponent(hash.slice(1))); } catch { return; }
    const group = target?.closest('.faq-group');
    if (group?.classList.contains('is-collapsed')) setTopicOpen(group, true);
  }
  index.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (link) openTopicFor(link.hash);
  });
  window.addEventListener('hashchange', () => openTopicFor(location.hash));
  if (location.hash) openTopicFor(location.hash);

  // A search that leaves three questions or fewer opens them and marks the
  // words it found. Clearing it, or widening it past three, closes the ones
  // it opened (never the ones you opened yourself) and takes the marks away.
  const AUTO_OPEN = 3;
  const searchOpened = new Set(); // questions the search opened
  const dismissed = new Set(); // questions you closed again during the search, by text
  const questionOf = (item) => item.querySelector('.faq-q')?.textContent;

  // A question fires "toggle" just after it opens or closes, whoever did it.
  groupsBox.addEventListener('toggle', (event) => {
    const item = event.target;
    if (!item.classList?.contains('faq-item')) return;
    if (item.open) dismissed.delete(questionOf(item));
    else if (searchOpened.delete(item)) dismissed.add(questionOf(item));
  }, true);

  function unmark() {
    const parents = new Set();
    for (const hit of groupsBox.querySelectorAll('mark.faq-hit')) {
      parents.add(hit.parentNode);
      hit.replaceWith(...hit.childNodes);
    }
    parents.forEach((parent) => parent.normalize());
  }

  // Only text is wrapped, so links and other markup in an answer stay whole.
  function mark(item, words) {
    const patterns = words.map((part) => new RegExp(part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'));
    for (const box of item.querySelectorAll('.faq-q, .faq-a')) {
      const walker = document.createTreeWalker(box, NodeFilter.SHOW_TEXT);
      const texts = [];
      while (walker.nextNode()) texts.push(walker.currentNode);
      for (const node of texts) {
        const text = node.data;
        const found = patterns
          .flatMap((pattern) => [...text.matchAll(pattern)].map((m) => [m.index, m.index + m[0].length]))
          .sort((a, b) => a[0] - b[0]);
        if (!found.length) continue;
        const pieces = [];
        let at = 0;
        for (let i = 0; i < found.length;) {
          let [start, end] = found[i];
          // Words that overlap or touch share one mark.
          for (i += 1; i < found.length && found[i][0] <= end; i += 1) end = Math.max(end, found[i][1]);
          if (start > at) pieces.push(text.slice(at, start));
          const hit = document.createElement('mark');
          hit.className = 'faq-hit';
          hit.textContent = text.slice(start, end);
          pieces.push(hit);
          at = end;
        }
        if (at < text.length) pieces.push(text.slice(at));
        node.replaceWith(...pieces);
      }
    }
  }

  // Search: hide questions that don't match, and topics left empty. The
  // counts in the topic sentence and beside each topic follow the search.
  function search() {
    const words = input.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    let shown = 0;
    let topicsShown = 0;
    let allQuestions = 0;
    const groups = groupsBox.querySelectorAll('.faq-group');

    for (const item of groupsBox.querySelectorAll('.faq-item')) {
      const text = item.textContent.toLowerCase();
      const match = words.every((part) => text.includes(part));
      item.hidden = !match;
      allQuestions += 1;
      if (match) shown += 1;
    }

    for (const group of groups) {
      const total = group.querySelectorAll('.faq-item').length;
      const visible = group.querySelectorAll('.faq-item:not([hidden])').length;
      group.hidden = visible === 0;
      if (visible) topicsShown += 1;
      // Show matches even inside a topic that was shrunk.
      if (words.length && visible && group.classList.contains('is-collapsed')) setTopicOpen(group, true);
      const note = group.querySelector('.faq-count');
      if (note) {
        note.textContent = words.length
          ? `${visible} of ${total} ${plural(total, 'question', 'questions')}`
          : `${total} ${plural(total, 'question', 'questions')}`;
      }
      const link = index.querySelector(`a[href="#${CSS.escape(group.id)}"]`);
      if (link) {
        link.hidden = visible === 0;
        link.querySelector('small').textContent = visible;
      }
    }

    if (!words.length) {
      indexLabel.textContent = `${allQuestions} ${plural(allQuestions, 'question', 'questions')} in ${word(groups.length)} ${plural(groups.length, 'topic', 'topics')}:`;
    } else if (shown) {
      indexLabel.textContent = `${shown} ${plural(shown, 'question matches', 'questions match')} in ${word(topicsShown)} ${plural(topicsShown, 'topic', 'topics')}:`;
    } else {
      indexLabel.textContent = 'No questions match.';
    }
    empty.hidden = shown > 0;

    const hits = words.length && shown && shown <= AUTO_OPEN
      ? [...groupsBox.querySelectorAll('.faq-item:not([hidden])')]
      : [];
    if (!hits.length) dismissed.clear();
    for (const item of searchOpened) {
      if (!hits.includes(item)) {
        searchOpened.delete(item);
        item.open = false;
      }
    }
    for (const item of hits) {
      if (item.open || dismissed.has(questionOf(item))) continue;
      searchOpened.add(item);
      item.open = true;
    }
    unmark();
    hits.forEach((item) => mark(item, words));
  }
  input.addEventListener('input', search);
  search(); // the browser may have kept a search from an earlier visit

  // Highlight the topic currently on screen.
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      for (const link of index.querySelectorAll('a')) {
        link.classList.toggle('is-current', link.hash === `#${entry.target.id}`);
      }
    }
  }, { rootMargin: '-35% 0px -60% 0px' });

  function watchTopics() {
    observer.disconnect();
    groupsBox.querySelectorAll('.faq-group').forEach((group) => observer.observe(group));
  }
  watchTopics();

  // Which questions are open, by text and by place (topic name and row), so
  // they can be opened again after the sheet replaces the built-in questions.
  // The place is the fallback for a question the sheet has reworded. Ones the
  // search opened are left out: the search opens them again by itself.
  function openQuestions() {
    const open = [...groupsBox.querySelectorAll('.faq-item[open]')].filter((item) => !searchOpened.has(item));
    return open.map((item) => {
      const group = item.closest('.faq-group');
      return {
        text: item.querySelector('.faq-q')?.textContent,
        topic: group?.querySelector('.faq-topic-name, h2')?.textContent,
        row: group ? [...group.querySelectorAll('.faq-item')].indexOf(item) : -1,
      };
    });
  }

  function reopen(wereOpen) {
    for (const { text, topic, row } of wereOpen) {
      const byText = [...groupsBox.querySelectorAll('.faq-q')].find((q) => q.textContent === text);
      if (byText) { byText.closest('details').open = true; continue; }
      const group = [...groupsBox.querySelectorAll('.faq-group')]
        .find((g) => g.querySelector('.faq-topic-name, h2')?.textContent === topic);
      const item = group?.querySelectorAll('.faq-item')[row];
      if (item) item.open = true;
    }
  }

  // Load the sheet. Keep the built-in answers if it fails, is slow, or is
  // empty.
  if (sheet) sheet.records({ gid: 0, name: 'FAQ', columns: ['question', 'answer'], links: true })
    .then(toTopics)
    .then((topics) => {
      if (!topics.length) return;
      const wereOpen = openQuestions();
      render(topics);
      searchOpened.clear();
      setUpTopics();
      reopen(wereOpen);
      watchTopics();
      search();
      // Jump to the topic in the address bar, now that it exists.
      if (location.hash) {
        openTopicFor(location.hash);
        document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
      }
    })
    .catch(() => { /* keep the built-in answers */ });
})();
