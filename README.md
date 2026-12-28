# hiddenerror-gov · hiddenerror.com

**AI for City Hall. Owned by City Hall.** We deploy private, fine-tuned AI models inside government
servers to automate land deed verification, title checks and permit approvals, without citizen
records ever leaving the agency.

This repo is the public website: plain HTML and CSS, no build step, no scripts, no web fonts, no tracking.

```
public/
  index.html          the page
  404.html            any unknown address
  styles.css          black ground, bone text, one pale-lime light
  pattern.svg         hero tile pattern (made by scripts/pattern.mjs)
  icon.svg, apple-touch-icon.png, og.png (link preview)
  _headers            security headers, read by Cloudflare
  robots.txt, sitemap.xml
scripts/
  pattern.mjs         redraws pattern.svg (seeded)
wrangler.toml         Cloudflare: serves public/ on hiddenerror.com and www.hiddenerror.com
```

## Preview

`npx serve public`, then open http://localhost:3000.

## Deploy

```sh
npx wrangler login    # once
npx wrangler deploy
```
