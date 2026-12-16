# Tzu-Jui (Ray) Huang — Portfolio

Personal portfolio of Tzu-Jui (Ray) Huang, M.S. Business Analytics student at the University of Illinois Urbana-Champaign (Gies College of Business).

**Live site:** https://ray000629-png.github.io/Tzu-Jui-Huang-Portfolio/

## Structure

```
index.html            Home: hero, introduction with a "My path" timeline, selected work, contact
about.html            About: education, experience, skills, languages, awards
work/*.html           One case-study page per project
photography.html      Photo portfolio, arranged from daylight into dark
life-in-the-us.html   My story: photos of studying and living in the US
home-cooking.html     Photos of meals cooked at home
music.html            Piano recording
css/site.css          Styles and design tokens
js/site.js            Mobile navigation, photo lightbox, "My path" timeline, SF district explorer, "Say hello" pop-up
assets/               Favicon, images (one folder per page) and the piano video
scripts/check_site.py Link, image and placeholder checker
CLAUDE.md             Project specification for the coding agent
AGENT_LOG.md          Record of coding-agent sessions
```

## How it is built

- Plain HTML, CSS and JavaScript, with no build step. Hosted on GitHub Pages from `main`, folder `/ (root)`.
- Built step by step with Claude Code on the web; every session is logged in [`AGENT_LOG.md`](AGENT_LOG.md).
- Fonts: [Newsreader](https://fonts.google.com/specimen/Newsreader) and [Source Sans 3](https://fonts.google.com/specimen/Source+Sans+3) from Google Fonts.
- Project images are screenshots of my own live sites and slides from my own presentations, resized with EXIF metadata removed.

## Checking the site

```bash
python3 scripts/check_site.py
```

This reports broken internal links, images and anchors, placeholder text, missing alt text, and duplicate page titles.
