# Sample primary school website

A Marathi and English website for a made-up village primary school. The school, people, dates and contact details are fictional, and every picture is a drawing.

Five pages in each language: home, about, activities, notices, admission and contact. Plain HTML, CSS and a little JavaScript, with no tracking and nothing loaded from other sites.

## Change the content

1. Edit `school.mjs`. All text, notices, staff and contact details are in that one file.
2. Run `node build.mjs`. It needs only Node.js and writes the pages into `docs/`.
3. Commit and push. The host serves the `docs/` folder.

For a real school, set `demo: false`, set `siteUrl` to its own address, and replace the pictures in `docs/img/` using the same file names (1200×900 for scenes, 400×400 for staff, 1200×630 for `share.jpg`).

Colours are the variables at the top of `docs/assets/site.css`. The sample pictures come from `tools/images.mjs`, which needs Playwright.

## Before publishing a real school

- Get the school's written permission, and parents' consent for any photo of a child.
- Never commit student records, parents' phone numbers or private documents.

Fonts: Shala Sign (modified from Yatra One) and Mukta, both under the SIL Open Font License. Licences are in `docs/assets/fonts/`.
