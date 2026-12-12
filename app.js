const courses = [
  {
    id: "english-hl",
    title: "IB English Literature HL",
    group: "Group 1: Studies in Language and Literature",
    level: "HL",
    twoYear: true,
    assessments: [
      "Paper 1: guided literary analysis of two unseen passages (2 hr 15 min)",
      "Paper 2: comparative essay on two works you studied (1 hr 45 min)",
      "Individual oral (IO): 15 minutes on a global issue in two works",
      "HL essay: 1,200 to 1,500 words on one work"
    ],
    details: [
      "A two-year literature sequence centered on close reading, literary discussion, writing, oral analysis, and global works in translation.",
      "You practice building arguments from textual evidence and preparing polished analytical work over time.",
      "Because it is an HL course, it occupies both junior and senior year in the planner."
    ],
  },
  {
    id: "english-sl",
    title: "IB English Literature SL",
    group: "Group 1: Studies in Language and Literature",
    level: "SL",
    assessments: [
      "Paper 1: guided literary analysis of one unseen passage (1 hr 15 min)",
      "Paper 2: comparative essay on two works you studied (1 hr 45 min)",
      "Individual oral (IO): 15 minutes on a global issue in two works"
    ],
    details: [
      "English Literature SL offers a focused college-level study of literature, communication, literary interpretation, and analytical writing.",
      "Students examine texts from different cultures and time periods while developing discussion and written argument skills.",
      "Students should confirm the current grade-level availability with the IB coordinator before final scheduling."
    ],
  },
  {
    id: "spanish-hl",
    title: "IB Spanish HL",
    group: "Group 2: Language Acquisition",
    level: "HL",
    twoYear: true,
    assessments: [
      "Paper 1: writing, one task of 450 to 600 words (1 hr 30 min)",
      "Paper 2: listening and reading",
      "Individual oral (IO): 12 to 15 minutes on a literary extract you studied"
    ],
    details: [
      "Spanish HL develops reading, writing, listening, and speaking through culturally rich units and authentic documents.",
      "You extend your grammar and communication skills while considering language, culture, globalization, and identity.",
      "The course prepares you for the IB Higher Level language assessment."
    ],
  },
  {
    id: "spanish-sl",
    title: "IB Spanish SL",
    group: "Group 2: Language Acquisition",
    level: "SL",
    twoYear: true,
    assessments: [
      "Paper 1: writing, one task of 250 to 400 words (1 hr 15 min)",
      "Paper 2: listening and reading",
      "Individual oral (IO): 12 to 15 minutes on a picture"
    ],
    details: [
      "Spanish SL is a two-year language pathway for students continuing Spanish study at the year 3 and 4 level.",
      "Students strengthen communication through reading, writing, speaking, listening, current events, culture, and authentic sources.",
      "The course supports global awareness and practical cross-cultural communication."
    ],
  },
  {
    id: "chinese-sl",
    title: "IB Chinese Ab Initio",
    group: "Group 2: Language Acquisition",
    level: "SL",
    twoYear: true,
    assessments: [
      "Paper 1: writing, two short tasks (1 hr)",
      "Paper 2: listening and reading",
      "Individual oral (IO): 7 to 10 minutes on a picture"
    ],
    details: [
      "Chinese Ab Initio is a two-year language pathway for students continuing Chinese study at the year 3 and 4 level.",
      "You develop Mandarin communication through reading, writing, speaking, and listening.",
      "You explore Chinese culture, traditions, and modern society while practicing real-world language use."
    ],
  },
  {
    id: "history-hl",
    title: "IB History HL",
    group: "Group 3: Individuals and Societies",
    level: "HL",
    twoYear: true,
    assessments: [
      "Paper 1: source-based questions",
      "Paper 2: world history essays",
      "Paper 3: History of the Americas essays (HL only)",
      "Internal assessment (IA): the historical investigation, a research paper on a topic you choose"
    ],
    details: [
      "History HL is a two-year sequence built around historical interpretation, source analysis, and evidence-based argument.",
      "Topics include causes and effects of war, single-party states, regional studies in the Americas, and a student Historical Investigation.",
      "You learn to evaluate how historians construct different interpretations of the same events.",
      "At AHS, HL2 comes first: you take IB History of the Americas HL2 in 11th grade, then IB 20th Century Global Studies HL1 in 12th grade."
    ],
  },
  {
    id: "psychology-sl",
    title: "IB Psychology SL",
    group: "Group 3: Individuals and Societies",
    level: "SL",
    assessments: [
      "Paper 1: concepts, content and contexts (1 hr 30 min)",
      "Paper 2: research methods, including an unseen study (1 hr 30 min)",
      "Internal assessment (IA): a research proposal, where you design a study"
    ],
    details: [
      "Psychology SL introduces you to behavior, research methods, experimental design, data analysis, and interpretation.",
      "You evaluate theories and empirical studies while considering cultural, ethical, gender, and methodological factors.",
      "CP Psychology is recommended before taking this IB course."
    ],
  },
  {
    id: "ess-sl",
    title: "IB Environmental Systems and Societies SL",
    group: "Group 4: Sciences",
    level: "SL",
    assessments: [
      "Paper 1: case study from an unseen resource booklet (1 hr)",
      "Paper 2: short answers, data questions and an extended response (2 hr)",
      "Internal assessment (IA): an individual investigation"
    ],
    details: [
      "ESS is an interdisciplinary course that connects environmental science with social and ethical questions.",
      "You study ecosystems, global cycles, physical systems, population, carrying capacity, pollution, and environmental decision-making.",
      "The course uses practical investigations and can support planning across both Individuals and Societies and Sciences."
    ],
  },
  {
    id: "sehs-hl",
    title: "IB Sport Exercise and Health Science HL",
    group: "Group 4: Sciences",
    level: "HL",
    twoYear: true,
    assessments: [
      "Paper 1: multiple choice and data-based questions (1 hr 45 min)",
      "Paper 2: short answers and extended response (2 hr 30 min)",
      "Internal assessment (IA): a scientific investigation"
    ],
    details: [
      "SEHS explores the science behind athletic performance, personal health, movement, and physical well-being.",
      "Students study physiological, biomechanical, psychological, mental, and nutritional factors that shape performance and long-term health.",
      "Kinesiology 1 is mandatory for taking this course."
    ],
  },
  {
    id: "sehs-sl",
    title: "IB Sport Exercise and Health Science SL",
    group: "Group 4: Sciences",
    level: "SL",
    assessments: [
      "Paper 1: multiple choice and data-based questions (1 hr 30 min)",
      "Paper 2: short answers and extended response (1 hr 30 min)",
      "Internal assessment (IA): a scientific investigation"
    ],
    details: [
      "SEHS SL connects scientific inquiry to health, fitness, training, and athletic performance.",
      "Students apply evidence-based thinking to personal fitness, community wellness, and healthier lifestyles.",
      "Kinesiology 1 is mandatory for taking this course."
    ],
  },
  {
    id: "math-aa-sl",
    title: "IB Math Analysis and Approaches SL",
    aka: ["IB Precalculus"],
    group: "Group 5: Mathematics",
    level: "SL",
    assessments: [
      "Paper 1: no calculator (1 hr 30 min)",
      "Paper 2: calculator allowed (1 hr 30 min)",
      "Internal assessment (IA): the exploration, a 12 to 20 page math paper on a topic you choose"
    ],
    details: [
      "Math Analysis and Approaches SL is designed for students who enjoy mathematical concepts, problem-solving, logic, and proof.",
      "The course emphasizes algebra, calculus, mathematical structure, and preparation for college-level mathematics.",
      "It is a strong match for interests such as science, engineering, economics, and technology."
    ],
  },
  {
    id: "math-ai-sl",
    title: "IB Math Applications and Interpretation SL",
    aka: ["IB Intro to Stat", "IB Intro to Statistics"],
    group: "Group 5: Mathematics",
    level: "SL",
    assessments: [
      "Paper 1: short questions, calculator allowed (1 hr 30 min)",
      "Paper 2: longer questions, calculator allowed (1 hr 30 min)",
      "Internal assessment (IA): the exploration, a 12 to 20 page math paper on a topic you choose"
    ],
    details: [
      "Math Applications and Interpretation SL focuses on applying math to real-world contexts.",
      "You work with statistics, modeling, data analysis, technology-based approaches, and practical problem-solving.",
      "It is a strong match for interests such as social sciences, business, design, and data-informed decision-making."
    ],
  },
  {
    id: "film-hl",
    title: "IB Film HL",
    group: "Group 6: The Arts",
    level: "HL",
    twoYear: true,
    assessments: [
      "Textual analysis: up to 1,750 words on a film extract",
      "Comparative study: a recorded multimedia comparison, up to 10 minutes",
      "Film portfolio (IA): your work in three filmmaking roles",
      "Collaborative film project (IA, HL only): a short film made with a group"
    ],
    details: [
      "Film HL develops you as both an interpreter and a maker of film texts.",
      "You combine theoretical study with practical production, refining the knowledge, skills, and habits needed for the art form.",
      "The two-year HL sequence gives you a deeper foundation for further study in film or media.",
      "Film 1 and Film 2 aren't required before taking this course."
    ],
  },
  {
    id: "film-sl",
    title: "IB Film SL",
    group: "Group 6: The Arts",
    level: "SL",
    assessments: [
      "Textual analysis: up to 1,750 words on a film extract",
      "Comparative study: a recorded multimedia comparison, up to 10 minutes",
      "Film portfolio (IA): your work in three filmmaking roles"
    ],
    details: [
      "Film SL introduces you to film analysis, creative exploration, and technical production at a much quicker pace than Film HL.",
      "You develop skills in areas such as directing, cinematography, editing, sound design, screenwriting, and analysis of films from around the world.",
      "Film 1 and Film 2 are required before taking this course."
    ],
  },
  {
    id: "music-hl",
    title: "IB Music HL",
    group: "Group 6: The Arts",
    level: "HL",
    twoYear: true,
    assessments: [
      "Exploring music in context: a portfolio of writing and creating and performing exercises",
      "Experimenting with music (IA): a report with recordings or scores",
      "Presenting music: performances, compositions or both, with program notes",
      "The contemporary music maker (IA, HL only): a collaborative project presented in up to 15 minutes"
    ],
    details: [
      "Music HL gives you an advanced path through music theory, history, performance, composition, critical listening, and analysis.",
      "You engage with diverse musical genres and cultures through individual and group work."
    ],
  },
  {
    id: "tok",
    title: "Theory of Knowledge",
    group: "Core",
    level: "Core",
    assessments: [
      "TOK exhibition (IA): three objects linked to one prompt, up to 950 words",
      "TOK essay: up to 1,600 words on one of six titles the IB sets"
    ],
    details: [
      "TOK explores how knowledge is created, tested, communicated, and challenged across disciplines.",
      "You consider reason, language, emotion, perception, and the assumptions behind claims.",
      "TOK connects the academic subject groups back to the learner at the center of the diploma.",
      "At AHS, TOK runs from the second semester of junior year through the first semester of senior year. It's a zero period, before first period, so you have to get to school early.",
      "TOK is for diploma students only, not AHS IB Merit Scholars or IB Course Candidates."
    ],
  },
  {
    id: "ee",
    title: "Extended Essay",
    group: "Core",
    level: "Core",
    assessments: [
      "An essay of up to 4,000 words, marked by the IB",
      "Three reflection sessions with your supervisor, the last one a short interview"
    ],
    details: [
      "The Extended Essay is an independent research project on a topic you choose, approved by an AHS advisor.",
      "You learn to narrow a question, gather sources, manage drafts, and write in a formal academic style.",
      "The final paper is up to 4,000 words and is required for diploma students.",
      "The Extended Essay is for diploma students only, not AHS IB Merit Scholars or IB Course Candidates."
    ],
  },
  {
    id: "cas",
    title: "CAS",
    group: "Core",
    level: "Core",
    assessments: [
      "No exam and no grade",
      "At least one CAS project, plus regular experiences in creativity, activity and service",
      "A CAS portfolio with reflections, and three interviews with your CAS advisor"
    ],
    details: [
      "CAS stands for creativity, activity, and service.",
      "You pursue meaningful experiences outside class and reflect on how they shape your growth.",
      "CAS helps you maintain balance and connect the diploma experience to your community.",
      "CAS is for diploma students only, not AHS IB Merit Scholars or IB Course Candidates."
    ],
  },
];

