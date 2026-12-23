# Star Trades website

The static site for [startrades.org](https://startrades.org), hosted on GitHub Pages.
It is plain HTML and CSS with a few lines of JavaScript (the Discord link). There is no
framework, no build step and no tracking.

## Pages

| URL | File | What it is |
| --- | --- | --- |
| `/` | `index.html` | Home |
| `/plans/` | `plans/index.html` | Curriculum (the 16-week plan) |
| `/terms/` | `terms/index.html` | Terms |
| any missing page | `404.html` | |

Old Wix addresses redirect to the new pages: `/pricing-plans/plans-pricing`,
`/pricing-plans/list` and `/plans-pricing` go to `/plans/`, and `/general-4` goes to `/terms/`.
Those redirect pages live in folders with the same names.

## Editing content

- **Text:** open the page's `index.html` and edit the words between the tags. The header and
  footer are repeated in every page (`index.html`, `plans/index.html`, `terms/index.html`,
  `404.html`), so change all four when you edit them.
- **The 16 weeks:** the week titles appear twice, on the home page and on the Curriculum page
  (which also lists the topics), so change both. The wording comes from the team's
  curriculum document in Google Docs, which the Curriculum page links to.
- **Discord invite link:** set `DISCORD_INVITE_URL` in `assets/js/config.js`. While it is empty,
  the Curriculum page says "Discord invite coming soon". Once a link is there, a
  "Join the Discord" button takes its place.
- **Team:** each person on the home page is one `<article class="person">` with a photo, a name,
  one short line and the full bio inside `<details>`. To add someone, copy a whole block.
  Keep the short line under about 95 characters.
- **Photos:** the site uses `.webp` files in `assets/img/`. Team photos are cropped to 4:5 with
  the face in the upper middle, in two sizes (480 pixels wide, and up to 960 if the original
  allows). Keep full-resolution originals off the site: everything in this repo is public.
  `assets/img/original/` holds only the original logo files.
- **Terms:** legal text. Don't change it without checking with whoever is responsible for it.

## Design

`assets/css/style.css` starts with the three rules behind the design, then the colors:

- Green `#1fc050` is the brand color and phase 1 of the course. Pink `#ffb3d4`, vermilion
  `#f04e23` and wine `#5b1a3d` are phases 2, 3 and 4. Use them only for their phase.
- Colors fill whole sections. Text is near-black on every color except wine, where it is white.
  Don't use the green for text on white: it is too light to read.
- One typeface, Special Gothic. Headings use its narrow width.
- The logo is the main image. Photos of the team appear only in "About us" on the home page.
  No stock or generated images.
- The logo is `assets/img/star.svg` (black) and `assets/img/star-green.svg` (green, for black backgrounds).

## Links

Links between pages are relative (`plans/`, `../terms/`), so the site works both at
`https://startrades.org/` and at `https://kkray19.github.io/startrades-site/`.
Only `404.html` uses root paths (`/assets/...`), because GitHub Pages serves it at any depth.

## Previewing locally

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000/>.

## Deploying

GitHub Pages publishes the `main` branch, root folder (Settings → Pages → Build and deployment →
Deploy from a branch → `main` / `/ (root)`). Commit and push to `main`; the site updates
in a minute or two. You can watch progress in the repository's **Actions** tab
("pages build and deployment").

`CNAME` holds the custom domain (`startrades.org`). Don't delete it, or the custom domain is
removed from the Pages settings.

## Credits

Special Gothic is self-hosted under the SIL Open Font License
(license in `assets/fonts/OFL-SpecialGothic.txt`).
