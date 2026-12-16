# Agent Log

A record of every coding-agent session used to build this site, as required by the course syllabus.

---

## Session 1 — 2026-12-14 · Site skeleton and design system

- **Tool:** Claude Code on the web (exact model listed in the Canvas submission)
- **Asked:** read the course brief and the round-by-round prompt plan, choose a style that fits the content, list the materials still needed, and start building the repository.
- **Changed:**
  - Added `CLAUDE.md`, the project specification (rules, structure, contact, quality checks, owner facts, work-item facts, design direction and project-page template).
  - Added the design system in `css/site.css`: "editorial analytics" direction, with warm paper background, ink-blue accent, Source Serif 4 + Inter, 8-px spacing scale, cards, tags, buttons, and a subtle chart-paper grid behind the hero.
  - Added `js/site.js`: mobile menu below 768 px with `aria-expanded`, closing on Esc, link click and outside click.
  - Added `index.html` (hero, introduction, Selected work section, contact) and the `about.html` shell, with shared header, footer, favicon, titles, meta descriptions and Open Graph tags.
  - Added `scripts/check_site.py` (broken links/images/anchors, root-absolute URLs, placeholder text, `<h1>`, alt text, duplicate titles).
- **Checks:** checker reports no problems. Playwright at 360, 390, 768 and 1440 px: no horizontal overflow on either page; body text 17 px; mobile menu opens and closes on Esc.
- **Not done yet:** LinkedIn link (URL not provided), About page content, work items.

---

## Session 1, continued — 2026-12-15 · Warm redesign, About page and five case studies

- **Tool:** Claude Code on the web (exact model listed in the Canvas submission)
- **Asked:** use my resume (not to be committed) for the About page; build pages from my LinkedIn, live sites, Tableau dashboard, Western Digital and Airbnb decks, ICBSC report and photos; don't name teammates; make the design more minimal, warm and aesthetic instead of high-tech; follow the instructor's announcement ("show what you actually did": problem, data, method, findings with numbers, credit).
- **Changed:**
  - Restyled the whole site: oat and terracotta palette, Newsreader + Source Sans 3, arched portrait, borderless cards, no grid motif.
  - Wrote `about.html` from the resume (education, projects at a glance, skills, languages, certifications, awards, outside work, contact). No phone number; resume file not added.
  - Built five project pages under `work/`: College-Town Home Sales, CAHSR workforce dashboard, Western Digital generative AI forecast, ICBSC strategy, Chicago Airbnb pricing. Each has a role/timeline/team/tools row, the problem, what I did, the real screenshots or slides, findings written as conclusions with numbers, and credits.
  - Images: screenshots of the live home-sales site and Wolfram Host Guide (Playwright), the Tableau dashboard (credit line with names cropped out), slides without names, three report pages; all resized and EXIF-free.
  - Redesigned `index.html` with the portrait hero, intro, five project cards and LinkedIn.
  - Updated `CLAUDE.md` (LinkedIn, no-names rule, corrected map credit, ICBSC number sources, design direction).
- **Accuracy notes:** every number was checked against its source deck, report, live site or the resume. ICBSC's 55.4% and 22.06% are not in the written report; they come from the final pitch (resume) and are labeled as pitch projections.
- **Checks:** `scripts/check_site.py` reports no problems on 7 pages. Playwright at 360, 390, 768, 1024 and 1440 px: no horizontal overflow and no broken images on any page.

---

## Session 1, continued — 2026-12-15 · SF incident warehouse page

- **Tool:** Claude Code on the web (exact model listed in the Canvas submission)
- **Asked:** build the SF Patrol Allocation page from my project folder (brief, case study, verified facts, results CSV, two SQL files, diagrams); keep teammates unnamed.
- **Changed:**
  - Added `work/sf-patrol-allocation.html`: sources, the question, what I did, the star schema, reconciliation table, validation, analysis choices, results, the post-review revision, BigQuery cost table, collapsible SQL, AI-use disclosure, next steps and credits.
  - Rebuilt the star schema and the results chart in HTML/CSS (from `results-by-district.csv`) so they stay readable on phones; the results table is shaded by % change. Left out the join sketch because it names teammates.
  - Credited BigQuery deployment and cost measurement to a teammate, as `facts.md` requires; findings are described as associations only.
  - Added the project to the home grid (now led by the CAHSR and SF projects) and to About; added DuckDB to skills.
