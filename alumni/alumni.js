/* The totals at the end of the Alumni page (students, colleges and class
   years), counted from the Colleges tab of the "AHS IB Website – Content"
   sheet (content-sheet.js), the same lists as the homepage and the
   University Admissions globes. What's written into index.html stays if the
   sheet can't load. */
(() => {
  const spots = document.querySelectorAll('[data-total]');
  if (!window.contentSheet || !spots.length) return;

  window.contentSheet.collegeClasses().then((classes) => {
    if (!classes.length) return;
    const years = classes.map((c) => c.year);
    const schools = classes.flatMap((c) => c.schools);
    const totals = {
      students: schools.reduce((sum, school) => sum + school[1], 0).toLocaleString('en-US'),
      colleges: new Set(schools.map((school) => school[2])).size.toLocaleString('en-US'),
      'first-year': String(Math.min(...years)),
      'last-year': String(Math.max(...years)),
    };
    spots.forEach((spot) => { spot.textContent = totals[spot.dataset.total] ?? spot.textContent; });
  }).catch(() => { /* keep the numbers written into the page */ });
})();