const plannerCourses = courses.filter((course) => course.level !== "Core");
const coreCourses = courses.filter((course) => course.level === "Core");
const STORAGE_KEY = "ahs-ib-planner-v2";

const courseGrid = document.querySelector("#courseGrid");
const bankList = document.querySelector("#bankList");
const bankCount = document.querySelector("#bankCount");
const searchInput = document.querySelector("#courseSearch");
const checks = document.querySelector("#diplomaChecks");
const dropzones = [...document.querySelectorAll(".dropzone")];
const hlCounter = document.querySelector("#hlCounter");
const slCounter = document.querySelector("#slCounter");
const customCourseForm = document.querySelector("#customCourseForm");
const customCourseName = document.querySelector("#customCourseName");
const customCourseYear = document.querySelector("#customCourseYear");
const yearTabs = [...document.querySelectorAll("[data-show-year]")];

let plan = loadPlan();
let activeMobileYear = "11";

function tagClass(level) {
  if (level === "Core") return "core";
  if (level.includes("HL")) return "hl";
  return "sl";
}

function getCourse(courseId) {
  return plannerCourses.find((course) => course.id === courseId);
}

// HL classes and the two-year SL pathways sit in both 11th and 12th grade.
function isTwoYear(course) {
  return Boolean(course.twoYear || course.level.includes("HL"));
}

