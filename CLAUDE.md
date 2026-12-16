# CLAUDE.md — Project Context for Coding Agents

Read this whole file before making any change. It is the working specification for this repository.
It condenses the course brief (ACCY 593 portfolio assignment, 250 pts, due **Thu 12/17/2026 11:59 PM Central**)
and the owner's facts. Where something is not written here, **ask the owner; do not invent it.**

---

## 1. Project rules

- **Owner:** Tzu-Jui (Ray) Huang. Individual project.
- **Stack:** plain HTML / CSS / vanilla JS. No build step, no framework, no npm dependencies.
- **Host:** GitHub Pages, branch `main`, folder `/ (root)`.
- **Live URL:** `https://ray000629-png.github.io/Tzu-Jui-Huang-Portfolio/`
  The site lives under the subpath `/Tzu-Jui-Huang-Portfolio/`, so **every URL must be relative** (`css/site.css`, `../css/site.css`), never root-absolute (`/css/site.css`).
- **Deadline rule:** after 2026-12-17 23:59 Central, and until grades are released, do **not** commit to, push to, or merge into `main`. Use a `post-deadline` branch.
- **Commits:** one logical change per commit, descriptive message (`Add mobile nav menu`, `Build CAHSR project page`). Never one giant commit.
- **Log:** append an entry to `AGENT_LOG.md` every session (date, tool, model, what was asked, what changed).
- **End of every session:** run `python3 scripts/check_site.py`, check 390 px and 1440 px with Playwright, list every changed file.

## 2. Site structure

```
index.html                 Home: hero (with the "Say hello" pop-up), short intro, Selected work, My story, Beyond work, contact
about.html                 About: portrait, intro, education, skills, languages, awards, outside work, contact
work/<slug>.html           One project page per work item (template in section 7)
photography.html           Photo portfolio: horizon strip, daylight → last light → after dark
life-in-the-us.html        "My story": title and short warm intro, "The route so far" beside them (Taiwan → San José → Champaign), then photos
music.html                 Piano recording (video + poster)
home-cooking.html          Home cooking: title and short warm intro, an "On the menu" card beside them linking to each row, then "one long table" photo rows
css/site.css               All styles; design tokens at the top
js/site.js                 Mobile nav, photo lightbox, SF explorer, path timeline, "Say hello" pop-up
assets/img/<slug>/         Optimized images per page (EXIF stripped)
assets/docs/<slug>/        PDFs linked as extras
assets/favicon.svg         "RH" monogram
scripts/check_site.py      Link / image / placeholder checker
AGENT_LOG.md               Session log (required by the syllabus)
```

**Navigation:** link only to pages that exist. Main menu: Home · Work (`index.html#work`) · My story (`index.html#story`) · Beyond work (`index.html#beyond`) · About. Life in the US is the owner's story, kept apart from the hobbies (owner, 12/16): it marks My story as current and has no sub-nav. Photography, Home cooking and Music carry a "Beyond work" sub-nav (`subnav()` in the generator) and mark Beyond work as current.

**Say hello pop-up** (owner, 12/16): the hero's "Say hello" button opens a small card that greets in the owner's four languages (Hello · 你好 · Lí hó · こんにちは), cycling unless reduced motion is set, with language chips, Email and LinkedIn buttons and a link to the contact section. Esc, the close button or a click outside closes it. Without JavaScript the button is a link to `#contact`.
Header and footer markup must be identical on every page (only relative-path prefixes differ under `work/`).

## 3. Contact (the only contact info allowed on the site)

- Personal email: `ray000629@gmail.com`
- School email: `tzujuih2@illinois.edu`
- GitHub: `https://github.com/ray000629-png`
- LinkedIn: `https://www.linkedin.com/in/tzu-jui-huang/`
- **Never** add a phone number, home address, or a resume file.

## 4. Quality rules (rubric: polish 80 pts, accuracy 20 pts)

- No placeholder or agent-leftover text. The checker flags this pattern (case-insensitive):
  `lorem ipsum | \bTODO\b | \bTBD\b | \bFIXME\b | placeholder | coming soon | \[your | example\.com | as an ai | here's your | here is your | i've updated | i have updated | <PASTE | <NAMES`
