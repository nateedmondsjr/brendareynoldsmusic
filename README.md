# brendareynoldsmusic.com

Static one-page site for soul / smooth-jazz vocalist **Brenda Reynolds**.
No build step, no framework, no database — plain HTML, CSS and vanilla JS.

## Running it locally

Serve `public/` so that root-relative paths (`/assets/...` in `404.html`)
resolve:

```
cd public && python -m http.server 8000
# then open http://localhost:8000
```

## Deploying

GitHub holds the source. **Cloudflare Pages** serves the live domain and
redeploys automatically on every push to `main`. Both are free.

### 1. GitHub

```
git remote add origin https://github.com/<user>/brendareynoldsmusic.git
git push -u origin main
```

### 2. Cloudflare Pages

1. **Workers & Pages → Create → Pages → Connect to Git**, then pick this repo.
2. Build settings: framework preset **None**, build command **empty**, output
   directory **`public`**. There is no build step.

   The output directory matters. Cloudflare serves everything inside it and
   has no ignore file, so anything published is fetchable at the domain.
   `README.md` and `SESSION_LOG.md` live outside `public/` deliberately —
   they are internal notes and must not be served.
3. Deploy. It goes live at `<project>.pages.dev` inside a minute.
4. **Custom domains → Set up a domain**: add `www.brendareynoldsmusic.com`,
   then add `brendareynoldsmusic.com` so the apex redirects to `www`.

TLS is issued and renewed automatically.

### 3. DNS

Point the domain's nameservers at Cloudflare from the registrar. Cloudflare
then writes the records itself when the custom domains are added above —
nothing needs entering by hand.

### 4. Email — do not skip this

The old hosting account served web **and** mail, and it is suspended, so
`info@` and `booking@` bounce today. Every address in the contact section is
dead until this is done, which makes the section decorative.

**Cloudflare → Email → Email Routing**, then forward:

| Address                           | Forwards to  |
|-----------------------------------|--------------|
| `info@brendareynoldsmusic.com`    | a real inbox |
| `booking@brendareynoldsmusic.com` | a real inbox |

Cloudflare adds the MX and SPF records itself. It is free, and the destination
address has to confirm by email before anything routes.

Routing is forward-only — it does not let anyone *send* as those addresses. To
reply as `booking@`, add it as a "Send mail as" alias in Gmail, or pay for a
real mailbox (Zoho and Fastmail are both cheap).

### Falling back to GitHub Pages

`CNAME` and `.nojekyll` are GitHub Pages artifacts. Cloudflare ignores them;
they are kept so the site can be served from Pages instead without changes.
That route needs the Pages source set to `main` / `/docs` (rename `public/` to
`docs/` first, as Pages cannot serve an arbitrary folder), `www` as a CNAME to
`<user>.github.io`, and the apex as four A
records to `185.199.108.153` through `185.199.111.153`.

## Layout

```
public/                  everything that is served — and nothing else is
  index.html             the whole site (anchored sections)
  404.html               not-found page
  assets/css/site.css    all styles; palette lives in :root
  assets/js/site.js      mobile nav, scrollspy, gallery lightbox
  assets/img/            photography, cover art, favicon
  CNAME .nojekyll        GitHub Pages artifacts; inert on Cloudflare
  robots.txt sitemap.xml

README.md                this file          }  tracked in git,
SESSION_LOG.md           decisions and notes }  never published
```

## Editing content

Everything readable is in `public/index.html` — there is no CMS and nothing is
generated. Change the text, commit, push; Cloudflare redeploys in under a minute.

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