- **Checks:** `scripts/check_site.py` passes on 8 pages. Playwright at 360, 390, 768, 1024 and 1440 px: no horizontal overflow or broken images on any page.

---

## Session 1, continued — 2026-12-15 · Photo pages, warmer intro, "Try it first" blocks

- **Tool:** Claude Code on the web (exact model listed in the Canvas submission)
- **Asked:** build Photography and Life in the US from my photo zip and brief; confirm courses (Airbnb = BDI 513 Data Storytelling, College-Town = BDI 475 (ACCY 593), both Fall 2026); put a short "what it is and how it works" paragraph with the live Tableau dashboard, home-sales site and Airbnb Host Guide at the top of those pages; move team photos to the top; give me options for how the site presents me. I chose warm and approachable, but framed as an analyst rather than a dashboard maker.
- **Changed:**
  - Added `photography.html`: six-photo opening strip with every horizon on one line (CSS percentages, scrolls sideways on phones), then daylight, last light and after dark sections in the brief's colors. Added `life-in-the-us.html` with five justified rows.
  - Images: 41 photos re-saved without metadata (color profiles kept), max 2000 px, with WebP sizes and `srcset`; first row loads eagerly, the rest lazily.
  - Added a photo lightbox to `js/site.js` (Esc, click, arrow keys, swipe, focus returns to the photo).
  - Nav now lists Photography and Life in the US on every page; the home grid has a "Photography and life" group.
  - New hero ("Hi, I'm Ray.", analyst framing) with the autumn portrait. The suit headshot was removed. About intro reworded the same way and links to both photo pages.
  - "Try it first" block at the top of the CAHSR, College-Town and Airbnb pages; Western Digital team photo moved to the top; course names added.
- **Checks:** `scripts/check_site.py` passes on 10 pages. Playwright at 360, 390, 768, 1024, 1440 and 1920 px: no horizontal overflow on any page. Photography's six horizons measured on one line at 390 and 1440 px; no photo displayed wider than its file.

---

## Session 1, continued — 2026-12-15 · Music page and camera portrait

- **Tool:** Claude Code on the web (exact model listed in the Canvas submission)
- **Asked:** use my piano video and the photo of me holding a camera.
- **Changed:**
  - Added `music.html` with the recording (60 s, re-encoded from the original .mov to a 3.9 MB MP4 with all file metadata removed), a poster frame, and a short text. The piece is not named because I haven't confirmed it yet.
  - Added Music to the navigation on every page and a Music card to the home grid ("Photography, life and music").
  - Home hero now uses the camera photo (EXIF removed); About keeps the autumn portrait and links to Music.
- **Checks:** `scripts/check_site.py` passes on 11 pages. Playwright at 360–1920 px: no horizontal overflow; the six-item nav fits from 768 px up.

---

## Session 1, continued — 2026-12-15 · Review fixes, SF explorer, brand-tone galleries

- **Tool:** Claude Code on the web (exact model listed in the Canvas submission)
- **Asked:** apply `portfolio-recommendations.md` (accuracy fixes, less repetition, SF district explorer); use a new sunset photo to introduce me on Photography and keep the autumn portrait on Home; recolor the galleries, whose blue background looked chaotic, to fit the brand.
- **Changed:**
  - Photo pages now use oat, sand and warm-ink backgrounds; rows are narrower and all justified; Photography opens with a self-introduction and the new photo (EXIF removed). Home uses the autumn portrait, About the camera photo.
  - Accuracy:
    - One wording for the CAHSR adoption everywhere, and scope added to "55 of 57".
    - Degree name fixed; College-Town checker described as Q1–Q6 only.
    - Western Digital forecast dated to 2024, with a look-back citing Pew Research Center and a note on the 170 million threshold (9.24 → about 9.4 years).
    - ICBSC pitch projections in their own group; the unsupported judges line removed; ROI vs profit explained from the report.
    - Airbnb wording softened, and the 7,452 vs 7,418 sample sizes noted.
    - SF BigQuery sizes in one unit; `facts.md` shows the billed numbers are MiB.
  - SF page reordered: question, findings with a new interactive district explorer (day type × district, from the results CSV), what I did, what I changed, warehouse; checks, thresholds and BigQuery folded into `<details>`.
  - About rewritten as a short story; the duplicated "what I enjoy" paragraph stays on Home only.
  - Menu is now Home · Work · Beyond work · About, with a sub-nav on the three personal pages.