// "Group 2: Language Acquisition" -> ["Group 2", "Language acquisition"].
// The core has no number, so it's labelled "IB core".
// The address of each group on the page: #group-1 ... #group-6, #core.
function groupAnchor(groupName) {
  const match = groupName.match(/^Group (\d)/);
  return match ? `group-${match[1]}` : "core";
}

function groupParts(groupName) {
  if (!groupName.includes(":")) return ["IB core", groupName];
  const [number, name] = groupName.split(/:\s*/);
  return [number, name.charAt(0) + name.slice(1).toLowerCase()];
}

// Keeps "HL" or "SL" on the same line as the rest of a class name.
function keepLevel(title) {
  return title.replace(/ (HL|SL)$/, "&nbsp;$1");
}

// Custom course names are typed by the reader, so they're shown as text.
function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);
}

function selectedIds() {
  return new Set([...plan["11"], ...plan["12"]].filter((id) => !id.startsWith("custom-")));
}

function selectedIbCourses() {
  return [...selectedIds()].map(getCourse).filter(Boolean);
}

/* ---------- Course Catalog ---------- */

// Course groups the reader has shrunk, kept while switching filters.
const collapsedGroups = new Set();

if (courseGrid) {
  courseGrid.addEventListener("click", (event) => {
    const toggle = event.target.closest(".group-toggle");
    if (!toggle) return;
    const group = toggle.closest(".course-group");
    const open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(open));
    group.classList.toggle("is-collapsed", !open);
    group.querySelector(".course-group-body").inert = !open;
    if (open) collapsedGroups.delete(group.dataset.group);
    else collapsedGroups.add(group.dataset.group);
  });
}

