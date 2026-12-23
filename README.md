# Filippo Bianchini: personal website

Static site (HTML + CSS, no build step, no external scripts) published with GitHub Pages at <https://filo-white.github.io>.

Content follows the Researcher Master Database of the "Profilo_personale_ricercatore" project: update the database first, then the site.

## Structure

| File | Page |
|---|---|
| `index.html` | Home: bio, news, selected publications, contact |
| `research.html` | Research lines and projects (current and past) |
| `publications.html` | Publications grouped by type |
| `software.html` | Software and datasets |
| `teaching.html` | Courses, tutoring, thesis supervision, seminars |
| `talks-service.html` | Talks, program committees, journal reviewing |
| `cv.html` | CV page with links to the English and Italian PDFs |
| `Bianchini_CV_EN.pdf`, `Bianchini_CV_IT.pdf` | CV in English and Italian (public versions, without home address or date of birth) |
| `404.html` | Page shown for missing URLs |
| `style.css` | All styles (colours are the variables at the top) |
| `roboto-*.woff2` | Roboto font files (SIL Open Font License) |
| `CLAUDE.md` | Conventions for editing the site with Claude Code |
| `profile.jpg`, `favicon.png`, `apple-touch-icon.png` | Profile photo and icons |
| `sitemap.xml`, `robots.txt` | For search engines |

All files are in the main folder with no subfolders so the whole site can be uploaded from the GitHub website with "Add file → Upload files".

The header (menu) and footer (profile links) are repeated in each HTML file: when you change one, change it in all of them.

## Editing

- **News:** copy a `<li>…</li>` line in the News list of `index.html` (newest first; keep about five).
- **New publication:** copy an `<li id="…">…</li>` block in the right section of `publications.html`. The `id` is the anchor used by links such as `publications.html#bianchini2026aurora`. If it should appear on the home page, copy it into "Selected publications" too.
- **New PC membership or talk:** copy a `<li>…</li>` line in `talks-service.html`.
- **New project:** copy an `<article class="project">…</article>` block in `research.html`.
- **Colours:** change the variables at the top of `style.css`.
- **After editing the CSS:** raise the version in `style.css?v=…` in all HTML files (e.g. `v=1` → `v=2`), otherwise browsers keep showing the old cached style.
- **Photo or CV:** upload `profile.jpg` or `Bianchini_CV_EN.pdf` / `Bianchini_CV_IT.pdf` with Add file → Upload files, using the same name so it replaces the old file. The public CV must not contain home address or date of birth.
- **New page:** add it to the menu of every page and to `sitemap.xml`.

## Local preview

Open `index.html` in a browser, or run `python -m http.server 8000` and go to <http://localhost:8000>.

## Publishing

Every push to the `main` branch updates the site within a minute or two
(Settings → Pages → Deploy from a branch → `main`, folder `/ (root)`).

```sh
git add -A
git commit -m "Update site"
git push
```
