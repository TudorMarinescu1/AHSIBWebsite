/* FAQ page.
   - The questions come from a Google Doc that anyone on the team can edit.
     Each table in the doc is one topic (the line of text above it is the
     topic's name), and each row is a question on the left and its answer on
     the right. The answers written into index.html are a backup that stays
     on screen if the doc can't be loaded.
   - Live search, and the topic you're reading is bolded in the side list. */
(() => {
  const DOC_ID = '1hG8XwaGj1r3YUVrL8Z7l3oi59Vi0ad74re7GH8_nAeM';
  const DOC_URL = `https://docs.google.com/document/d/${DOC_ID}/export?format=html`;
  const SITE = 'https://tudormarinescu1.github.io/AHSIBWebsite/';

  const input = document.querySelector('.faq-search input');
  const index = document.querySelector('.faq-index');
  const groupsBox = document.querySelector('.faq-groups');
  const empty = document.querySelector('.faq-empty');

  const clean = (text) => text.replace(/ /g, ' ').replace(/\s+/g, ' ').trim();

  // Google wraps every link in google.com/url?q=... Unwrap it, keep only
  // web and email links, and point links to this site at the local page.
  function linkTarget(href) {
    let url;
    try { url = new URL(href); } catch (error) { return null; }
    if (url.hostname === 'www.google.com' && url.pathname === '/url' && url.searchParams.get('q')) {
      try { url = new URL(url.searchParams.get('q')); } catch (error) { return null; }
    }
    if (!/^(https?|mailto):$/.test(url.protocol)) return null;
    const site = new URL(SITE);
    if (url.origin === site.origin && url.pathname.startsWith(site.pathname)) {
      const page = url.pathname.slice(site.pathname.length) || 'home/index.html';
      return { href: `../${page}${url.search}${url.hash}`, external: false };
    }
    return { href: url.href, external: url.protocol !== 'mailto:' };
  }

  // Copy a doc paragraph's text and links into one of ours.
  function copyInline(from, to) {
    for (const node of from.childNodes) {
      if (node.nodeType === Node.TEXT_NODE) {
        to.append(node.textContent.replace(/ /g, ' '));
      } else if (node.nodeName === 'A') {
        const target = linkTarget(node.getAttribute('href') || '');
        if (!target) { to.append(node.textContent); continue; }
        const a = document.createElement('a');
        a.href = target.href;
        a.textContent = node.textContent;
        if (target.external) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
        to.append(a);
      } else if (node.nodeName === 'BR') {
        to.append(document.createElement('br'));
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        copyInline(node, to);
      }
    }
  }

  // An answer cell can hold several paragraphs and bullet lists.
  function buildAnswer(cell) {
    const box = document.createElement('div');
    box.className = 'faq-a';
    for (const block of cell.children) {
      if (block.nodeName === 'UL' || block.nodeName === 'OL') {
        const list = document.createElement(block.nodeName.toLowerCase());
        for (const li of block.querySelectorAll('li')) {
          const item = document.createElement('li');
          copyInline(li, item);
          list.append(item);
        }
        box.append(list);
      } else if (clean(block.textContent)) {
        const p = document.createElement('p');
        copyInline(block, p);
        box.append(p);
      }
    }
    return box;
  }

  // The topic's name is the closest line of text above its table.
  function topicName(table) {
    let el = table.previousElementSibling;
    while (el && el.nodeName !== 'TABLE') {
      const text = clean(el.textContent);
      if (text) return text;
      el = el.previousElementSibling;
    }
    return 'More questions';
  }

  function readDoc(html) {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const topics = [];
    for (const table of doc.body.querySelectorAll('table')) {
      if (table.parentElement.closest('table')) continue; // ignore tables inside tables
      const questions = [];
      for (const row of table.querySelectorAll(':scope > tbody > tr, :scope > tr')) {
        const [qCell, aCell] = row.children;
        if (!qCell || !aCell) continue;
        const question = clean(qCell.textContent);
        const answerText = clean(aCell.textContent);
        if (!question || !answerText) continue; // skip blank or half-written rows
        if (/^questions?$/i.test(question) && /^answers?$/i.test(answerText)) continue; // header row
        questions.push({ question, answer: aCell });
      }
      if (questions.length) topics.push({ name: topicName(table), questions });
    }
    return topics;
  }

  function slug(text, used) {
    const base = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'topic';
    let id = base;
    for (let n = 2; used.has(id); n += 1) id = `${base}-${n}`;
    used.add(id);
    return id;
  }

  function render(topics) {
    const used = new Set();
    const label = index.querySelector('.faq-index-label');
    index.replaceChildren(label);
    groupsBox.replaceChildren(empty);
    let number = 0;

    for (const topic of topics) {
      const id = slug(topic.name, used);

      const link = document.createElement('a');
      link.href = `#${id}`;
      const name = document.createElement('span');
      name.textContent = topic.name;
      const count = document.createElement('small');
      count.textContent = topic.questions.length;
      link.append(name, count);
      index.append(link);

      const group = document.createElement('section');
      group.className = 'faq-group';
      group.id = id;
      // Preserve the old topic address in saved links and bookmarks.
      if (id === 'exams-and-scores') {
        const alias = document.createElement('span');
        alias.id = 'exams';
        alias.setAttribute('aria-hidden', 'true');
        group.append(alias);
      }
      const heading = document.createElement('h2');
      heading.textContent = topic.name;
      group.append(heading);

      for (const { question, answer } of topic.questions) {
        number += 1;
        const item = document.createElement('details');
        item.className = 'faq-item';
        const summary = document.createElement('summary');
        const num = document.createElement('span');
        num.className = 'faq-num';
        num.textContent = String(number).padStart(2, '0');
        const q = document.createElement('span');
        q.className = 'faq-q';
        q.textContent = question;
        const toggle = document.createElement('span');
        toggle.className = 'faq-toggle';
        toggle.setAttribute('aria-hidden', 'true');
        toggle.innerHTML = '<span>Open</span><span>Close</span>';
        summary.append(num, q, toggle);
        item.append(summary, buildAnswer(answer));
        group.append(item);
      }
      groupsBox.append(group);
    }
  }

  // Each topic shrinks to its name and expands again with the arrow beside
  // it (down while shrunk, up while open). Topics the reader shrank stay
  // shrunk when the doc's answers replace the built-in ones.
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
    if (!heading || heading.querySelector('button')) return;
    const name = heading.textContent;

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'faq-topic-toggle';
    button.setAttribute('aria-controls', `${group.id}-questions`);
    const label = document.createElement('span');
    label.className = 'faq-topic-name';
    label.textContent = name;
    const arrow = document.createElement('span');
    arrow.className = 'expand-arrow';
    arrow.setAttribute('aria-hidden', 'true');
    button.append(label, arrow);
    heading.replaceChildren(button);

    const body = document.createElement('div');
    body.className = 'faq-topic-body';
    body.id = `${group.id}-questions`;
    const inner = document.createElement('div');
    inner.append(...group.querySelectorAll(':scope > .faq-item'));
    body.append(inner);
    group.append(body);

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

  // Search: hide questions that don't match, and topics left empty.
  function search() {
    const words = input.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    let shown = 0;

    for (const item of groupsBox.querySelectorAll('.faq-item')) {
      const text = item.textContent.toLowerCase();
      const match = words.every((word) => text.includes(word));
      item.hidden = !match;
      if (match) shown += 1;
    }

    for (const group of groupsBox.querySelectorAll('.faq-group')) {
      const visible = group.querySelectorAll('.faq-item:not([hidden])').length;
      group.hidden = visible === 0;
      // Show matches even inside a topic that was shrunk.
      if (words.length && visible && group.classList.contains('is-collapsed')) setTopicOpen(group, true);
      const link = index.querySelector(`a[href="#${CSS.escape(group.id)}"]`);
      if (link) {
        link.hidden = visible === 0;
        link.querySelector('small').textContent = visible;
      }
    }

    empty.hidden = shown > 0;
  }
  input.addEventListener('input', search);

  // Bold the topic currently on screen.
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

  // Load the doc. Keep the built-in answers if it fails, is slow, or is empty.
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  fetch(DOC_URL, { signal: controller.signal, cache: 'no-store' })
    .then((response) => (response.ok ? response.text() : Promise.reject(new Error(response.status))))
    .then((html) => {
      const topics = readDoc(html);
      if (!topics.length) return;
      const openQuestion = groupsBox.querySelector('.faq-item[open] .faq-q')?.textContent;
      render(topics);
      setUpTopics();
      if (openQuestion) {
        for (const q of groupsBox.querySelectorAll('.faq-q')) {
          if (q.textContent === openQuestion) q.closest('details').open = true;
        }
      }
      watchTopics();
      search();
      // Jump to the topic in the address bar, now that it exists.
      if (location.hash) {
        openTopicFor(location.hash);
        document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
      }
    })
    .catch(() => { /* keep the built-in answers */ })
    .finally(() => clearTimeout(timer));
})();
