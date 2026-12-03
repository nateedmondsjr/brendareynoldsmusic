# brendareynoldsmusic.com

Static one-page site for soul / smooth-jazz vocalist **Brenda Reynolds**.
No build step, no framework, no database — plain HTML, CSS and vanilla JS.

## Running it locally

Open `index.html` in a browser, or serve the folder so that root-relative paths
(`/assets/...` in `404.html`) resolve:

```
python -m http.server 8000
# then open http://localhost:8000
```

## Deploying to GitHub Pages

1. Create an empty repo on GitHub (e.g. `brendareynoldsmusic`).
2. `git remote add origin https://github.com/<user>/brendareynoldsmusic.git`
3. `git push -u origin main`
4. Repo **Settings → Pages → Build and deployment**: source = *Deploy from a branch*,
   branch = `main`, folder = `/ (root)`.
5. Under **Custom domain**, enter `www.brendareynoldsmusic.com`, then tick
   **Enforce HTTPS** once the certificate is issued.

`CNAME` already holds the custom domain. `.nojekyll` stops Jekyll from
processing the folder.

### DNS records at the registrar

| Type  | Name  | Value                   |
|-------|-------|-------------------------|
| CNAME | `www` | `<user>.github.io`      |
| A     | `@`   | `185.199.108.153`       |
| A     | `@`   | `185.199.109.153`       |
| A     | `@`   | `185.199.110.153`       |
| A     | `@`   | `185.199.111.153`       |

The four A records make the apex redirect to `www`. Hosting is free; GitHub
issues and renews the TLS certificate automatically.

## Layout

```
index.html            the whole site (anchored sections)
404.html              not-found page
assets/css/site.css   all styles; palette lives in :root
assets/js/site.js     mobile nav, scrollspy, gallery lightbox
assets/img/           photography, cover art, favicon
CNAME .nojekyll       GitHub Pages config
robots.txt sitemap.xml
```

## Editing content

Everything readable is in `index.html` — there is no CMS and nothing is
generated. Change the text, commit, push; Pages redeploys in under a minute.

To restyle, edit the custom properties at the top of `site.css`. Any new
colour pair must stay at or above 4.5:1 contrast.

## Accessibility

Built to WCAG 2.1 AA: semantic landmarks, one `h1`, skip link, unique and
non-redundant accessible names, visible focus on every control, keyboard-operable
nav and gallery (`<dialog>`-based, with a no-JS link fallback), `prefers-reduced-motion`
honoured, and a `forced-colors` fallback. Re-check contrast after any palette change.

## Assets that could not be recovered

The previous site was **MotoCMS 3**, and the hosting account is suspended, so the
content here was recovered from the Internet Archive. These files were never
archived and are missing:

- `operator3000x3000.png` — "Operator" single cover. Never captured at any
  timestamp; a styled typographic placeholder stands in for it.
- Chameleon Entertainment logo — never captured standalone, but it appears
  inside `assets/img/cd-label-hold-on-to-love.png` (the CD face artwork) and
  could be traced from there if a vector is needed.
- Store badge bitmaps (deliberately replaced with real text buttons)

Recovered on a second pass, after an initial download failure was wrongly
read as "never archived" — all five are status 200 in the CDX index:

- `label-we-got-the-funk-1979.png` — the 1979 UK Sugar Hill 45 label
- `g-blue-stage.jpg`, `g-social-3.jpg` — photographs, now in the gallery
- `cd-label-hold-on-to-love.png` — CD face artwork (held, not placed)
- one duplicate crop of the South band photograph (not used)

Drop the originals into `assets/img/` if they turn up.

## Content still to confirm

See `SESSION_LOG.md` for the list of factual inconsistencies carried over from
the old copy.
