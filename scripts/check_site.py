#!/usr/bin/env python3
"""Check every HTML page of the portfolio for common polish problems.

Checks:
  * internal links, images, scripts and stylesheets point to files that exist
  * same-page and cross-page #anchors exist
  * no root-absolute URLs ("/css/...") — the site lives under a GitHub Pages subpath
  * no placeholder or leftover coding-agent text (pattern from CLAUDE.md section 4)
  * exactly one <h1>, a <title>, a meta description, alt text on every <img>
  * <title> and meta description are unique across pages

Usage:  python3 scripts/check_site.py        (exit code 1 if any problem is found)
"""

from __future__ import annotations

import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parent.parent
SKIP_DIRS = {".git", "node_modules", "scripts"}

PLACEHOLDER = re.compile(
    r"lorem ipsum|\bTODO\b|\bTBD\b|\bFIXME\b|placeholder|coming soon|\[your|example\.com"
    r"|as an ai|here's your|here is your|i've updated|i have updated|<PASTE|<NAMES",
    re.IGNORECASE,
)
URL_ATTRS = {"href", "src", "poster", "data"}
EXTERNAL = ("http://", "https://", "mailto:", "tel:", "data:", "javascript:")


class PageParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.urls: list[tuple[str, str, int]] = []  # (tag, url, line)
        self.ids: set[str] = set()
        self.text: list[tuple[str, int]] = []
        self.h1 = 0
        self.title = ""
        self.description = None
        self.imgs_missing_alt: list[int] = []
        self._in_title = False
        self._skip_text = 0

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        line = self.getpos()[0]
        if "id" in a and a["id"]:
            self.ids.add(a["id"])
        if tag == "a" and a.get("name"):
            self.ids.add(a["name"])
        for key in URL_ATTRS:
            if a.get(key):
                self.urls.append((tag, a[key].strip(), line))
        if a.get("srcset"):
            for part in a["srcset"].split(","):
                if part.strip():
                    self.urls.append((tag, part.strip().split()[0], line))
        # Visible-ish attribute text that could hold leftovers
        for key in ("alt", "title", "aria-label", "content"):
            if a.get(key):
                self.text.append((a[key], line))
        if tag == "h1":
            self.h1 += 1
        if tag == "title":
            self._in_title = True
        if tag == "meta" and (a.get("name") or "").lower() == "description":
            self.description = a.get("content", "")
        if tag == "img" and not (a.get("alt") or "").strip() and a.get("role") != "presentation":
            self.imgs_missing_alt.append(line)
        if tag in ("script", "style"):
            self._skip_text += 1

    def handle_endtag(self, tag):
        if tag == "title":
            self._in_title = False
        if tag in ("script", "style") and self._skip_text:
            self._skip_text -= 1

    def handle_data(self, data):
        if self._in_title:
            self.title += data
        if not self._skip_text and data.strip():
            self.text.append((data, self.getpos()[0]))


def html_files() -> list[Path]:
    return sorted(
        p for p in ROOT.rglob("*.html")
        if not any(part in SKIP_DIRS for part in p.relative_to(ROOT).parts)
    )


def main() -> int:
    pages = {p: PageParser() for p in html_files()}
    for path, parser in pages.items():
        parser.feed(path.read_text(encoding="utf-8"))

    problems: list[str] = []
    titles: dict[str, list[str]] = {}
    descriptions: dict[str, list[str]] = {}

    for path, page in pages.items():
        rel = path.relative_to(ROOT).as_posix()

        def bad(msg: str, line: int | None = None) -> None:
            problems.append(f"{rel}{':' + str(line) if line else ''}  {msg}")

        # Links and assets
        for tag, url, line in page.urls:
            if url.startswith(EXTERNAL):
                continue
            if url.startswith("//"):
                continue
            if url.startswith("/"):
                bad(f"root-absolute URL breaks under the Pages subpath: {url}", line)
                continue
            parts = urlsplit(url)
            target = path if not parts.path else (path.parent / unquote(parts.path)).resolve()
            if parts.path and target.is_dir():
                target = target / "index.html"
            if not target.exists():
                bad(f"broken {tag} reference: {url}", line)
                continue
            if parts.fragment and target.suffix == ".html":
                target_page = pages.get(target)
                if target_page is not None and parts.fragment not in target_page.ids:
                    bad(f"missing anchor #{parts.fragment} in {url or rel}", line)

        # Placeholder / agent leftovers
        for text, line in page.text:
            match = PLACEHOLDER.search(text)
            if match:
                bad(f"placeholder or leftover text: '{match.group(0)}'", line)

        # Structure
        if page.h1 != 1:
            bad(f"expected exactly one <h1>, found {page.h1}")
        if not page.title.strip():
            bad("missing <title>")
        if not page.description:
            bad("missing meta description")
        for line in page.imgs_missing_alt:
            bad("<img> without alt text", line)

        titles.setdefault(page.title.strip(), []).append(rel)
        if page.description:
            descriptions.setdefault(page.description.strip(), []).append(rel)

    for title, files in titles.items():
        if title and len(files) > 1:
            problems.append(f"duplicate <title> '{title}' on: {', '.join(files)}")
    for desc, files in descriptions.items():
        if len(files) > 1:
            problems.append(f"duplicate meta description on: {', '.join(files)}")

    print(f"Checked {len(pages)} HTML page(s).")
    if problems:
        print(f"\n{len(problems)} problem(s):")
        for p in problems:
            print("  - " + p)
        return 1
    print("No problems found.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
