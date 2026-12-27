# Notes for Claude Code

Personal academic website of Filippo Bianchini, published with GitHub Pages from the `main` branch (folder `/`). Static HTML and CSS, no build step: every file is served as it is.

## Rules

- All files stay in the repository root (no subfolders), so the site can also be updated with "Add file → Upload files" on GitHub.
- No external scripts, fonts, trackers or CDNs. The only script file is `site.js` (email box, copy buttons, menu, light/dark switch); each page also has one short inline script in `<head>` that applies the saved theme before the page is drawn (keep it in every page, 404 included). Fonts (Roboto) are the `.woff2` files in the root; icons are inline SVG paths copied from Font Awesome Free and Academicons.
- Header (menu) and footer (profile icons) are repeated in every HTML page: change them in all pages, together.
- After editing `style.css` or `site.js`, raise the version in `style.css?v=…` and `site.js?v=…` in every page (and `style.css?v=…` in `404.html`).
- A new page also goes in the menu of every page and in `sitemap.xml`.
- Text is in English. No promotional or celebratory wording.
- Colour: official Sapienza red `#802433`. The name is written in one weight (no bold first name).
- Style: sober and aligned; avoid decorative vertical colour bars, caption-like blocks and identical cards.
- Light and dark themes: colours are CSS variables at the top of `style.css`; the dark theme ("Bordeaux scuro", background `#1b1416`, links `#eba3ad`) is the `:root[data-theme="dark"]` block at the end of the file. The site always opens in light mode (it does not follow the device setting); dark only when the visitor picks it with the sun/moon button. In dark mode the official red stays on the menu panel and journal badges; text links and headings use `--link`. Use the variables (`--bg`, `--ink`, `--muted`, `--line`, `--link`), never hard-coded white or black, for anything new.
- Links inside text are underlined (light red underline, stronger on hover) and one weight heavier than body text; publication buttons (DOI, PDF, Code) are red-outlined.
- Main email: bianchini@diag.uniroma1.it. The envelope icon opens a small box (address, copy-icon button, mailto link) instead of a bare mailto link, because mailto does nothing on computers without a mail app.
- Affiliations: SANGRIA team, LIG, Université Grenoble Alpes (Research Engineer, Ingénieur de recherche); Processes, Services and Software Engineering group, DIAG, Sapienza University of Rome (PhD candidate). Under the name on the home page the second line is only "PhD candidate, DIAG – Sapienza University of Rome".
- Home page (27/12/2026): text runs the full width of the page column (same margin left and right), body text 1.06rem, photo 180×240; photo and name, a thin line, four-paragraph bio, News (date at the start of each line), Thesis opportunities, Contact. No selected publications on the home page.
- Contact: two blocks, Grenoble (LIG address, filippo.bianchini@univ-grenoble-alpes.fr) and Rome (DIAG, Via Ariosto 25, Room B221, bianchini@diag.uniroma1.it), each centred in its half of the text column (the full page column, like the text) so they mirror around the centre; keep the same number of address lines in both. Logos: `logo-uga.svg`, `logo-sapienza.svg`, and `-neg.svg` versions for dark mode, all official vector files provided by Filippo (UGA cropped to its content: viewBox 52 47 182 112).
- Research & Projects page (`research.html`, 27/12/2026): intro, four research lines with icons (healthcare first), Ph.D. thesis block, "Current projects" and "Past projects" (by Filippo's participation, not by project end date). Each project: name, full name, description, rows Role / Period / Funding / Coordinator or Partners / Website (with icons), its publications as title links to `publications.html#id`. Project logos sit on the right of the name, in a 120×64 box (`logo-<id>.svg`, dark-mode version `logo-<id>-neg.svg`, official vector files provided by Filippo for all five logos; GAINAfrica uses the vertical logo cropped to viewBox 129 117 541 523, the icon-only version was provided but is not used; no PNG logos are used any more). AnTeA and Giustizia Agile have no logo: do not add institutional logos (ISS, Ministry) in their place.
- The menu with icons, the label "Research & Projects" and the second email exist so far only in `index.html` and `research.html`; the other pages still have the earlier menu until they are regenerated.

## CV

- `cv.html` links to two PDFs: `Bianchini_CV_EN.pdf` (English) and `Bianchini_CV_IT.pdf` (Italian), both opening in a new tab.
- To update a CV, upload the new PDF with the same name. The public PDFs must not contain home address, date of birth, gender or nationality.

## Content rules

The source of truth is the Researcher Master Database kept outside this repository (project "Profilo_personale_ricercatore"). Do not invent publications, roles, dates or numbers.

- Publications: only published works, accepted works with a verified author list, and public preprints. Nothing under review or submitted.
- Each publication is an `<li id="key">` in `publications.html`; the `id` is the anchor used by links such as `publications.html#bianchini2026aurora`. Badge class by type: no extra class = journal, `t-conf` conference, `t-ws` workshop or project paper, `t-chap` book chapter, `t-pre` preprint or abstract.
- Thesis supervision is shown only as totals, never with student names.
- Peer review: only journal names and counts, never manuscript titles.
- Publications page (`publications.html`, 27/12/2026): generated from `papers.bib` (25 entries). Short intro sentence; profile links without borders (Google Scholar, Scopus, ORCID, DBLP, with IDs); "list grouped by year (default) or by type, type filter, search by start of word over title, authors, venue, publisher, series, type, plus the acronyms RAG, LLM, SLM, KG, with highlighting. Each entry has a BibTeX button with copy. Downloads `Bianchini_publications.bib`, `.ris`, `.csv` are generated with the site (exporter: `pubexport.py`, which drops site-only fields such as pubtype, abbr, selected, code); with a filter or search active, the download contains only the entries shown. Without JavaScript the list is shown by year and the downloads still work.
- A-002 (LP-99, Environmental Epidemiology 10(2S), 2026): authors from Crossref, except "Matteo Macrì" in Crossref, which Filippo confirmed is Mattia Macrì.

- Software & Data page (`software.html`, 27/12/2026): short intro; "GitHub" section with four entries (Filo-White, LM-Healthcare – Filippo's own organization for language models in healthcare with Université Grenoble Alpes and Università Campus Bio-Medico di Roma, GAINAfrica-Coordination, DIAG-Sapienza-BPM-Smart-Spaces); "Software" with six repositories in the same layout as the projects (name, subtitle, description, GitHub button, rows Code / Publication(s) / Project); the Project row comes from the `project` field of the related publications in `papers.bib`; "Data" with ITAMed (figures from the thesis). Works under review (e.g. the Scientific Data dataset paper) are not listed.
- Header and menu (27/12/2026): no header bar. Pages other than the home show only the name at the top left, which scrolls away with the page; the home shows nothing there (the name is in the hero). The menu button is a red circle (--accent) with three white lines, fixed at the top right. From 1100 px up it sits in the right margin, outside the text column, so it never covers the text. Below 1100 px there is no margin: once the page is scrolled a thin white band (`.nav-band`) appears at the top and holds the button. The side panel opens from the right. The light/dark switch is in the side panel (next to the close button) and in the footer ("Dark mode" / "Light mode"). The class on `<html>` is `nav-r` (variant chosen by Filippo; `NAV` in the generator).
- The Publications page has no "Overview" chart any more (removed at Filippo's request).
- Body text is justified with hyphenation (home paragraphs and news, page intros, project descriptions, research lines, thesis block); lists, publication entries and fact rows stay left-aligned; the contact blocks at the end of the home stay centred. Below 600 px all text is left-aligned, because justified short lines open wide gaps.
- Edits made by Filippo directly on GitHub (27/12/2026) and kept in the generator: Software page, Filo-White line "My personal account, with the code of most of the software I have developed."; Research page, SAFE-CITIES: Filippo's dates (July 2024 – April 2025) are in the Role row; "Project period" keeps the official CORDIS dates (November 2022 – June 2025), as agreed on 27/12/2026.
- No name at the top left on any page (decision of 27/12/2026): the header is empty and only the red menu button is shown.
- Teaching page (`teaching.html`, 28/12/2026): short intro; "University courses" (San Raffaele, Tuscia) and "Tutoring and teaching assistance" (three Sapienza courses) in the same layout as the projects, with rows Role / Period / Programme (with CFU) / Instructor(s); "Seminars and training" as a dated list like the home news. No thesis supervision section (removed at Filippo's request).

