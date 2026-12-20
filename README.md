# Kyle Wallace — Portfolio

Personal portfolio site. Plain HTML/CSS/JS — no build step, no dependencies.

## Layout

- `index.html` — all site content (single source of truth)
- `styles.css` — dark theme, responsive; palette lives in `:root`
- `script.js` — mobile nav, scroll-reveal, hero typewriter (`PHRASES` array)
- `assets/` — `portrait.svg` (JPEG embedded as base64 data-URI inside an SVG, so the whole repo stays pure text), `favicon.svg`
- `../portrait-master.jpg` — original full-res photo (outside the repo, kept as source)

## Local preview (WSL)

```bash
wsl -d Ubuntu -- python3 -m http.server 8123 --bind 127.0.0.1 --directory /mnt/c/Users/Kyle/Docs/lmsBionicProjects/Portfolio/portfolio
```

Open <http://localhost:8123> (WSL2 forwards localhost to Windows automatically).

## Deploy (GitHub Pages)

Live at **https://kwwallace.github.io** (repo `kwwallace/kwwallace.github.io`).
Push the contents of this folder to the repo's default branch; GitHub Pages serves it.

## Content sources

All copy derived from Kyle's resumes (Dec 2025 CS graduate, Coastal Carolina
University) and his GitHub profile. Nothing invented — if a claim isn't in a
resume or repo, it isn't on the site.