- **Not done (needs the owner):**
  - Retake the CAHSR screenshot: Tableau is blocked from this sandbox, and redrawing the hidden label would fake part of the image.
  - The CAHSR 70-vs-57 count and the school name.
  - Confirm the Q7–Q10 checking and the reason for the 34-listing difference.
  - Personal sentences for Life in the US.
  - The review's post-deadline items (3.2–3.4).
- **Checks:** `scripts/check_site.py` passes on 11 pages. Playwright at 360–1920 px: no horizontal overflow and no script errors; the explorer was tested by click at 360 and 1440 px.

- **Follow-up (same day):** owner confirmed overlapping job-type counts and San Diego State University; both are now stated on the CAHSR page. The Q7–Q10 checker scope stays unclaimed (owner unsure). Life in the US stays without extra text (owner's choice). The new dashboard screenshot was not used: its map is zoomed into Canada and the Pacific Northwest, and its footer names teammates.
- **Follow-up 2:** replaced the CAHSR dashboard screenshot and thumbnail with the owner's clean public-view capture (full U.S. map, no toolbar); the "Designed by" line with names was cropped off and metadata removed.

---

## Session 1, continued — 2026-12-15 · "My path" timeline, Home cooking, piano piece

- **Tool:** Claude Code on the web (exact model listed in the Canvas submission)
- **Asked:** an interactive timeline on Home like a reference screenshot; name the piano piece (*Autumn Leaves*, jazz piano); add a cooking page from my photos and brief.
- **Changed:**
  - Home intro now has a "My path" card: Feng Chia → San José State → Illinois (Now) → Next (target roles). Steps open and close as an accessible accordion (`aria-expanded`, keyboard, one open at a time); all steps show without JavaScript. Two degree lines removed from the hero to avoid repeating them.
  - Added `home-cooking.html`: 15 photos in justified rows with no gap, so the granite counter runs across each row. On phones the rows go two across. Images re-saved without metadata, with WebP sizes; the lightbox works here too. Added to the Beyond work sub-nav, the home grid and About.
  - Music page names *Autumn Leaves*.
- **Checks:** `scripts/check_site.py` passes on 12 pages. Playwright at 360–2600 px: no horizontal overflow; cooking rows have 0 px seams, equal heights and no upscaling; timeline tested by click at 390 and 1440 px.

## 2026-12-15 — Live check after merge, full name on home

- **Tool / model:** Claude Code (cloud session), Claude Opus.
- **Asked:** check the live site after merging PR #4; use the full name "Tzu-Jui (Ray) Huang" on the home page.
- **Live check:** all 12 pages on GitHub Pages return 200 at 390 and 1440 px. No horizontal overflow, no broken images, no failing site requests, no JavaScript errors. The path timeline, the SF explorer and the piano video all load.
- **Changed:** the home `<h1>` now reads "Tzu-Jui *(Ray)* Huang" instead of "Hi, I'm Ray.". The eyebrow above it changed to "Business analytics · Champaign, Illinois" so the name isn't repeated. CLAUDE.md §5 updated to match.
- **Checks:** `scripts/check_site.py` passes on 12 pages. Playwright at 360/390/768/1024/1440 px: no overflow; the name breaks only between words.
- **Files:** `index.html`, `CLAUDE.md`, `AGENT_LOG.md`.

## 2026-12-15 — Project pages: two-column sections

- **Tool / model:** Claude Code (cloud session), Claude Opus.
- **Asked:** the project pages left too much empty space on the right of every section. Fill it with insights or images, and keep the pages clean and easy to read.
- **Changed:**
  - From 1024 px, every project section is now two columns, divided by a thin line. The heading sits in a sticky left column and the text, figures and tables in the right column, which is about 760 px wide instead of a narrow block on the left.
  - Under most headings there is one short takeaway: a key number with a label (e.g. "Early 2027", "9.5–38.1 PB", "20 / 20") or a one-line insight in italics. Every figure in a takeaway is already stated on the same page; nothing new was added. Credits sections have none.
  - Narrow figures and callouts now fill the content column.
  - On phones and tablets below 1024 px nothing changes: the takeaways are hidden there so text isn't repeated.
- **Checks:** `scripts/check_site.py` passes on 12 pages. Playwright on all six project pages at 390, 1024 and 1440 px: no horizontal overflow, no JavaScript errors; takeaways hidden at 390 px; the rail stays in view while scrolling long sections.
- **Files:** `css/site.css`, `work/*.html` (6 pages), `CLAUDE.md`, `AGENT_LOG.md`.

## 2026-12-16 — Intros, Western Digital photo, languages, cleanup

- **Tool / model:** Claude Code (cloud session), model Claude Opus 5.5 (`claude-opus-5-5`).
- **Asked:** on a new branch with one commit per task and a pull request (not merged):
  1. Add the owner's intro to Life in the US.
  2. Add the owner's Western Digital photo to its Milestones, in date order.
  3. Add the owner's intro to Home cooking.
  4. Use the new language sentences on About and Home.
  5. Fix the Beyond work sub-menu alignment.
  6. Update the Home cooking card and the Selected work intro.
  7. Clarify the SF "data files" wording.
  8. Update the README structure.
  9. Remove internal remarks from CLAUDE.md.
  10. Check and log.
- **Changed:**
  - **Life in the US:** added the intro under the title, in the same text style as the Photography intro. Title and intro sit side by side from 860 px, stacked on phones.
  - **Milestones:** added the Western Digital photo first. The order is now Western Digital (spring 2024), ICBSC (spring 2025), San José State graduation (May 2025), in one justified row with nothing cropped.
  - **Photo processing:** metadata removed, including the 10 EXIF tags in the upload; colour profile kept. Saved as JPEG plus WebP at 480 and 769 px with `srcset`; no upscaling, since the original is 769 × 1024. Caption "Western Digital"; the alt text describes the scene and names no one.
  - **Duplicate photo:** this is the same picture as the team photo on the Western Digital project page. The owner was asked and approved using it on both pages.
  - **Home cooking:** added the intro under the title in light text on the dark background (contrast 8.8:1).
  - **Languages:**
    - About intro now uses the owner's languages sentence.
    - The home intro adds "I'm proficient in English, Mandarin and Japanese." before "More about me".
    - The detailed Languages list on About is unchanged.
  - **Sub-menu:** added `.subnav li + li { margin-top: 0; }`. The links now line up on all four Beyond work pages at 320, 375, 768 and 1440 px, including when the menu wraps.
  - **Home copy:** new Home cooking card summary and Selected work intro, exactly as supplied.
  - **SF page:** "five member data files" became "the team's data files". No numbers changed.
  - **README:** Structure section now lists the four Beyond work pages and describes what `js/site.js` and `assets/` contain.
  - **CLAUDE.md:**
    - Removed internal remarks: the headshot note, the report-appendix note, the resume phone-number note, the "(resume)" source tag, and two quoted design complaints.
    - Updated the Life in the US and Home cooking notes (intros, 13 photos, milestone order) and the languages line.
    - Working rules unchanged.
- **Checks:**
  - `scripts/check_site.py`: no problems on 12 pages.
  - Playwright on Home, About, Life in the US, Home cooking, Photography, Music and SF at 375, 768 and 1440 px: no horizontal scroll, no broken images, no JavaScript errors.
  - Intros are 19 px, with contrast 5.4:1 on light and 8.8:1 on dark.
  - The new photo opens in the lightbox at full size with its caption and closes on Esc.
- **Files:** `life-in-the-us.html`, `home-cooking.html`, `index.html`, `about.html`, `work/sf-patrol-allocation.html`, `css/site.css`, `assets/img/life-in-the-us/western-digital.jpg`, `-480.webp`, `-769.webp`, `README.md`, `CLAUDE.md`, `AGENT_LOG.md`.

## 2026-12-16 — Shorter intros, "My story" section, Say hello pop-up

- **Tool / model:** Claude Code (cloud session), model Claude Opus 5.5 (`claude-opus-5-5`).
- **Asked:**
  - The Life in the US and Home cooking headers looked odd. Make the intros shorter and warmer, laid out like the other Beyond work pages.
  - Give Life in the US its own section apart from the hobbies, because it is the owner's story.
  - Make the home page "Say hello" button pop up a hello in different languages.
- **Changed:**
  - **Intros:**
    - Both are now two sentences, drawn only from the owner's earlier text.
    - Each is stacked under its title on the left, as on Photography; the side-by-side layout was removed.
    - "Life in the US" now has the terracotta italic accent ("the US"), like the other photo-page titles.
  - **My story:**
    - New main-menu item "My story" (`index.html#story`).
    - New home section between Selected work and Beyond work: photo, short intro and a "See my story" button.
    - Life in the US leaves the Beyond work sub-nav and home grid. Its page marks My story as current and has no sub-nav.
    - Beyond work is now its own home section: "Photography, cooking and music".
    - The Selected work intro no longer lists the hobbies, which now have their own sections.
    - The Music page links Life in the US as "my story".
  - **Say hello:**
    - The button opens a small card that cycles Hello → 你好 → Lí hó → こんにちは, labelled English, Mandarin, Taiwanese and Japanese. The owner's four languages are listed in CLAUDE.md.
    - Language chips let a visitor pick one, which stops the cycle. Below them: "I speak all four, so say hello in whichever you like.", Email and LinkedIn buttons, and a link to all contact details.
    - Closes on Esc, the × button or a click outside, and focus returns to the button.
    - Reduced motion: no cycling or animation.
    - Without JavaScript the button still links to the contact section.
  - **Docs:** CLAUDE.md (structure, navigation, pop-up, page notes) and README (structure) updated.
- **Checks:**
  - `scripts/check_site.py`: no problems on 12 pages.
  - Playwright on all 12 pages at 390 and 1440 px: no horizontal scroll, no broken images, no JavaScript errors; the correct menu item is current on every page.
  - Pop-up tested at 320, 375, 768 and 1440 px: stays on screen, cycles languages, chips switch it, Esc closes it, and it works as a plain link without JS.
- **Files:**
  - Pages: `index.html`, `about.html`, `life-in-the-us.html`, `home-cooking.html`, `photography.html`, `music.html`, `work/*.html` (menu only).
  - Code: `css/site.css`, `js/site.js`.
  - Docs: `README.md`, `CLAUDE.md`, `AGENT_LOG.md`.

## 2026-12-16 — Side panels on Life in the US and Home cooking, self-review

- **Tool / model:** Claude Code (cloud session), model Claude Opus 5.5 (`claude-opus-5-5`).
- **Asked:**
  - Life in the US and Home cooking looked empty on the right of the intro. Add symbols or pictures, or rework the layout.
  - Then review the site independently and improve what I could.
- **Changed:**
  - **Life in the US:** "The route so far" sits to the right of the title and intro. Three stops are joined by a dotted line: Taiwan (where I grew up · Feng Chia University), San José, California (San José State University · B.S., May 2025) and Champaign, Illinois (University of Illinois · M.S., now). The current stop is filled in terracotta. All facts come from CLAUDE.md §5.
  - **Home cooking:** an "On the menu" card in a thin double frame on the dark background.
    - It lists the cuisines from the intro and the page's five rows with their dish counts: Noodles 3, Weeknights 4, Braises and soup 3, Shared table 3, Gatherings 2.
    - Each row name links to that row, so the rows now have ids.
    - The gap between the header and the first row is tighter.
  - **Phones:** below 860 px both panels stack under the intro.
  - **Self-review fix:** the axe-core accessibility scan (WCAG 2 A/AA plus best practice, all 12 pages at 390 and 1440 px) found that the sideways-scrolling tables on three project pages could not be reached by keyboard. Each table box is now focusable and named after its table caption. The rescan is clean.
  - **Self-review, no change needed:** page weight (largest first load about 1.1 MB on Home cooking at 1440 px), image dimensions and lazy loading, no eager images below the fold, and no JavaScript errors.
- **Checks:**
  - `scripts/check_site.py`: no problems on 12 pages.
  - Playwright at 375, 1024 and 1440 px: no horizontal scroll, and the menu links scroll to their rows.
  - axe-core clean on every page.
- **Files:** `life-in-the-us.html`, `home-cooking.html`, `css/site.css`, `work/western-digital-genai-forecast.html`, `work/icbsc-business-strategy.html`, `work/chicago-airbnb-pricing.html`, `work/sf-patrol-allocation.html`, `CLAUDE.md`, `AGENT_LOG.md`.

## 2026-12-16 — Full-size photos in the Photography strip

- **Tool / model:** Claude Code (cloud session), model Claude Opus 5.5 (`claude-opus-5-5`).
- **Asked:** replace the original small versions of three photos with the full-size files the owner sent, on the Photography page.
- **Changed:**
  - The three are the sunset over the hazy skyline, Alcatraz at dusk and the Tamsui harbour at night.
  - Each was checked against the existing file: same picture, same framing.
  - The old small files were replaced: 360 × 480, 360 × 480 and 282 × 612, served only at that size.
  - New sizes are 1500 × 2000, 768 × 1024 and 920 × 2000, each with WebP sizes from 480 px up and a `srcset`. Metadata removed (the Alcatraz upload had 8 EXIF tags); colour profiles kept.
  - Captions, alt text, order and the horizon alignment are unchanged. The Tamsui photo's aspect ratio moved from 0.4608 to 0.4600, shifting it by 0.02% of the strip width.
  - The photos are now sharp on high-resolution screens and open at full size in the lightbox.
- **Checks:**
  - `scripts/check_site.py`: no problems.
  - Playwright at 390 and 1440 px: no horizontal scroll, no broken images, no JavaScript errors.
  - The lightbox opens the Tamsui photo at its full 920 px width.
- **Files:**
  - `photography.html`, `AGENT_LOG.md`.
  - `assets/img/photography/city-sunset.jpg`, `-480/-800/-1200/-1500.webp`.
  - `assets/img/photography/alcatraz.jpg`, `-480/-768.webp`.
  - `assets/img/photography/tamsui-harbor.jpg`, `-480/-800/-920.webp`.
  - Removed: `city-sunset-360.webp`, `alcatraz-360.webp`, `tamsui-harbor-282.webp`.

## 2026-12-16 — Bigger slots for the full-size strip photos

- **Tool / model:** Claude Code (cloud session), model Claude Opus 5.5 (`claude-opus-5-5`).
- **Asked:** make the three full-size photos bigger in the Photography opening strip.
- **Changed:**
  - Strip widths, as percent of the strip:
    - Alcatraz: 12 → 17
    - city sunset: 12 → 17
    - Tamsui harbour: 9 → 12
  - The other three shrank to make room:
    - open beach: 19 → 16
    - Matsuyama: 24 → 19
    - Tachikawa: 24 → 19
  - The horizon alignment is recomputed from the same per-photo horizon lines. The strip is now more even and a little shorter: its tallest point went from 39% to 32% of the strip width.
  - No photo is shown larger than its file.
- **Checks:**
  - `scripts/check_site.py`: no problems.
  - Playwright at 390, 768, 1440 and 1920 px: no horizontal page scroll, no broken images, no JavaScript errors. On phones the strip still scrolls sideways inside its own box.
- **Files:** `photography.html`, `AGENT_LOG.md`.

## 2026-12-16 — Crisper swing photo, click hint on Photography

- **Tool / model:** Claude Code (cloud session), model Claude Opus 5.5 (`claude-opus-5-5`).
- **Asked:**
  - Keep the three full-size strip photos larger. This was already done in the previous entry and is unchanged.
  - Add a sentence at the top of Photography so visitors know the photos can be clicked.
  - Replace one more photo with a crisper version.
- **Changed:**
  - The new upload matched `seaside-swing`: same picture and framing. It replaces the 508 × 339 file with a 1086 × 724 one, plus WebP at 480, 800 and 1086 px. Metadata removed (the upload had 6 EXIF tags). Caption, alt text and position unchanged.
  - Under the Photography intro: "Click or tap any photo to see it larger.", in small sage italics with a small "+" frame icon.
- **Checks:**
  - `scripts/check_site.py`: no problems.
  - Playwright at 390 and 1440 px: no horizontal scroll, no broken images, no JavaScript errors. The swing photo opens in the lightbox at 1086 px.
- **Files:**
  - `photography.html`, `css/site.css`, `AGENT_LOG.md`.
  - `assets/img/photography/seaside-swing.jpg`, `-480.webp`, `-800.webp`, `-1086.webp`.
  - Removed `seaside-swing-508.webp`.
