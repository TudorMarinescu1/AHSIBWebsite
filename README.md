# Agoura High School IB Website

A student-maintained website for the International Baccalaureate (IB) program at Agoura High School. It helps students and families explore the program, choose courses, plan schedules, and learn about IB graduates and the Student Board.

**Live site:** [agouraib.com](https://agouraib.com/)

## Run locally

The site uses plain HTML, CSS, and JavaScript. No package installation or build step is required for the website itself. Install Python 3 to run a local web server.

From the repository root (the folder containing `index.html`), run:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Open [http://127.0.0.1:8000/](http://127.0.0.1:8000/) in your browser. Stop the server with Ctrl+C. Use the local server rather than opening the HTML files directly, since search and other features fetch content over HTTP.

## What's included

- Program overview, student and family resources, and FAQ.
- IB Diploma, AHS IB Merit Scholar, and IB Course Candidate pathways.
- Searchable course catalog and an interactive schedule builder with 11th- and 12th-grade planning, course checks, undo/redo, custom AP/CP courses, local saving, and printing.
- Exam registration, assessment, and college-credit information.
- Alumni and university commitments, including interactive globes, graduating-class lists, and historical college-ranking statistics.
- IB Student Board roster and site-wide search.
- Responsive navigation, keyboard accessibility, and reduced-motion support.

## Repository layout

| File or folder | Purpose |
| --- | --- |
| `index.html`, `home/` | Homepage, its styles and scripts, and the legacy homepage redirect |
| `students/`, `families/`, `faq/` | Getting started and common questions |
| `diploma/`, `merit-scholar/`, `certificate/` | IB pathways and requirements |
| `courses/`, `planner/`, `exams/` | Course catalog, schedule builder, and exam information |
| `alumni/`, `university-admissions/`, `student-board/` | Student experiences and graduate destinations |
| `app.js` | Course data, catalog behavior, and schedule builder |
| `content-sheet.js` | Live Google Sheets content loader |
| `styles.css`, `navigation.css`, `navigation.js`, `site.js`, `motion.js`, `search.css`, `search.js` | Shared styling, navigation, accessibility, motion, and search |
| `assets/` | Logos, favicons, photos, and other shared assets |
| `tools/write-lists.js` | Generates static copies of course and college lists for search indexing |
| `sitemap.xml`, `robots.txt`, `CNAME` | Search discovery and the custom domain |
| `404.html` | Custom not-found page |

Each content page has an `index.html` file in its own directory, but public links use clean URLs such as `/diploma/`. The old explicit `index.html` links remain valid.

## Updating content

The FAQ, Student Board roster, and college commitments read from the AHS IB Website Content Google Sheet. The homepage, Alumni, and University Admissions statistics use that data too. These edits normally appear without a new GitHub commit or deployment. The site retains built-in backup content if the sheet can't load; keep the backups in sync when appropriate.

Course catalog and schedule builder rules are maintained in `app.js`. After changing course data or the backup college lists in `university-admissions/commitments.js`, run the following with Node.js installed:

```sh
node tools/write-lists.js
node tools/write-lists.js --check
```

Only publish information intended for public viewing. Never put private student data or credentials in this repository or in the public content sheet.

## Contributing

Read [AGENTS.md](AGENTS.md) before editing. It contains the site's design language, content conventions, accessibility requirements, and testing checklist.

1. Branch from the latest `main`.
2. Make focused changes and update the cache version on any changed CSS or JavaScript references.
3. Preview the affected pages on phones, tablets, and desktops, and check keyboard use, reduced motion, links, and the browser console.
4. Open a pull request into `main`. Merge after review and remove the branch when it is no longer needed.

## Publishing

GitHub Pages publishes the static site from `main` at [agouraib.com](https://agouraib.com/). When a pull request is merged, GitHub Pages builds and deploys the new version automatically. Check the deployment under the repository's Actions tab. Routine content changes do not require a GitHub Release or domain configuration changes.

Keep the root `CNAME` file intact. If you add or move a public page, update its canonical URL, social metadata, navigation, and `sitemap.xml` to match.
