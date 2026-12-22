/* The "AHS IB Website – Content" Google Sheet: one tab for each kind of
   content (FAQ, Student Board, Colleges, College list), edited by the IB
   team without touching code. Pages that use a tab load this file first,
   then ask for the tab:

     contentSheet.records({ gid: 2, name: 'Student Board', columns: ['role', 'name'] })
       .then((rows) => { … })   // [{ role: 'Secretary', name: 'Veera J.', … }]

   Each row comes back as an object keyed by the tab's column headings in
   lower case, so columns can be moved around. Blank rows are skipped. With
   `links: true`, links made in the sheet with Insert link (Cmd+K) come back
   as [text](address); contentSheet.plain() takes them out where only the
   words are wanted.

   The sheet must stay viewable by anyone with the link, or nothing here can
   read it. If it can't be read, the promise rejects and the page keeps what
   is written into it. */
window.contentSheet = (() => {
  const SHEET_ID = '14z1xVmj0JmIfYEIQL8l09Ztaa6Lr4yMLKl0E2hQk7oQ';
  const SITE = 'https://agouraib.com/';
  // Other addresses for this site; links in the sheet may still use them.
  const SITE_ALIASES = ['https://www.agouraib.com/', 'https://tudormarinescu1.github.io/AHSIBWebsite/'];
  // Google addresses that read a tab without a key, each finding it by its
  // gid (the number after "gid=" in the sheet's address):
  // - The CSV export has every row, even rows hidden by a collapsed group,
  //   but no links. It's what the pages read.
  // - The web view keeps links made with Insert link, but leaves out hidden
  //   rows, so it only adds the links to rows the export already has.
  // - The chart-data address is a last resort (it also skips hidden rows),
  //   and finds the tab by name.
  const exportUrl = (gid) => `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&gid=${gid}`;
  const pageUrl = (gid) => `https://docs.google.com/spreadsheets/d/${SHEET_ID}/htmlview/sheet?headers=false&gid=${gid}`;
  const dataUrl = (name) => `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&headers=1&sheet=${encodeURIComponent(name)}`;

  const clean = (text) => String(text ?? '').replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();

  // [text](address) links, where an address may hold one pair of
  // parentheses, as some Wikipedia links do.
  const LINK = /\[([^\]]+)\]\(((?:[^()\s]|\([^()\s]*\))+)\)/g;
  const plain = (text) => clean(String(text ?? '').replace(LINK, '$1'));

  // Where a link goes. A page on this site can be written as its folder
  // ("diploma/#tok") or as its live address; both point at the local page,
  // from a page one folder down. Only web and email links are kept.
  function linkTarget(href) {
    let url;
    try { url = new URL(String(href).trim(), SITE); } catch (error) { return null; }
    if (!/^(https?|mailto):$/.test(url.protocol)) return null;
    const site = [SITE, ...SITE_ALIASES].map((address) => new URL(address))
      .find((address) => url.host === address.host && url.pathname.startsWith(address.pathname));
    if (site) {
      let page = url.pathname.slice(site.pathname.length).replace(/(^|\/)index\.html$/, '$1');
      if (page === 'home' || page === 'home/') page = ''; // old homepage
      const folders = new Set(['alumni', 'certificate', 'courses', 'diploma', 'exams', 'families', 'faq', 'merit-scholar', 'planner', 'student-board', 'students', 'university-admissions']);
      if (folders.has(page)) page += '/';
      return { href: `../${page}${url.search}${url.hash}`, external: false };
    }
    return { href: url.href, external: url.protocol !== 'mailto:' };
  }

  // Text with [text](address) links into `to`, as text and <a> elements.
  function addInline(text, to) {
    text = String(text);
    let at = 0;
    for (const match of text.matchAll(LINK)) {
      to.append(text.slice(at, match.index));
      const target = linkTarget(match[2]);
      if (target) {
        const a = document.createElement('a');
        a.href = target.href;
        a.textContent = match[1];
        if (target.external) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
        to.append(a);
      } else {
        to.append(match[1]);
      }
      at = match.index + match[0].length;
    }
    to.append(text.slice(at));
  }

  // Google sends links in the web view through its own redirect
  // (google.com/url?q=…), so take the real address back out.
  function realAddress(href) {
    try {
      const url = new URL(href, 'https://docs.google.com/');
      if (/(^|\.)google\.com$/.test(url.hostname) && url.pathname === '/url') return url.searchParams.get('q') || '';
      return url.href;
    } catch (error) { return ''; }
  }

  // A cell of the web view as text: line breaks become new lines, and links
  // made with Insert link become [text](address), the same as typed ones.
  function cellText(node) {
    let text = '';
    for (const child of node.childNodes) {
      if (child.nodeType === Node.TEXT_NODE) text += child.textContent;
      else if (child.nodeName === 'BR') text += '\n';
      else if (child.nodeName === 'A') {
        const label = child.textContent.replace(/[[\]]/g, '');
        const address = realAddress(child.getAttribute('href') || '')
          .replace(/\(/g, '%28').replace(/\)/g, '%29').replace(/\s/g, '%20');
        text += label.trim() && address ? `[${label}](${address})` : label;
      } else if (child.nodeType === Node.ELEMENT_NODE) text += cellText(child);
    }
    return text;
  }

  // The CSV export, row by row. A cell in quotes can hold commas, line
  // breaks and doubled quotes ("").
  function readCsv(text) {
    const rows = [];
    let row = [];
    let cell = '';
    let quoted = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (quoted) {
        if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
        else if (c === '"') quoted = false;
        else cell += c;
      } else if (c === '"') quoted = true;
      else if (c === ',') { row.push(cell); cell = ''; }
      else if (c === '\n' || c === '\r') {
        if (c === '\r' && text[i + 1] === '\n') i++;
        row.push(cell); rows.push(row); row = []; cell = '';
      } else cell += c;
    }
    if (cell || row.length) { row.push(cell); rows.push(row); }
    return rows;
  }

  // The web view is a whole page, with the tab's rows in tables of 200 rows
  // each, every row numbered "<gid>R<row>". Google shows the first tab when
  // there's no tab with that gid, so rows numbered for another tab mean
  // nothing came back. DOMParser doesn't run the page's scripts.
  function readPage(html, gid) {
    const page = new DOMParser().parseFromString(html, 'text/html');
    const rows = new Map();
    page.querySelectorAll('table.waffle tbody tr').forEach((row) => {
      const number = row.querySelector('th[id]')?.id.match(new RegExp(`^${gid}R(\\d+)$`));
      if (number) rows.set(Number(number[1]), [...row.querySelectorAll('td')].map(cellText));
    });
    return rows;
  }
  const inOrder = (rows) => [...rows].sort((a, b) => a[0] - b[0]).map(([, cells]) => cells);

  // The chart-data address wraps the JSON in a function call, so take
  // what's between the outer braces. Its headings come separately.
  function readData(text) {
    const data = JSON.parse(text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1));
    if (data.status === 'error' || !data.table) return [];
    const labels = data.table.cols.map((col) => col.label || '');
    const rows = data.table.rows.map((row) => labels.map((label, i) => {
      const value = row.c?.[i];
      return value ? String(value.f ?? value.v ?? '') : '';
    }));
    return [labels, ...rows];
  }

  // Rows into objects keyed by the first row's headings. If a heading the
  // page needs is missing, it's the wrong tab or a renamed column: nothing.
  function toRecords(rows, columns) {
    const filled = rows.filter((row) => row.some((text) => clean(text)));
    if (filled.length < 2) return [];
    const keys = filled[0].map((text) => clean(text).toLowerCase());
    if (!columns.every((column) => keys.includes(column))) return [];
    return filled.slice(1).map((row) => Object.fromEntries(keys
      .map((key, i) => [key, row[i] ?? ''])
      .filter(([key]) => key)));
  }

  // `columns` are the headings the page can't do without, in lower case.
  // `links` adds the links made with Insert link, from the web view.
  function records({ gid, name, columns = [], links = false, timeout = 8000 }) {
    // Give each endpoint its own timeout so a slow CSV redirect cannot
    // leave the chart-data fallback with an already aborted signal.
    const get = async (url) => {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), timeout);
      try {
        const response = await fetch(url, { signal: controller.signal, cache: 'no-store' });
        if (!response.ok) throw new Error(response.status);
        return await response.text();
      } finally {
        clearTimeout(timer);
      }
    };
    const found = (rows) => {
      const list = toRecords(rows, columns);
      return list.length ? list : Promise.reject(new Error(`Nothing in the ${name} tab`));
    };
    const linked = links ? get(pageUrl(gid)).then((html) => readPage(html, gid)).catch(() => new Map()) : Promise.resolve(new Map());
    return Promise.all([get(exportUrl(gid)).then(readCsv), linked])
      .then(([rows, withLinks]) => found(rows.map((row, i) => withLinks.get(i) ?? row)))
      .catch(() => linked.then((withLinks) => found(inOrder(withLinks))))
      .catch(() => get(dataUrl(name)).then(readData).then(found));
  }

  // A college's website as the code looks it up: no https://, www. or path.
  const website = (text) => plain(text).toLowerCase()
    .replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/.*$/, '');

  // The Colleges tab (Class | College | Students) as the class lists in
  // university-admissions/commitments.js: [{ year, schools: [[name,
  // students, website], …] }], newest class first. A blank Class keeps the
  // class of the row above and a blank Students means 1. Each college's
  // website comes from `websites` (college name in lower case → website),
  // made from the College list tab; it's what commitments.js finds logos,
  // colors and ordering by. A college without one is keyed by its name.
  function colleges(rows, websites = new Map()) {
    const byYear = new Map();
    let year = null;
    for (const row of rows) {
      const written = plain(row.class).match(/\d{4}/);
      if (written) year = Number(written[0]);
      const name = plain(row.college);
      if (!year || !name) continue;
      const students = parseInt(plain(row.students).replace(/[^\d.]/g, ''), 10) || 1;
      const site = website(row.website || '') || websites.get(name.toLowerCase()) || name.toLowerCase();
      if (!byYear.has(year)) byYear.set(year, []);
      byYear.get(year).push([name, students, site]);
    }
    return [...byYear].sort((a, b) => b[0] - a[0]).map(([y, schools]) => ({ year: y, schools }));
  }

  // The Colleges tab with each college's website filled in from the College
  // list tab. `known` (name in lower case → website) covers colleges if the
  // College list can't be read.
  function collegeClasses(known = new Map()) {
    const list = records({ gid: 5, name: 'College list', columns: ['college', 'website'] }).catch(() => []);
    return Promise.all([records({ gid: 3, name: 'Colleges', columns: ['class', 'college'] }), list])
      .then(([rows, listed]) => {
        const websites = new Map(known);
        listed.forEach((row) => {
          const name = plain(row.college).toLowerCase();
          if (name && website(row.website)) websites.set(name, website(row.website));
        });
        return colleges(rows, websites);
      });
  }

  return { records, plain, clean, addInline, linkTarget, colleges, collegeClasses };
})();
