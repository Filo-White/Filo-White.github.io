# Notes for Claude Code

Personal academic website of Filippo Bianchini, published with GitHub Pages from the `main` branch (folder `/`). Static HTML and CSS, no build step: every file is served as it is.

## Rules

- All files stay in the repository root (no subfolders), so the site can also be updated with "Add file → Upload files" on GitHub.
- No external scripts, fonts, trackers or CDNs. Fonts (Roboto) are the `.woff2` files in the root; icons are inline SVG paths copied from Font Awesome Free and Academicons.
- Header (menu) and footer (profile icons) are repeated in every HTML page: change them in all pages, together.
- After editing `style.css`, raise the version in `style.css?v=…` in every page, including `404.html`.
- A new page also goes in the menu of every page and in `sitemap.xml`.
- Text is in English. No promotional or celebratory wording.
- Main email: bianchini@diag.uniroma1.it.

## Content rules

The source of truth is the Researcher Master Database kept outside this repository (project "Profilo_personale_ricercatore"). Do not invent publications, roles, dates or numbers.

- Publications: only published works, accepted works with a verified author list, and public preprints. Nothing under review or submitted.
- Each publication is an `<li id="key">` in `publications.html`; the `id` is the anchor used by links such as `publications.html#bianchini2026aurora`. Badge class by type: no extra class = journal, `t-conf` conference, `t-ws` workshop or project paper, `t-chap` book chapter, `t-pre` preprint or abstract.
- Thesis supervision is shown only as totals, never with student names.
- Peer review: only journal names and counts, never manuscript titles.
