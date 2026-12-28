# hiddenerror-gov · hiddenerror.com

**Sovereign AI for civic records and permits.** We deploy private, fine-tuned AI models inside government
servers to automate land deed verification, title checks and permit approvals, without citizen
records ever leaving the agency.

This repo is the public website: plain HTML and CSS, no build step, no scripts, no web fonts, no tracking.

```
public/
  index.html          the page
  404.html            any unknown address
  styles.css          black ground, bone text, one pale-lime light
  pattern.svg         tile pattern for og.png (made by scripts/pattern.mjs)
  logo.svg, favicon.svg (made by scripts/logo.mjs), apple-touch-icon.png, og.png (link preview)
  _headers            security headers, read by Cloudflare
  robots.txt, sitemap.xml
scripts/
  pattern.mjs         redraws pattern.svg (seeded)
  cases.mjs           writes the three "10 checks to 2" cards into index.html (refuses duplicate checks)
  logo.mjs            draws the hiddenerror fern in black and white: logo.svg and favicon.svg
wrangler.toml         Cloudflare: serves public/ on hiddenerror.com and www.hiddenerror.com
```

## Preview

`npx serve public`, then open http://localhost:3000.

## Deploy

```sh
npx wrangler login    # once
npx wrangler deploy
```

## Deploy on every push

`.github/workflows/deploy.yml` checks the pages for broken local links and runs `wrangler deploy` on each
push to `main` (or by hand: Actions → Deploy hiddenerror.com → Run workflow). It needs one
**repository secret**, `CLOUDFLARE_API_TOKEN`: a Cloudflare API token made from the
"Edit Cloudflare Workers" template, with this account and the `hiddenerror.com` zone.
