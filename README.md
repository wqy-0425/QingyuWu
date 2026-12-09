# Qingyu Wu — Personal Website (CSI205TC, Question 2)

A static single-page personal site for Question 2 of the CSI205TC Networking
and Distributed Computing coursework. It is hand-written HTML, CSS and vanilla
JavaScript — no frameworks, CDNs, webfonts or external images — so it renders
identically offline and on GitHub Pages.

## File map

| Path | Purpose |
| --- | --- |
| `index.html` | Single-page site: hero, about, skills, projects and contact |
| `css/style.css` | Full stylesheet: design tokens, light/dark themes, responsive layout |
| `js/main.js` | Theme toggle, smooth scroll, scroll-spy, back-to-top and copyright year |
| `assets/avatar.svg` | Hand-authored geometric SVG avatar, also used as the favicon |
| `404.html` | Styled not-found page linking back to `index.html` |
| `README.md` | This file |

## Preview locally

Run a static server from the `site/` directory:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000 in a browser.

## Publish with GitHub Pages

1. Push these files to the public repository `QingyuWu.github.io` under the `QingyuWu` account.
2. In **Settings → Pages**, set **Deploy from a branch** and choose `main` / `/ (root)`.
3. GitHub serves the site at `https://qingyuwu.github.io/`.

## Placeholder content

Every name, email, profile link and project description here is fictional placeholder text. Replace "Qingyu Wu", the `mailto:` address, the GitHub URL, the avatar and the project write-ups with your own details before submitting. The footer year updates automatically.