- Tables that scroll sideways sit in a `.table-wrap` with `tabindex="0"`, `role="region"` and the caption as its label (added by `page()` in the generator).
- No broken internal links, images, or `#anchors`. Every `<img>` has meaningful `alt`. One `<h1>` per page. Unique `<title>` and meta description per page.
- No raw code dumps, no raw `.ipynb` / `.twbx` links as the work itself. A project page must stand on its own; original files are linked only as extras.
- **Never invent numbers, names, dates, quotes, or images.** Every figure must match section 6 or the owner's source files. If a source disagrees with this file, stop and ask.
- Credit data sources and say clearly when a project is team work. **Do not name teammates** (owner's choice): write "team project" and describe only Ray's own part. Do not use slides or pages that show teammates' names (e.g. title and team slides); crop names out of screenshots.
- Uploaded private files (resumes, `.docx`, raw notebooks, raw datasets) are **not** committed unless the owner says so.
- All images: resized (≤ 1600 px for figures, ≤ 2000 px for photos, ~600 px thumbnails), EXIF/GPS stripped.

## 5. Owner profile (facts only)

- **Name on site:** Tzu-Jui (Ray) Huang
- **Now:** M.S. Business Analytics (MSBA), University of Illinois Urbana-Champaign, Gies College of Business — expected Dec 2027.
- **Before:** B.S. Business Administration, concentration Business Analytics, San José State University — May 2025, GPA 3.94/4.0, Summa Cum Laude, honors list. Part of a 2+2 dual-degree program with Feng Chia University (Taiwan).
- **Seeking:** Summer 2027 Data Analyst / Business Intelligence Engineer / Business Analyst internships.
- **Positioning:** turns messy, multi-source data into dashboards and recommendations that decision-makers actually use. Proof point: the CAHSR workforce dashboard was formally adopted by the client.
- **Tone choice (owner, 12/15):** warm and approachable, but framed as an **analyst**, not as a dashboard builder or consultant. Home hero: `assets/img/about/ray-autumn.jpg`. About: `assets/img/about/ray-camera.jpg`. Photography opens with `assets/img/photography/ray-sunset.jpg` as a self-introduction (owner's choice, 12/15); `portrait-autumn` is no longer in the gallery.
- **Hero:** `<h1>` is the full name "Tzu-Jui (Ray) Huang" (owner, 12/15), eyebrow "Business analytics · Champaign, Illinois", then "I'm an analyst at heart. I like questions where the data comes from several places and doesn't quite agree, and I keep checking until I know what it actually says."
- **Languages:** proficient in English, Mandarin and Japanese. Mandarin is the native language; Japanese is JLPT N1, the highest level. Also speaks Taiwanese. (About intro and the detailed Languages list; the home intro names English, Mandarin and Japanese.)
- **Journey:** Taiwan → San José, CA → Champaign, IL.
- **Outside work:** photography; documenting life in the US; cooking and sharing meals at home; piano (plays daily, working toward Liszt's *Liebestraum*).
- **Home intro:** a clickable "My path" timeline (Feng Chia → SJSU → UIUC now → Next roles), one step open at a time, all open without JS.
- **Tools named in the projects:** Python, SQL, BigQuery, DuckDB, Tableau, Excel, Wolfram Language, JavaScript, Chart.js, Leaflet, Claude Code.
- **Source of profile facts:** the owner's resume (not committed).

Tone: first person, confident and plain, no buzzword stacking.

## 6. Work items (facts only)

Category A = analytics / design / business (need ≥ 3). Category B = other creative work.

1. **College-Town Home Sales site** (A) — `work/campustown-home-sales.html`
   - Live: `https://ray000629-png.github.io/campustown-home-sales-site/` · code: `https://github.com/ray000629-png/campustown-home-sales-site`
   - Course: BDI 475 (ACCY 593) Intro to DA Apps in Bus, Fall 2026 — Final Project (Website Project Part 2). Built and directed end to end with Claude Code, including verifying answers with an independent Python checker.
   - Tools: JavaScript · Chart.js · Leaflet · Python.
   - Credits: dataset from the University of Illinois–Deloitte Foundation Center for Business Emerging Technologies; map is Leaflet with U.S. state outlines from the U.S. Census Bureau (no CARTO tiles); Chart.js; built with Claude Code.
2. **CAHSR Workforce Dashboard** (A) — `work/cahsr-workforce-dashboard.html`
   - Client: California High-Speed Rail Authority. SJSU Honors Practicum client project.
   - Role: Project Lead and Research Consultant. Team: Marketing and Business Analytics students.
   - Result: the framework was formally adopted into the Authority's internal system and extended to a Canada regional study. Use exactly "framework … formally adopted into the Authority's internal system" everywhere.
   - Owner confirmed 12/15: some skills count toward several job types (so 16+14+13+11+8+8 = 70 > 57); "San Diego University" in the dashboard is San Diego State University.
   - Dashboard screenshots must crop the "Designed by …" credit line (teammate names).
   - Tools: Tableau · Data Modeling · Research.
3. **Western Digital — Generative AI adoption & storage forecast** (A) — `work/western-digital-genai-forecast.html`
   - SJSU Honors Practicum client project, Feb–May 2024. Role: Data Analyst and Research Consultant.
   - Adoption forecast benchmarked against 13 years of U.S. smartphone adoption, projected from recent YoY trends → mainstream (> 50%) by early 2027.
   - Storage model: 34M AI images/day at SDXL 1.0 resolutions → 9.5–38.1 PB of new data per year (low / high-resolution scenarios).
   - 4 recommendations across 5 industries.
   - Visuals: team photo and slides from the final deck that show no names (not the title or team slides).
   - Tools: Forecasting · Excel · Market Research.
4. **ICBSC — International Collegiate Business Strategy Competition** (A) — `work/icbsc-business-strategy.html`
   - Team Blue Ocean ST. Role: Chief Data Analytics Officer.
   - Results: Runner-Up, Overall Performance; Runner-Up, Best Written Documents. 55.4% share-price growth and 22.06% ROI by Year 5 come from the final pitch, **not** the written report; label them as pitch projections.
   - The written report (submitted Mar 11, 2025) is not linked; only the cover, page 1 and page 5 are shown.
   - Tools: Strategy · Excel KPI Tracking · Finance.
5. **SF incident warehouse ("SF Patrol Allocation")** (A) — `work/sf-patrol-allocation.html` — **built 12/15**
   - Source of truth: the owner's project folder (`AGENT-BRIEF.md`, `case-study.md`, `facts.md`, results CSV, two SQL files). Use no number that is not in `facts.md` or `case-study.md`.
   - Team project, four students, BADM 554 at UIUC, Fall 2026, presented Dec 8, 2026. Do not name teammates. The repo is private: never link or invent a GitHub URL.
   - Owner's part: weather pipeline, integration (DuckDB star schema, 8 conflicts resolved), validation (20 integrity + 18 edge-case checks), BigQuery export and load script, final revision. **Not** the owner's: SFPD, 311 and Census pipelines, BigQuery deployment and cost measurement, independent BigQuery verification.
   - Findings are associations, never causes. No instructor names, grades, quoted feedback, NetIDs or BigQuery project IDs.
   - AI disclosure must stay: Claude Code drafted the build notebook and reconciliation write-up; the owner specified and ran checks, verified numbers and made decisions.
   - Diagrams were rebuilt in HTML (readable on phones). `join-diagram.svg` is not used because it names teammates.
   - Tools: SQL · DuckDB · BigQuery · Data Warehousing.
   - Page order: question → findings (district explorer from the results CSV; no per-district totals exist except Tenderloin and Central) → what I did → what I changed → warehouse → folded checks / thresholds / BigQuery → SQL. BigQuery sizes are decimal MB; billed figures are 66 MiB and 10 MiB.
6. **Chicago Airbnb Pricing** (A) — `work/chicago-airbnb-pricing.html`
   - Course: BDI 513 Data Storytelling, Fall 2026 (owner confirmed 12/15).
   - Group 10 "Mr. Wii", five students (do not name them). Ray's parts: data-box framing and EDA. Source: final deck, Dec 7, 2026 (slides 2–10 used; slide 1 lists names).
   - Data: Inside Airbnb (Chicago). Built in Wolfram Language; includes a pricing assistant.
   - Tools: Wolfram Language · EDA · Regression.
7. **Photography** (B) — `photography.html` — **built 12/15** from the owner's photo brief (`PHOTO_PORTFOLIO_BRIEF.md`, not committed). 29 photos, captions and alt text exactly as supplied; no dates, numbers or camera data on screen.
8. **Life in the US** (B, "My story") — `life-in-the-us.html` — **built 12/15**, 13 photos. Intro shortened to a warm two-sentence version on 12/16, stacked under the title like Photography. Milestones are in date order: Western Digital (spring 2024), ICBSC (spring 2025), San José State graduation (May 2025). The Western Digital photo is the same picture as the team photo on the Western Digital project page (owner approved using it on both). Owner confirmed the people in group photos agreed to appear.
9. **Piano** (B) — `music.html` — **built 12/15** from the owner's 60-second .mov, re-encoded to `assets/video/piano.mp4` (H.264, 3.9 MB) with all metadata removed (the original held a capture date). The piece is *Autumn Leaves*, played as jazz piano (owner confirmed 12/15).

10. **Home cooking** (B) — `home-cooking.html` — **built 12/15** from the owner's cooking brief (`HOME_COOKING_BRIEF.md`, not committed): 15 photos, captions and alt text exactly as supplied, rows edge to edge with 0 px gaps, background is the brand's warm ink instead of the brief's `#2E2B2A`, title and a short warm intro stacked under it, like Photography (12/16).

**Interactive projects** (CAHSR, College-Town, Airbnb) open with a "Try it first" block right under the header: one short paragraph on what it is, numbered steps, the live embed on ≥ 768 px, a screenshot + button on phones. **Team photos** (Western Digital, ICBSC) sit at the top of their pages.

## 7. Design direction

**Concept: warm minimal** (owner's request, 12/15): minimalist but warm and aesthetic, not a high-tech look.
Think a quiet photo book or a well-set magazine page.

- **Type:** Newsreader (headings, with italic accents in terracotta) + Source Sans 3 (body). Google Fonts, `display=swap`.
- **Color:** oat paper `#F5F0E8`, cream surface `#FBF8F3`, warm ink `#2A2521`, muted `#6A6057`, hairlines `#E0D6C6`,
  terracotta accent `#8C4A2F` (links, buttons, italic accents), sage `#5B6A50` (eyebrow labels). All text pairs meet WCAG AA.
- **Layout:** max width ~1120 px, generous whitespace, hairline rules, soft rounded corners (14 px), no grids or tech motifs.
- **Components:** arched portrait frame; borderless cards with a 16:10 image and pill tags; pill buttons; meta row; stat tiles; callouts; tables that scroll in their own box.
- **Motion:** minimal (slow image zoom on card hover). Respect `prefers-reduced-motion`.
- **Mobile-first:** hamburger menu below 768 px (`aria-expanded`, keyboard operable, closes on Esc and link click). No horizontal scroll at 360 px.

**Photo pages** follow the owner's photo brief inside the site's header, footer and typefaces, but in brand tones (owner's choice, 12/15): oat `#F5F0E8` (daylight), sand `#EBE2D4` (last light), warm ink `#2A2521` (after dark, text `#F5F0E8`); square corners, no shadows; justified rows (flex-grow = aspect ratio, nothing cropped or upscaled); WebP `srcset` with JPEG fallback; lightbox in `js/site.js`.

**Photo-page side panels** (owner, 12/16: no big blank beside the intro): from 860 px Life in the US shows "The route so far" (three stops from section 5) and Home cooking an "On the menu" card (cuisines from the intro, the five row names with their dish counts, each linking to its row) to the right of the title. Below 860 px they stack under the intro. Photography keeps its sunset portrait there.

**Project section layout** (owner's choice, 12/15): from 1024 px each section is two columns. A sticky left rail holds the `<h2>` and one short takeaway (a key number or a one-line insight) taken from that same page, never a new figure. The content sits on the right. Below 1024 px the rail shows only the heading. The takeaways live in `insights.py` in the generator.

**Project page template** (every `work/*.html`):
1. Breadcrumb back to Work · eyebrow (category) · `<h1>` title · one-line summary
2. Meta row: Role · Timeline · Team · Tools
3. Hero image (when one exists)
4. Context — the problem and who it was for
5. What I did — my specific contribution
6. The work — screenshots, charts, tables, embeds, each with a caption
7. Results — outcomes, numbers from section 6 only
8. Credits & links — "team project" note (no names), data sources, original files as extras
9. Prev / next project navigation
