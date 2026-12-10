/* IB Student Board: the board structure comes from the Student Board tab
   of the "AHS IB Website – Content" sheet (content-sheet.js), one person
   per row: Role, Name, Email. People whose role is President are listed at
   the top with their email; everyone else is grouped by role, in the order
   the roles first come up, and a blank role keeps the role of the row
   above. The roster written into index.html is a backup that stays on
   screen if the sheet can't be loaded. */
(() => {
  const sheet = window.contentSheet;
  const presidentsList = document.querySelector('.presidents-list ul');
  const roster = document.querySelector('.roster-list');
  if (!sheet || !presidentsList || !roster) return;
  const { plain } = sheet;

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
  }

  sheet.records({ gid: 2, name: 'Student Board', columns: ['role', 'name'] })
    .then(show)
    .catch(() => { /* keep the roster written into the page */ });
})();
