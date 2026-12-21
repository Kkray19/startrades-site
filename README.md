# Star Trades website

The static site for [startrades.org](https://startrades.org), hosted on GitHub Pages.
It is plain HTML and CSS with a few lines of JavaScript (the mobile menu and the Discord
link). There is no framework, no build step and no tracking.

## Pages

| URL | File |
| --- | --- |
| `/` | `index.html` |
| `/plans/` | `plans/index.html` |
| `/terms/` | `terms/index.html` |
| any missing page | `404.html` |

Old Wix addresses redirect to the new pages: `/pricing-plans/plans-pricing`,
`/pricing-plans/list` and `/plans-pricing` go to `/plans/`, and `/general-4` goes to `/terms/`.
Those redirect pages live in folders with the same names.

## Editing content

- **Text:** open the page's `index.html` and edit the words between the tags. The header and
  footer are repeated in every page (`index.html`, `plans/index.html`, `terms/index.html`,
  `404.html`), so change all four when you edit them.
- **Discord invite link:** set `DISCORD_INVITE_URL` in `assets/js/config.js`. While it is empty,
  the button on the Plans page says "Discord invite coming soon".
- **Team photos and other images:** put the new file in `assets/img/` and update the `src` and
  `alt` in the page. Keep photos small (the team photos are 480 × 480 JPEGs).
  Full-resolution originals from the Wix site are kept in `assets/img/original/`.
- **Colors and fonts:** `assets/css/style.css`. The colors are at the top (`:root`);
  the neon green is `--green: #39ff14`.
- **Terms and Services:** the legal text was copied word for word from the Wix site.
  Don't change it without checking with whoever is responsible for it.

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

Fonts are self-hosted from Google Fonts under the SIL Open Font License
(licenses in `assets/fonts/`): Syne, Wix Madefor Text, Lato and Trirong.
