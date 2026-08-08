# FULL METAL COFFIN — Fan Site

A static, terminal/sonar-themed landing page for **FULL METAL COFFIN**, a co-op submarine simulator on Steam.

> **Disclaimer:** This is an unofficial, fan-made website. It is **not affiliated with, endorsed by, or sponsored by Titanite, Mantle Array, or Xenith** (the developers/publisher of FULL METAL COFFIN), or by Valve Corporation. FULL METAL COFFIN, its name, logo, and all related media are trademarks and property of their respective owners. This project exists purely to help promote the game.
>
> Official Steam page: <https://store.steampowered.com/app/3529670/FULL_METAL_COFFIN/>

## About

Single-page static site covering the game's hook, core systems, screenshots, system requirements, and an FAQ — built to be fast, dependency-free, and easy to deploy anywhere.

No framework, no build step, no package manager. Plain HTML, CSS, and vanilla JS.

## Structure

```
index.html          Page markup and content
css/style.css        Design system (terminal/sonar theme)
js/main.js            Boot sequence, nav, lightbox, scroll-spy
assets/               Images and favicon
robots.txt            Crawler rules + sitemap reference
sitemap.xml           Sitemap for search engines
```

## Running locally

No build required — open `index.html` directly in a browser, or serve the folder with any static file server, e.g.:

```
python -m http.server 8080
```

## Deployment

Plain static files, so any static host works out of the box (GitHub Pages, Netlify, Vercel, Cloudflare Pages, etc.) — just point the host and DNS at this repo.

## Credits

Key art and screenshots are sourced from the official FULL METAL COFFIN Steam store page. All game content, trademarks, and imagery belong to their original owners.
