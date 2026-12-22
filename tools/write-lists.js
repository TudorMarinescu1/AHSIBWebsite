/* Writes the class list and the college lists into the pages themselves.

   The Course Catalog and University Admissions draw their lists with
   scripts, and many search engines and AI tools only read a page's HTML. So
   the HTML has a copy of each list, which the scripts replace as the page
   opens. After changing the classes in app.js or the colleges in
   commitments.js, update the copies from the website's main folder:

     node tools/write-lists.js

   Add --check to only see whether they're up to date. Never edit the copies
   by hand (the parts between the "list copy" comments). */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const escape = (text) => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// The catalog exactly as app.js draws it: app.js runs with a stand-in page
// that only has the two places it fills in.
function catalog() {
  const place = () => ({ innerHTML: '', hidden: false, addEventListener() {} });
  const places = { '#courseGrid': place(), '#groupJump': place() };
  const window = { addEventListener() {}, location: { search: '', hash: '', href: 'https://agouraib.com/courses/' }, matchMedia: () => ({ matches: false, addEventListener() {} }) };
  const document = { querySelector: (selector) => places[selector] || null, querySelectorAll: () => [], getElementById: () => null, addEventListener() {}, body: {}, documentElement: {} };
  vm.runInNewContext(read('app.js'), {
    window, document, URL, URLSearchParams, console, location: window.location, matchMedia: window.matchMedia,
    navigator: { platform: '', userAgent: '' }, localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
  });
  const tidy = (html) => html.replace(/>\s+</g, '><').replace(/<\/li><li>/g, '</li> <li>').replace(/<section /g, '\n<section ').replace(/<div class="course-row"/g, '\n<div class="course-row"').trim();
  if (!places['#courseGrid'].innerHTML.includes('course-row')) throw new Error('app.js drew no classes');
  return { grid: tidy(places['#courseGrid'].innerHTML), jump: tidy(places['#groupJump'].innerHTML) };
}

// Every class's colleges, newest class first.
function colleges() {
  const code = read('university-admissions/commitments.js').replace(/\r/g, '');
  const classes = vm.runInNewContext(`${code.slice(0, code.indexOf('\nconst '))}\nclasses;`);
  return [...classes].sort((a, b) => b.year - a.year).map(({ year, schools }) => {
    const names = schools.map(([name, students]) => escape(name) + (students > 1 ? ` (${students} students)` : '')).join(', ');
    return `<li><div><b>Class of ${year}</b> <span class="ua-detail">${names}</span></div></li>`;
  }).join('\n');
}

function put(html, name, copy) {
  const [start, end] = [`<!-- list copy: ${name} (tools/write-lists.js) -->`, `<!-- end of ${name} -->`];
  const from = html.indexOf(start);
  const to = html.indexOf(end);
  if (from < 0 || to < from) throw new Error(`Can't find where "${name}" goes`);
  return `${html.slice(0, from + start.length)}\n${copy}\n${html.slice(to)}`;
}

const { grid, jump } = catalog();
const pages = {
  'courses/index.html': (html) => put(put(html, 'group links', jump), 'classes', grid),
  'university-admissions/index.html': (html) => put(html, 'colleges', colleges()),
};
const checking = process.argv.includes('--check');
Object.entries(pages).forEach(([file, write]) => {
  const before = read(file);
  const after = write(before);
  if (after === before) return console.log(`${file} is up to date`);
  if (checking) {
    process.exitCode = 1;
    return console.log(`${file} is out of date: run node tools/write-lists.js`);
  }
  fs.writeFileSync(path.join(root, file), after);
  console.log(`${file} updated`);
});
