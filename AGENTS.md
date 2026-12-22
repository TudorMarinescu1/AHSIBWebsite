# AHS IB Website: style guide and conventions

Read this before changing anything on the site, by hand or with an AI coding tool. New pages and UI changes should look and behave like the rest of the site. If a change needs a pattern that isn't here, add it here in the same pull request.

## The site in one paragraph

A static website (plain HTML, CSS and JavaScript, no build step) for the Agoura High School IB Program, served by GitHub Pages from `main`. Its readers are AHS students (mostly 9th to 12th graders planning IB), their families, and staff. Every page should help someone plan, understand a requirement, or find a person to ask.

## Files

- One folder per page, each with `index.html` and its own CSS (for example `diploma/index.html` and `diploma/diploma.css`). The root `index.html` is the homepage (its CSS and script are in `home/`), so `agouraib.com` opens on it directly; `home/index.html` only sends old links there. Link to the homepage as `../` (`./` from the root), and other pages by folder (for example `../diploma/`), never by an explicit `index.html`. Old index.html links still load; shared navigation normalizes them without losing their query or fragment. `404.html` is the not-found page.
- The menu has four groups: Home (About IB at AHS, For Families, For Students, FAQ), Pathways (IB Diploma, AHS IB Merit Scholar, IB Course Candidate), Courses (Course Catalog, Schedule Builder, Exams) and IB Experiences (Alumni, University Admissions, IB Student Board). A new page goes in the menu on every page; the phone menu is built from the same HTML.
- Shared by every page: `styles.css` (design tokens, type, top bar, footer, shared components), `navigation.css` and `navigation.js` (menus, phone menu, footer reveal, mouse-wheel bounce), `site.js` (the top bar's size and scroll behavior on every page except the homepage), `motion.js` (headlines that rise into place, scoreboard numbers, giant words that follow the mouse, and the gold wipe between pages; see Motion below), `search.css` and `search.js` (the site search; see Search below).
- Page scripts: `home/home.js` (photo slideshow, homepage top bar, the numbers over the stadium photo, the stadium photo's layers and the newest class), `app.js` (Course Catalog and Schedule Builder, including all course data; the Schedule Builder search also finds each class by its acronym, like IBMAISL, and by any other name in its `aka` list, like IB Precalculus; a class can also have a short `note` shown on its card, `onlyYear` if it's only open to one grade, like English SL, and `earlyStart` if its first year can be in 10th grade, like Spanish SL; every change to a plan goes through `savePlan`, which keeps the steps for Undo and Redo), `faq/faq.js` (the FAQ), `student-board/student-board.js` (the board roster), `university-admissions/commitments.js` and `class-list.js` (the globes, the row of classes you swipe through, and the college lists).
- `content-sheet.js` reads the "AHS IB Website – Content" Google Sheet for the pages that use it (FAQ, Student Board, homepage, University Admissions). The sheet has one tab for each kind of content: FAQ (gid 0), Student Board (gid 2), Colleges (gid 3: Class, College, Students), College list (gid 5: each college's name and website, which the Colleges tab's dropdown picks from), and Dates (coming soon) (gid 4, not on the site yet). Each tab is a Google Sheets table with dropdowns, and the Colleges tab has one row group per class that editors can fold up. Its "How to edit" tab explains each one to editors.
- `alumni/alumni.js` fills in the totals on the Alumni page from the same sheet.
- `assets/`: logo, favicons, share image, photos. `favicon.ico` and `site.webmanifest` sit at the root.
- Search indexing: `sitemap.xml` lists the public content pages using `https://agouraib.com/<page>/`, matching each page's canonical URL and social URL. Add or remove entries when pages change; the homepage is just `https://agouraib.com/`; omit `home/` (it only forwards) and the noindex 404 page. `robots.txt` points crawlers to the sitemap.
- Search engines and AI tools often read only a page's HTML, so the Course Catalog and University Admissions have a copy of their lists written into the page (between the "list copy" comments), which the scripts replace. After changing the classes in `app.js` or the colleges in `commitments.js`, run `node tools/write-lists.js` to update the copies; never edit them by hand.
- The homepage's structured data (`application/ld+json` in `index.html`) names the site, the program and the school for search engines. Keep its address, email and links the same as the footer's.
- Photos live in `assets/photos/` and are loaded from there. Don't hotlink images from other websites: they can disappear, change, or be someone else's copyrighted photo. Use photos the school or a student owns and has said the site can use.
- `university-admissions/commitments.js` and `commitments.css` use CRLF (Windows) line endings. Keep them that way.

## Design language

The look follows award-winning school websites (VCUarts, a 2025 Webby winner, and Wellington College): one font with character used very large, solid blocks of the school's colors, big typographic lists instead of grids of cards, thin rules instead of boxes, and real photos, names and numbers instead of generic copy.

### Tokens (in `styles.css`)

| Token | Value | Use |
|---|---|---|
| `--ink` | `#0d0d12` | Text, rules, the footer, the page background behind everything |
| `--blue` (also `--navy`) | `#0b1aa0` | Royal blue blocks, the phone menu, big numbers, links in lists |
| `--gold` | `#ffc72c` | Charger gold blocks, the "you are here" line, primary buttons |
| `--gold-deep` | `#f09a00` | Only the highlighter behind links on gold blocks |
| `--muted` | `#5b5b66` | Secondary text |
| `--line` | `#d6d6de` | Thin rules between rows |
| `--font` | Schibsted Grotesk | The only font. Loaded from Google Fonts on every page (`wght@400..900`) |

Pages are plain white. Never use a cream or beige background, gradients as decoration, soft drop shadows, glows, or rounded cards.

### Type

- Headings are weight 800 with tight letter spacing; `h1` is huge (up to 6rem) and set with `clamp()` so it scales down on phones.
- Big statement sentences are weight 500 at 1.7 to 3.1rem.
- Headings and big sentences use `text-wrap: balance` (already global), so no heading ends on a single word.
- Sentence case for every heading, button and link ("Diploma requirements", not "Diploma Requirements"). Page names in the menu and breadcrumbs keep their title case.

### Page structure

Every page except the homepage has the same frame:

```html
<a class="skip-link" href="#main">Skip to main content</a>
<header class="site-header">…same on every page…</header>
<main id="main" tabindex="-1">
  <section class="page-hero">
    <p class="crumb">Courses › <b>Exams</b></p>
    <h1>Exams, assessment, and college credit</h1>
    <p class="lead">One or two plain sentences about the page.</p>
  </section>
  …sections…
</main>
<footer class="site-footer">…same on every page…</footer>
```

- The breadcrumb names the page's menu group, then the page. Only pages in the Home menu (For Families, For Students, FAQ) start with a "Home" link: `<a href="../">Home</a> › <b>FAQ</b>`.
- Keep the class `page-hero` on the intro: `site.js` uses it to leave room for the top bar.
- Copy the header and footer from an existing page. They are identical everywhere except the menu item marked `is-active`. The magnifier at the end of the header slides out the site search.
- One `<h1>` per page, and headings in order.

### Shared components (`styles.css`)

Use these before writing new CSS. Each one has a comment in `styles.css`.

- `section.section` adds standard spacing that lines up with the top bar. Add `ruled` for a black rule on top.
- `.statement` is one big sentence. Put links inside it as `<a class="pill" href="…">Text</a>` (or `pill pill--gold`).
- When a sentence already names the page it points to (the Course Catalog, the IB Student Board, Todd Shipley's email), link those words instead of adding a pill or button after the sentence. Keep buttons for actions (Build a schedule, Print) and for a link that stands alone on its own line.
- `.split` puts the heading on the left and the content on the right. Use `.prose p` (and `p.big`) for text.
- `.rows > div` gives a row heading on the left and text on the right, with rules between.
- `.cols` (with `style="--n: 3"`) makes columns separated by thin rules. `.huge` sets a giant word or number.
- `.block.gold`, `.block.blue` and `.block.ink` are solid color blocks. `.pair` puts two side by side. `.band` and `.band.blue` color a whole section.
- `.biglist` is a giant list of links on blue (`.biglist.ink` on black). Use it instead of grids of link cards.
- `table.t` is a ruled table. Give each `<td>` a `data-label` so it stacks readably on phones.
- `.steps` (with `--n`) is for things in order (grades, seasons), with a big `.num` each.
- `.button`, `.button.primary` (gold), `.button.secondary` and `.button.danger` (red, only for clearing or deleting) are buttons. `.visually-hidden` is for text only screen readers should read.
- Icons have square ends and sharp corners where they can (the Diploma checks: a white check in a green circle for done, a ! in a gold circle for to do, a + in an outlined circle for something the plan doesn't track). An icon with no words next to it needs an `aria-label`.
- **Popups: never use the browser's own `alert()`, `confirm()` or `prompt()`, or a form's built-in "Please fill out this field" bubble.** Use the site's popup from `navigation.js`: `if (await siteDialog.confirm({ title, message, confirmLabel, cancelLabel })) { … }` (add `danger: true` for a red button when it clears something, or `siteDialog.alert({ title, message })`). It has no box: the page fades back to white and only the question, in big type, and its buttons are left (`.site-dialog` in `styles.css`). For form mistakes, add `novalidate` to the form and show a `.field-error` line under the field (set `aria-invalid="true"` on the field and `role="alert"` on the message).
- **Dropdowns and other form controls: never show the browser's built-in look.** Write a plain `<select>` with an `aria-label` or `<label>`; `navigation.js` swaps it for the site's own dropdown (`.site-select` in `styles.css`): bold text with an arrow and a line under it, opening a white list with a black border, gold for the option you're on and a check on the chosen one. The `<select>` stays hidden in the page, so scripts read `.value` and listen for `change` as usual; if a script sets the value itself, it should fire `change` so the dropdown shows it.

### Search (`search.js`, `search.css`)

The magnifier at the end of the top bar, or Cmd+K (Ctrl+K), slides out a search line: beside the menu on wide screens (1200px and up), across the whole bar on smaller ones. It looks like the site's dropdowns: bold text with a line under it, and results that drop down in a white list with a black border, gold for the one you're on. Each result is a name with one line from the page that answers. Escape, the ×, or a click anywhere else puts it away. Keep it that simple: no icons or sections in the list.

- **Most things are found on their own.** The first time search opens, it reads the pages' headings, the FAQ, the board, the class list in `app.js` and the college lists, then the Content sheet, so a new question, person, class or college needs no change here.
- **Add these by hand in `search.js`:** a new page (`PAGES`), another word people might type for something (`SYNONYMS`, or the words beside a page or place), and a link that isn't a page or a heading, like a form (`places`). The addresses of the forms, Instagram and the school's website come from the footer.
- **Addresses.** `#q-…` (a question), `#person-…`, `#college-ucla.edu`, `#class-2024` (a graduating class) and `#s-…` (a heading without an id) are looked up by `search.js`, so they only work on pages that load it. `#class-film-hl` is a real id in the Course Catalog.
- The Course Catalog has its own "Find a class" line beside the filters (`app.js`). It finds classes the way the Schedule Builder's search does.

### Motion (`motion.js` and the "Motion" part of `styles.css`)

Motion is short and shows something real (a number, a word, which class is on show). It's off with reduced motion, and the page reads fine without it.

- **Headlines that set themselves.** Each page's `<h1>` rises into place word by word as the page opens, then the sentence under it fades in. A one-line script in every page's `<head>` adds the `heading-rise` class to `<html>` so the heading waits hidden; copy it into a new page, right after the `styles.css` link. If `motion.js` doesn't run, the heading shows anyway after 1.5 seconds.
- **Scoreboard numbers.** Add `data-scoreboard` to a big number (`<strong data-scoreboard>239</strong>`) and its digits roll into place when it reaches the screen. If a script or the Content sheet changes the number later, it rolls to the new one. Screen readers always read the plain number.
- **Words follow the pointer.** Every `.huge` word that is plain text (TOK, HL, Juniors) and every big term in a pathway's formula row (`.formula .eq b`: 3–4 HL, Any, 3 of 6) grows letter by letter as the mouse comes near, and goes back to its normal size as it leaves. It never gets smaller than normal. Only with a mouse or trackpad.
- **Layers at different speeds.** The stadium photo on the homepage and its gold and blue blocks move at slightly different speeds as you scroll past (`home.js`, `home.css`). Off on phones.
- **Gold wipe.** Going from the site menu to a page in a different menu group (Pathways to Courses, say) wipes the old page away over a sheet of gold. Within one group (IB Diploma to IB Course Candidate) the page just loads. Other links load the page normally. It uses the browser's page-to-page transitions (`@view-transition`), so browsers without them just load the page.
- **The globes.** University Admissions wraps a realistic map of Earth onto the globes in `commitments.js`: `university-admissions/earth.svg`, simplified from Natural Earth's public-domain maps, for the globes as they normally are, and `earth-detailed.svg`, from Natural Earth's 1:50m maps with every coastline, island and large lake, for the grown globe (below), fetched only when it's first needed. They're bright green land on a blue ocean, not the school's blue and gold, in flat colors with one hard-edged shadow (no soft shading), with thin, light orbits on a pale gray background: keep them that way. Pointing at a logo grows it, darkens its outline and its ring, and slows its orbit to a stop. Lines get darker on hover, never thicker. Clicking a logo scrolls down to that college's row in the list under the globes, where its logo grows for a moment (`class-list.js`). On screens at least 1024px wide with a mouse or trackpad, clicking the big globe (or pressing Enter on it) grows it over the rings, draws it at full sharpness and turns it to face that class's colleges, with each college's logo standing just above its spot. Logos never move against the globe or each other (nudging them apart made them shake and rearrange): where they overlap, the one nearer you is on top and that changes as the globe turns, but two at almost the same distance (like UCLA and UC Berkeley) only swap once one is clearly nearer (`DEPTH_GAP`), so they don't flicker, and pointing at one brings it to the front with a gold outline, without growing. Pointing picks the logo whose center is closest, so where logos overlap the shared part is split between them (half each for two) and even a mostly covered one can be reached. As the globe turns they go round its edge and behind it rather than fading. Pointing at or tapping a logo names it. While it's big, it starts straight up (north at the top); dragging sideways spins it on its own axis like a desk globe, and up and down leans the axis toward or away from you, up to 23.5° (as far as Earth's leans). Clicking off the logos or Escape puts it back. On phones and tablets the pin view is off, but the normal globe and rings still work. The touch-screen globe is sized by width so it does not shrink when browser controls appear. Each college's latitude and longitude is in `places` in `commitments.js`, so a college the Content sheet adds needs a line there too, or it gets no pin. You can drag the middle globe to spin it any way, or a ring to swing it around: let go while moving and it keeps going, then settles back into its normal spin (after a moment, pointing at a logo on a thrown ring catches it). With reduced motion on, dragging works but nothing keeps going.
- **Swipe through the classes.** On University Admissions, a row of class blocks under the globes scrolls sideways (swipe, drag, or the arrow keys) and picking one shows it in the globes (`class-list.js`).

### Things that make a site look AI-made or template-made, so don't use them

- Small all-caps labels above headings ("WHY IB AT AHS").
- Grids of identical cards with shadows and an icon on top, or cards numbered 01, 02, 03 when the order doesn't matter.
- A colored stripe on one edge of a box.
- One word of a heading in a different color, or gradient text.
- Emoji as decoration, or icons in colored circles.
- Generic copy that would fit any school ("A challenging program with a clear purpose"). Write what's true at AHS, with real names, numbers and dates.

### Writing

- Plain, specific sentences. Short paragraphs.
- Talk to the reader as "you" ("You take six subjects"), not "students" ("Students take six subjects"). On For Families, it's "your student". Use "students" only when it means a group the reader may not be in ("The core is for diploma students only").
- Be concise. Cut any word the sentence still works without, and say each thing once:

| Instead of | Write |
|---|---|
| in order to take IB | for IB |
| discuss with your counselor about whether | ask your counselor whether |
| updates on news and events regarding IB | IB news and events |
| a schedule you can actually live with | a schedule you can live with |
| rather than simply recall | rather than recall |
| at a quicker pace than Film HL does | at a quicker pace than Film HL |
| broad, not narrowly specialized | broad |

  Watch for "actually", "simply", "really", "in order to", "regarding", a second sentence that repeats the first, and a table cell that repeats its neighbor.
- American English, even where the IB uses British spelling: "program", not "programme"; "advisor", not "adviser". Keep the IB's spelling only in the title of a source or a link to it.
- Use the same words for the same thing:
  - The six parts of the diploma are "subject groups", not "subject areas" or "academic areas".
  - CAS spelled out is "creativity, activity, and service", in lower case inside a sentence.
  - The Extended Essay is "up to 4,000 words", not "4,000 words".
  - A full diploma is always three HL and three SL, or four HL and two SL. Don't give only one of the two.
- Settled facts the site used to get wrong or leave out: every IB class is weighted; Chinese Ab Initio is for years 3 and 4; Film SL requires Film 1 and Film 2, and Film HL doesn't; English SL is for seniors only.
- Exam fees and the October deadline are on Exams, AHS IB Merit Scholar and IB Course Candidate. Change all three together.
- That SL exams don't earn credit at the UCs or most other colleges is said on Exams, the FAQ and For Families only. Other pages link to Exams instead of repeating it.
- No em dashes; use a comma, colon, period or parentheses.
- Never invent facts, names, dates, quotes or numbers. If something is unknown, leave it out or ask.
- When a page mentions another page's topic (exam registration, the Schedule Builder, Theory of Knowledge), link to that page. Link the first mention in each section, not every one, and never inside a heading that is already a link or a big number. Where IB words point:

| Word | Link to |
|---|---|
| IB Diploma, full diploma | `diploma/` |
| IB Course Candidate, course candidates | `certificate/` |
| AHS IB Merit Scholar | `merit-scholar/` |
| Theory of Knowledge, TOK / Extended Essay, EE / CAS / the core | `diploma/#tok`, `#ee`, `#cas`, `#core` |
| Higher Level and Standard Level, HL and SL | `courses/#hl-sl` |
| Internal assessment, IA | `exams/#ia` |
| Exam registration | `exams/#register` |
| Your counselor, counselors | the AHS Counseling site, `https://sites.google.com/lvusd.org/ahscounseling/home` (new tab) |
| A subject group (Group 4, Sciences) | `courses/#group-4` (`#group-1` to `#group-6`, `#core`) |

- The FAQ's answers come from the FAQ tab of the "AHS IB Website – Content" Google Sheet, so add links there, not in `faq/index.html` (that copy only shows if the sheet can't load). In the sheet, select the words and press Cmd+K (Ctrl+K) to link them, using the full address; a link to the live site (`https://agouraib.com/diploma/#tok`) becomes a link to the local page. Typed `[text](address)` links also work. The sheet's "How to edit" tab explains the rest.

## Behavior that's easy to break

- **Top bar.** On every page but the homepage it's `position: sticky` with a negative bottom margin (`--header-live`, set by `site.js`), so the page starts behind it and it moves with the page when you bounce past the top. `site.js` slides it away at 1/3 of the scroll speed on desktop and pins it on phones. On the homepage it's fixed and see-through over the photo (`home.css`, `home.js`).
- **Menus.** Desktop dropdowns open on hover (mouse) or focus (keyboard) as a second row of links under the top bar: white with a black line under it on most pages, and see-through (white links, no background) over the homepage photo. `navigation.js` lines the links up under the menu name. Clicking a menu name with a mouse goes to its first page. Phones get a full-screen blue menu with every page on one screen, in the same big, heavy names as the blue lists, with a thin rule between menu groups, each group's name faded above its pages, and the page you're on in gold. The top bar stays in place and turns blue. Its type follows the screen's height so everything fits: if you add a page, check it still does.
- **Footer reveal.** With a mouse or trackpad on a wide screen, the footer is fixed behind the page and uncovered as you reach the end (`footer-reveal` class, set in `navigation.js`). It's off on phones and tablets, because their toolbars resize the screen mid-scroll.
- **Bounce.** The page background is `--ink`, so the browser's rubber-band bounce shows dark at both ends. `navigation.js` adds a matching bounce for mouse wheels, which browsers don't bounce on their own.
- **Homepage photo on phones.** `home.js` locks its height when the page loads, so in-app browsers don't make it grow as their toolbars hide.
- **Reduced motion.** Every animation must stop when the device asks for reduced motion. CSS handles this globally in `styles.css`; scripts check `matchMedia('(prefers-reduced-motion: reduce)')`. The headline, scoreboard, layers, words that follow the pointer and gold wipe all check it too.
- **Links.** On the homepage, links to other pages open in a new tab (the site owner's choice), except the For students and For families blocks, which open in the same tab. Elsewhere, links to pages on this site open in the same tab. Links to other websites always open in a new tab with `rel="noopener noreferrer"`; a small icon is added automatically. Every underlined link (in sentences, lists, headings and the footer) gets a gold highlighter behind it on hover and keyboard focus, or a deeper gold one (`--gold-deep`) on blocks that are already gold (`--highlight`; `styles.css`, right after the `a` rule). Keep the highlighter at 84% of the line's height: any taller and it covers the bottoms of letters on the line above in big headings. Links that aren't underlined (buttons, pills, big lists) keep their own hover.
- **Course Catalog links.** Each subject group has an id (`#group-1` to `#group-6`, and `#core`), and the row of group links under the filters jumps to them. A link with one of those ids opens that group if it's collapsed, so links from other pages land on the classes, not a closed heading. Every class starts closed down to its name and opens when you click it (`courseRow` in `app.js`). A link to one class (`#class-film-hl`), and a catalog search that finds only one class, open that class.
- **Content sheet.** `content-sheet.js` reads each tab's CSV export (`export?format=csv`, by gid), which has every row even when a class is folded up in the sheet, and adds the Cmd+K links from the sheet's web view (`htmlview`, by gid), which drops folded rows. If the CSV fails it uses the web view alone, then Google's chart-data address (`gviz`, by tab name), which drops links. It rejects a tab without the headings the page needs, because the web view shows the first tab when a gid doesn't exist. All three only work while the sheet is shared as "Anyone with the link can view", so it must stay that way. If the sheet can't be read, each page quietly keeps the copy written into it (the FAQ and roster in `index.html`, the class lists and college websites in `commitments.js`, the homepage numbers in `index.html`), so keep those copies close to the sheet.
- **What search reads.** `search.js` reads the class list out of `app.js` (everything above the comment before `plannerCourses`) and the college lists out of `commitments.js` (everything above `emblems`). Keep both lists first in their files.
- **Saved data.** The Schedule Builder saves plans in `localStorage` under `ahs-ib-planner-v2`. Don't rename the key, or everyone's saved plan disappears.

## Caching

Browsers keep old CSS and JS files. When you change a CSS or JS file, bump the `?v=` on every `<link>` or `<script>` that loads it (for example `styles.css?v=revamp-4` to `?v=revamp-5`).

## Before you open a pull request

1. Check every page you touched at about 375px (phone), 900px (tablet) and 1280px (desktop) wide. Nothing should scroll sideways, overlap, or leave a heading ending on one word.
2. Use it: hover and click the menus, tab through with the keyboard (focus must stay visible), and try anything interactive.
3. Turn on reduced motion in your device settings and make sure nothing moves.
4. Check the browser console for errors.
5. Keep pull requests focused; split big changes into a few PRs so each is easy to review.