// A row of links that jump straight to each subject group in the catalog.
const groupJump = document.querySelector("#groupJump");

function renderGroupJump(groupNames) {
  if (!groupJump) return;
  groupJump.innerHTML = groupNames
    .map((groupName) => {
      const [number, title] = groupParts(groupName);
      const label = groupName.includes(":") ? number.replace("Group ", "") : "";
      return `<a href="#${groupAnchor(groupName)}">${label ? `<span class="jump-number">${label}</span>` : ""}${title}</a>`;
    })
    .join("");
}

// Open a group if it was closed, so a jump never lands on a closed group.
function openGroup(anchor) {
  const group = document.getElementById(anchor);
  if (!group || !group.classList.contains("course-group") || !group.classList.contains("is-collapsed")) return;
  const toggle = group.querySelector(".group-toggle");
  if (toggle) toggle.click();
}

if (groupJump) {
  groupJump.addEventListener("click", (event) => {
    const link = event.target.closest("a[href^='#']");
    if (link) openGroup(link.hash.slice(1));
  });
}
window.addEventListener("hashchange", () => openGroup(window.location.hash.slice(1)));

function matchesFilter(course, filter) {
  if (filter === "all") return true;
  if (filter === "core") return course.level === "Core";
  return course.level.toLowerCase().includes(filter);
}

// An arrow pointing down; the stylesheet turns it up while the group is open.
const expandArrow = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" focusable="false"><path d="M12 4.5v15"/><path d="M5.5 13l6.5 6.5 6.5-6.5"/></svg>`;

