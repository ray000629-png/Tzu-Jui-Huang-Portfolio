# Agent Log

A record of every coding-agent session used to build this site, as required by the course syllabus.

---

## Session 1 — 2026-12-14 · Site skeleton and design system

- **Tool / model:** Claude Code on the web, Opus 5.5
- **Asked:** read the course brief and the round-by-round prompt plan, choose a style that fits the content, list the materials still needed, and start building the repository.
- **Changed:**
  - Added `CLAUDE.md`, the project specification (rules, structure, contact, quality checks, owner facts, work-item facts, design direction and project-page template).
  - Added the design system in `css/site.css`: "editorial analytics" direction, with warm paper background, ink-blue accent, Source Serif 4 + Inter, 8-px spacing scale, cards, tags, buttons, and a subtle chart-paper grid behind the hero.
  - Added `js/site.js`: mobile menu below 768 px with `aria-expanded`, closing on Esc, link click and outside click.
  - Added `index.html` (hero, introduction, Selected work section, contact) and the `about.html` shell, with shared header, footer, favicon, titles, meta descriptions and Open Graph tags.
  - Added `scripts/check_site.py` (broken links/images/anchors, root-absolute URLs, placeholder text, `<h1>`, alt text, duplicate titles).
- **Checks:** checker reports no problems. Playwright at 360, 390, 768 and 1440 px: no horizontal overflow on either page; body text 17 px; mobile menu opens and closes on Esc.
- **Not done yet:** LinkedIn link (URL not provided), About page content, work items.
