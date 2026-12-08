/* IB Student Board: the board structure comes from the Student Board tab
   of the "AHS IB Website – Content" sheet (content-sheet.js), one person
   per row: Role, Name, Email. People whose role is President are listed at
   the top with their email; everyone else is grouped by role, in the order
   the roles first come up, and a blank role keeps the role of the row
   above. The sentence above the list counts the students and roles. The
   roster written into index.html is a backup that stays on screen if the
   sheet can't be loaded. */
(() => {
  const sheet = window.contentSheet;
  const head = document.querySelector('.presidents-head p');
  const presidentsList = document.querySelector('.presidents-list ul');
  const roster = document.querySelector('.roster-list');
  if (!sheet || !head || !presidentsList || !roster) return;
  const { plain } = sheet;

  // "Sixteen students in ten roles": numbers as words up to ninety-nine.
  const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten',
    'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  const word = (n) => {
    if (n < 20) return ONES[n];
    if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? `-${ONES[n % 10]}` : '');
    return String(n);
  };
  const capital = (text) => text.charAt(0).toUpperCase() + text.slice(1);
  const count = (n, one, many) => `${word(n)} ${n === 1 ? one : many}`;
  const isPresident = (role) => /^(student\s+)?presidents?$/i.test(role);
  const email = (text) => {
    const address = plain(text).replace(/^mailto:/i, '');
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address) ? address : '';
  };

  function show(rows) {
    const presidents = [];
    const roles = new Map();
    let role = '';
    for (const row of rows) {
      role = plain(row.role) || role;
      const name = plain(row.name);
      if (!role || !name) continue;
      if (isPresident(role)) presidents.push({ name, email: email(row.email) });
      else {
        if (!roles.has(role)) roles.set(role, []);
        roles.get(role).push(name);
      }
    }
    if (!presidents.length && !roles.size) return;

    presidentsList.replaceChildren(...presidents.map((person) => {
      const item = document.createElement('li');
      const strong = document.createElement('strong');
      strong.textContent = person.name;
      item.append(strong);
      if (person.email) {
        const link = document.createElement('a');
        link.href = `mailto:${person.email}`;
        link.textContent = person.email;
        item.append(link);
      }
      return item;
    }));
    presidentsList.closest('.presidents-list').hidden = !presidents.length;

    roster.replaceChildren(...[...roles].map(([title, names]) => {
      const item = document.createElement('li');
      const heading = document.createElement('h3');
      heading.textContent = title;
      const list = document.createElement('ul');
      list.className = 'names';
      list.append(...names.map((name) => Object.assign(document.createElement('li'), { textContent: name })));
      item.append(heading, list);
      return item;
    }));

    const students = presidents.length + [...roles.values()].reduce((sum, names) => sum + names.length, 0);
    const roleCount = roles.size + (presidents.length ? 1 : 0);
    let sentence = `${capital(count(students, 'student', 'students'))} in ${count(roleCount, 'role', 'roles')}.`;
    if (presidents.length === 1) sentence += ' Questions for the board go to the student president.';
    if (presidents.length > 1) sentence += ` Questions for the board go to the ${word(presidents.length)} student presidents.`;
    head.textContent = sentence;
  }

  sheet.records({ gid: 2, name: 'Student Board', columns: ['role', 'name'] })
    .then(show)
    .catch(() => { /* keep the roster written into the page */ });
})();