function renderCatalog(filter = "all") {
  if (!courseGrid) return;

  const groupOrder = [
    "Group 1: Studies in Language and Literature",
    "Group 2: Language Acquisition",
    "Group 3: Individuals and Societies",
    "Group 4: Sciences",
    "Group 5: Mathematics",
    "Group 6: The Arts",
    "Core",
  ];
  const visible = courses.filter((course) => matchesFilter(course, filter));

  courseGrid.innerHTML = groupOrder
    .map((groupName) => {
      const groupCourses = visible.filter((course) => course.group === groupName);
      if (!groupCourses.length) return "";

      const subjectName = (course) => course.title.replace(/\s+(?:HL|SL)$/, "");
      const pairedSubjects = new Set(
        groupCourses
          .filter((course) => course.level === "HL")
          .map(subjectName)
          .filter((subject) => groupCourses.some((course) => course.level === "SL" && subjectName(course) === subject))
      );
      groupCourses.sort((a, b) => {
        const pairOrder = Number(pairedSubjects.has(subjectName(b))) - Number(pairedSubjects.has(subjectName(a)));
        if (pairOrder) return pairOrder;
        return subjectName(a).localeCompare(subjectName(b)) || a.level.localeCompare(b.level);
      });

      const open = !collapsedGroups.has(groupName);
      const bodyId = `group-${groupName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
      const [groupNumber, groupTitle] = groupParts(groupName);
      const spokenNumber = groupName.includes(":") ? `<span class="sr-only">${groupNumber}: </span>` : "";
      return `
        <section class="course-group${open ? "" : " is-collapsed"}" id="${groupAnchor(groupName)}" data-group="${groupName}">
          <div class="course-group-heading">
            <span class="group-number" aria-hidden="true">${groupNumber}</span>
            <div class="group-title">
              <h2><button class="group-toggle" type="button" aria-expanded="${open}" aria-controls="${bodyId}">${spokenNumber}${groupTitle}</button></h2>
              <div class="group-names-wrap">
                <div class="group-names-clip">
                  <ul class="group-names">${groupCourses.map((course) => `<li>${course.title}</li>`).join(" ")}</ul>
                </div>
              </div>
            </div>
            <span class="expand-arrow" aria-hidden="true">${expandArrow}</span>
          </div>
          <div class="course-group-body" id="${bodyId}"${open ? "" : " inert"}>
            <div class="course-stack">
              <div class="rows course-rows">
                ${groupCourses.map(courseRow).join("")}
              </div>
            </div>
          </div>
        </section>
      `;
    })
    .join("");

  renderGroupJump(groupOrder.filter((groupName) => visible.some((course) => course.group === groupName)));
}

function courseRow(course) {
  const meta = course.level === "Core" ? "Core" : `${course.level} · ${course.twoYear ? "2-year" : "1-year"}`;
  return `
    <div class="course-row">
      <h3>${keepLevel(course.title)} <small>${meta}</small></h3>
      <div class="course-text">
        ${course.details.map((detail) => `<p>${detail}</p>`).join("")}
        <div class="seq"><span>Assessments</span><ul>${course.assessments.map((item) => `<li>${item}</li>`).join("")}</ul></div>
      </div>
    </div>
  `;
}

/* ---------- Schedule Builder ---------- */

/* Search matches a class by its name, its group and level, its acronym
   ("IBMAISL" or "IBMAI" for IB Math Applications and Interpretation SL,
   built from the first letter of each word, skipping "and"), and any other
   name it goes by (aka). Spaces don't matter in an acronym, so "ib mai sl",
   "IBMAI" and "intro to stat" all work. */
const compact = (text) => text.toLowerCase().replace(/[^a-z0-9]/g, "");

function acronyms(title) {
  const words = title.split(/\s+/).filter((word) => word && word.toLowerCase() !== "and");
  const letters = words.map((word) => (/^(HL|SL)$/.test(word) ? "" : word === "IB" ? word : word[0])).join("");
  const level = words.find((word) => /^(HL|SL)$/.test(word)) || "";
  return [letters, letters + level];
}

const searchKeys = new Map();

function matchesSearch(course, query) {
  if (!query) return true;
  if (!searchKeys.has(course.id)) {
    const names = [course.title, ...(course.aka || [])];
    const words = [...names, course.group, course.level].join(" | ").toLowerCase();
    searchKeys.set(course.id, { words, acronyms: names.flatMap(acronyms).map(compact) });
  }
  const keys = searchKeys.get(course.id);
  const short = compact(query);
  return keys.words.includes(query) || (short !== "" && keys.acronyms.some((key) => key.includes(short)));
}

function renderBank() {
  if (!bankList || !searchInput) return;

  const query = searchInput.value.trim().toLowerCase();
  const selected = selectedIds();
  const available = plannerCourses.filter((course) => !selected.has(course.id) && matchesSearch(course, query));

  bankList.innerHTML = available.map(bankCard).join("");
  if (bankCount) bankCount.textContent = String(available.length);

  if (!available.length) {
    bankList.innerHTML = `<p class="empty-message">No matching unscheduled IB classes.</p>`;
  }
}

function bankCard(course) {
  const [groupNumber, groupTitle] = groupParts(course.group);
  return `
    <div class="bank-card" draggable="true" data-course-id="${course.id}">
      <div class="card-text">
        <strong>${keepLevel(course.title)}</strong>
        <span>${groupNumber} · ${groupTitle}</span>
      </div>
      <span class="card-level is-${tagClass(course.level)}">${course.level}</span>
      <div class="mobile-add-actions">
        <button type="button" data-add-course="${course.id}" data-add-year="11" aria-label="Add ${course.title} to 11th grade">Add to 11th</button>
        <button type="button" data-add-course="${course.id}" data-add-year="12" aria-label="Add ${course.title} to 12th grade">Add to 12th</button>
      </div>
    </div>
  `;
}

function scheduledCard(course) {
  const [groupNumber] = groupParts(course.group);
  const twoYear = isTwoYear(course);
  return `
    <div class="scheduled-card is-${tagClass(course.level)}${twoYear ? " is-two-year" : ""}" draggable="true" data-course-id="${course.id}">
      <strong>${keepLevel(course.title)}</strong>
      ${twoYear ? `<span class="card-years">Both years</span>` : ""}
      <span class="card-meta">${course.level} · ${groupNumber}</span>
    </div>
  `;
}

function customCard(item) {
  return `
    <div class="scheduled-card custom-scheduled" draggable="true" data-course-id="${item.id}">
      <strong>${escapeHtml(item.title)}</strong>
      <span class="card-meta">${item.type} · additional course</span>
    </div>
  `;
}

function renderSchedule() {
  if (!dropzones.length) return;

  dropzones.forEach((zone) => {
    const year = zone.dataset.year;
    const scheduled = plan[year]
      .map((id) => {
        if (id.startsWith("custom-")) return plan.custom.find((item) => item.id === id);
        return getCourse(id);
      })
      .filter(Boolean);
    // Two-year classes go first, in the order they were added, so each one
    // lines up with its twin in the other grade.
    const ordered = [
      ...scheduled.filter((item) => !item.type && isTwoYear(item)),
      ...scheduled.filter((item) => item.type || !isTwoYear(item)),
    ];

    zone.innerHTML = ordered.length
      ? ordered.map((item) => (item.type ? customCard(item) : scheduledCard(item))).join("")
      : `<p class="empty-message">Drop classes here</p>`;
  });

  updateMobileYearView();
  renderChecks();
  savePlan();
}

// The bank and both grades are re-drawn after every change, so their cards
// are handled here, once, instead of on each card.
function cardFromEvent(event) {
  const target = event.target instanceof Element ? event.target : event.target.parentElement;
  return target ? target.closest("[draggable='true']") : null;
}

[bankList, ...dropzones].filter(Boolean).forEach((container) => {
  container.addEventListener("dragstart", (event) => {
    const card = cardFromEvent(event);
    if (card) event.dataTransfer.setData("text/plain", card.dataset.courseId);
  });
});

// Double-click a scheduled class to take it out of the plan.
dropzones.forEach((zone) => {
  zone.addEventListener("dblclick", (event) => {
    const card = cardFromEvent(event);
    if (card) removeFromPlan(card.dataset.courseId);
  });
});

// "Add to 11th" / "Add to 12th" buttons in the bank (phones).
if (bankList) {
  bankList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-add-course]");
    if (!button) return;
    event.stopPropagation();
    activeMobileYear = button.dataset.addYear;
    addToPlan(button.dataset.addCourse, button.dataset.addYear);
  });
}

dropzones.forEach((zone) => {
  zone.addEventListener("dragover", (event) => {
    event.preventDefault();
    zone.classList.add("is-over");
  });

  zone.addEventListener("dragleave", () => zone.classList.remove("is-over"));

  zone.addEventListener("drop", (event) => {
    event.preventDefault();
    zone.classList.remove("is-over");
    addToPlan(event.dataTransfer.getData("text/plain"), zone.dataset.year);
  });
});

yearTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    activeMobileYear = tab.dataset.showYear;
    updateMobileYearView();
  });
});

function updateMobileYearView() {
  yearTabs.forEach((tab) => {
    const active = tab.dataset.showYear === activeMobileYear;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-pressed", String(active));
  });

  document.querySelectorAll(".grade-column").forEach((column) => {
    const zone = column.querySelector(".dropzone");
    if (!zone) return;
    column.classList.toggle("is-mobile-active", zone.dataset.year === activeMobileYear);
  });
}

if (bankList) {
  const bankDropTarget = bankList.closest(".course-bank");

  bankDropTarget.addEventListener("dragover", (event) => {
    event.preventDefault();
    bankDropTarget.classList.add("is-over");
  });

  bankDropTarget.addEventListener("dragleave", () => bankDropTarget.classList.remove("is-over"));

  bankDropTarget.addEventListener("drop", (event) => {
    event.preventDefault();
    bankDropTarget.classList.remove("is-over");
    removeFromPlan(event.dataTransfer.getData("text/plain"));
  });
}

function addToPlan(courseId, year) {
  if (courseId.startsWith("custom-")) {
    plan["11"] = plan["11"].filter((id) => id !== courseId);
    plan["12"] = plan["12"].filter((id) => id !== courseId);
    plan[year].push(courseId);
    renderSchedule();
    return;
  }

  const course = getCourse(courseId);
  if (!course) return;

  removeFromPlan(courseId, false);

  if (isTwoYear(course)) {
    plan["11"].push(courseId);
    plan["12"].push(courseId);
  } else {
    plan[year].push(courseId);
  }

  renderBank();
  renderSchedule();
}

function removeFromPlan(courseId, shouldRender = true) {
  plan["11"] = plan["11"].filter((id) => id !== courseId);
  plan["12"] = plan["12"].filter((id) => id !== courseId);
  if (courseId.startsWith("custom-")) {
    plan.custom = plan.custom.filter((item) => item.id !== courseId);
  }
  if (shouldRender) {
    renderBank();
    renderSchedule();
  }
}

function addCustomCourse(event) {
  event.preventDefault();
  const title = customCourseName.value.trim();
  const error = document.querySelector("#customCourseError");
  if (!title) {
    // Say what's missing right under the box, instead of a browser popup.
    if (error) error.hidden = false;
    customCourseName.setAttribute("aria-invalid", "true");
    customCourseName.focus();
    return;
  }
  if (error) error.hidden = true;
  customCourseName.removeAttribute("aria-invalid");

  const upperTitle = title.toUpperCase();
  const type = upperTitle.startsWith("AP ") ? "AP" : upperTitle.startsWith("CP ") ? "CP" : "Other";
  const id = `custom-${Date.now()}`;
  plan.custom.push({ id, title, type });
  plan[customCourseYear.value].push(id);
  customCourseName.value = "";
  renderSchedule();
}

function renderChecks() {
  if (!checks) return;

  const selected = selectedIbCourses();
  const groups = new Set(
    selected.flatMap((course) =>
      course.group.includes("Groups 3 & 4") ? ["Group 3", "Group 4"] : [course.group.slice(0, 7)]
    )
  );
  const hlCount = selected.filter((course) => course.level === "HL").length;
  const slCount = selected.filter((course) => course.level.includes("SL")).length;
  const customCount = plan.custom.length;
  const hasArts = selected.some((course) => course.group.includes("Group 6"));
  const hasMath = selected.some((course) => course.group.includes("Group 5"));
  const hasLanguage = selected.some((course) => course.group.includes("Group 1"));
  const hasSecondLanguage = selected.some((course) => course.group.includes("Group 2"));

  // A full diploma is 3 HL and 3 SL, or 4 HL and 2 SL.
  const hlTarget = hlCount >= 4 ? 4 : 3;
  const slTarget = 6 - hlTarget;
  if (hlCounter) hlCounter.textContent = `${Math.min(hlCount, hlTarget)}/${hlTarget}`;
  if (slCounter) slCounter.textContent = `${Math.min(slCount, slTarget)}/${slTarget}`;

  const items = [
    { ok: selected.length >= 6, title: "Six IB subjects", detail: `${selected.length}/6 IB subjects selected` },
    { ok: hlCount >= 3 && hlCount <= 4, title: "HL requirement", detail: hlCount > 4 ? `${hlCount} HL courses selected; the diploma counts 3 or 4` : `${hlCount}/${hlTarget} HL courses selected (3 or 4)` },
    { ok: slCount >= slTarget, title: "SL target", detail: `${slCount}/${slTarget} SL courses selected (${slTarget} with ${hlTarget} HL)` },
    { ok: hasLanguage && hasSecondLanguage && hasMath, title: "Required anchors", detail: "English, second language, and math are represented" },
    { ok: groups.has("Group 3") && groups.has("Group 4"), title: "Humanities and science", detail: "Individuals and Societies plus Science are represented" },
    { ok: hasArts || selected.length >= 6, title: "Arts or substitution", detail: hasArts ? "Arts course selected" : "Another IB subject can substitute for the arts group" },
    { ok: customCount > 0, title: "Open schedule space", detail: customCount ? `${customCount} AP, CP, or other course added` : "Add AP or CP courses if space remains" },
    { ok: true, title: "Core required", detail: coreCourses.map((course) => course.title).join(", ") },
  ];

  checks.innerHTML = items
    .map(
      (item) => `
        <div class="check ${item.ok ? "ok" : "warn"}">
          <span class="check-icon">${item.ok ? "OK" : `<span aria-hidden="true">!</span><span class="sr-only">To do</span>`}</span>
          <strong>${item.title}</strong>
          <span class="check-detail">${item.detail}</span>
        </div>
      `
    )
    .join("");
}

function savePlan() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(plan));
}

function normalizePlan(saved) {
  const base = { 11: [], 12: [], custom: [] };
  if (!saved || typeof saved !== "object") return base;
  return {
    11: Array.isArray(saved["11"]) ? saved["11"].filter((id) => id !== "chinese-hl") : [],
    12: Array.isArray(saved["12"]) ? saved["12"].filter((id) => id !== "chinese-hl") : [],
    custom: Array.isArray(saved.custom) ? saved.custom : [],
  };
}

function loadPlan() {
  try {
    return normalizePlan(JSON.parse(localStorage.getItem(STORAGE_KEY)));
  } catch {
    return normalizePlan();
  }
}

// Filter pills: each shows how many catalog entries it matches.
document.querySelectorAll("[data-filter]").forEach((button) => {
  const count = button.querySelector(".chip-count");
  if (count) count.textContent = String(courses.filter((course) => matchesFilter(course, button.dataset.filter)).length);

  button.addEventListener("click", () => {
    document.querySelectorAll("[data-filter]").forEach((item) => {
      item.classList.toggle("is-active", item === button);
      item.setAttribute("aria-pressed", String(item === button));
    });
    renderCatalog(button.dataset.filter);
    // Keep the address in step with the filter, so a copied link opens the
    // same view (and "All" doesn't keep an old ?level=hl).
    const url = new URL(window.location.href);
    if (button.dataset.filter === "all") url.searchParams.delete("level");
    else url.searchParams.set("level", button.dataset.filter);
    history.replaceState(null, "", url);
  });
});

if (searchInput) searchInput.addEventListener("input", renderBank);
if (customCourseForm) customCourseForm.addEventListener("submit", addCustomCourse);
if (customCourseName) {
  customCourseName.addEventListener("input", () => {
    const error = document.querySelector("#customCourseError");
    if (error && customCourseName.value.trim()) {
      error.hidden = true;
      customCourseName.removeAttribute("aria-invalid");
    }
  });
}

const resetPlanButton = document.querySelector("#resetPlan");
if (resetPlanButton) {
  resetPlanButton.addEventListener("click", async () => {
    // The plan is saved in the browser, so clearing it can't be undone. Ask
    // first, in the site's own popup (siteDialog, navigation.js).
    const hasPlan = plan["11"].length || plan["12"].length || plan.custom.length;
    if (hasPlan) {
      const ok = await window.siteDialog.confirm({
        title: "Clear your whole plan?",
        message: "Every class in 11th and 12th grade will be removed. This can't be undone.",
        confirmLabel: "Clear plan",
        cancelLabel: "Keep my plan",
      });
      if (!ok) return;
    }
    plan = { 11: [], 12: [], custom: [] };
    renderBank();
    renderSchedule();
  });
}

const printPlanButton = document.querySelector("#printPlan");
if (printPlanButton) printPlanButton.addEventListener("click", () => window.print());

renderCatalog();

// Open the catalog with a filter already selected, e.g. courses/index.html?level=hl
// (used by the HL and SL cards on the homepage).
const requestedLevel = new URLSearchParams(window.location.search).get("level");
if (requestedLevel) {
  const levelButton = document.querySelector(`[data-filter="${CSS.escape(requestedLevel.toLowerCase())}"]`);
  if (levelButton) levelButton.click();
}
if (courseGrid && window.location.hash) {
  const anchor = window.location.hash.slice(1);
  openGroup(anchor);
  const target = document.getElementById(anchor);
  if (target) {
    // The catalog is built by this script and the font loads late, so the
    // spot moves after the browser's own jump. Land on it again once the
    // page settles, unless you've already started scrolling.
    let moved = false;
    ["wheel", "touchstart", "keydown"].forEach((type) => window.addEventListener(type, () => { moved = true; }, { once: true, passive: true }));
    const land = () => { if (!moved) target.scrollIntoView(); };
    requestAnimationFrame(land);
    if (document.fonts) document.fonts.ready.then(land);
    window.addEventListener("load", land, { once: true });
  }
}
renderBank();
renderSchedule();
