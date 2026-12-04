# Session log — brendareynoldsmusic.com rebuild

## 2026-12-02 — Recovery and rebuild

### Starting state

`www.brendareynoldsmusic.com` serves a cPanel **Account Suspended** page
(`/cgi-sys/suspendedpage.cgi`). The live site is gone.

The old site was **MotoCMS 3**, not WordPress — the markup carries
`moto-widget-*` classes and `mt-content/` + `mt-includes/` directories (a
rename of WordPress's `wp-` convention), on theme `mt-1036`. It was already a
single page with anchored sections, so there was no database content to
migrate.

Recovered from the Internet Archive. CDX showed only `/` was ever captured as
HTML, confirming the one-page structure. Working from the 2026-07-22 snapshot;
2024 and 2018 snapshots pulled for comparison.

27 of 39 images recovered. 12 were never archived (see README).

### Decisions

| Decision | Choice |
|---|---|
| Hosting | GitHub Pages, free, custom domain + auto TLS |
| Contact form | Dropped — static hosting can't process a POST. Contact cards with `mailto:` instead, no third-party dependency |
| Stale copy | Restructured as released catalogue. "Summer 2019 single" and "upcoming release" framing removed from page structure |
| Contacts | Jachin James / Chameleon Ent. only. Nate Edmonds, Chris Clay and Traci Brown removed from contact blocks at the owner's request |
| Phone numbers | All dropped. The only number on the old site was a personal one and does not belong on a public page |

Nate Edmonds is **retained in the biography** — the Galloway bio describes him
as the musician who brought Positive Force to Joe & Sylvia Robinson's label.
That is historical record, not contact information.

### Silent corrections

Unambiguous spelling only, no facts touched:
`addiition`→`addition`, `phenominal`→`phenomenal`, `Initally`→`Initially`,
`Dennis Jonson`→`Dennis Johnson`, `Porter Carroll III`→`Porter Carroll Jr.`
(the Atlantic Starr member, and what the old photo caption used).

### Open questions for the owner

1. **The `@brendareynoldsmusic.com` mailboxes are probably dead.** The hosting
   account that served both web and mail is suspended. `info@` and `booking@`
   will bounce until mail is re-pointed (Google Workspace, Zoho, or a forwarder
   at the registrar). Until then the contact section is decorative.
2. **"Jachin James" spelling** — the old site spells it this way consistently
   (foreword byline and bio). Owner was unsure. Confirm.
3. **Factual error carried over verbatim.** Brenda's letter says Bob Baldwin's
   Sony Innovators Award led to "signing a deal with Atlantic Records music
   mogul Sylvia Robinson." Sylvia Robinson was All Platinum / Sugar Hill, not
   Atlantic. Left as written — it is her statement. Flag if it should change.
4. **Operator cover art** is missing and shows a typographic placeholder.
5. **Press quote dates** (2018, 2019) were dropped from the quote attributions
   so they don't date the page. Restore if preferred.
6. Press photos carry a "Traci with an 'I'" watermark — these are watermarked
   proofs. Credit is given in the hero and footer. Unwatermarked originals
   would be better if licensed.

### Launcher

`Booth.bat` (OneDrive Desktop): option **10 = Websites** added, with a submenu
whose option 1 opens `C:\dev\Websites\brendareynoldsmusic`. LF endings
preserved; backup at `Booth.bat.bak`.

## 2026-12-02 — Layout review pass

Three-pass review of ordering and tonal arc.

**Order.** Was Hero → Credentials → Music → Press → Story → Gallery → Contact.
Press (32 words) was an orphan between Music and Story, interrupting
"hear it → know her", and Contact arrived cold off a wordless gallery with
nothing vouching for her. Press relocated to sit directly above Contact as a
lead-in: `--ink-3` ground, top border only, reduced vertical padding so it
bonds downward. Music-before-Story and Gallery-after-Story both kept.

**Tone.** Dark foundation kept — it is correct for the genre and it is what
makes 18 stage photographs and the cover art read. Two faults fixed:

1. The ink family was violet-cast (`#0d0b12` / `#15111d` / `#1d1829`). Warmed
   to brown-black (`#120f0c` / `#1b1613` / `#26201a`). Cold dark reads
   austere; warm dark reads intimate. The `--violet` token was declared but
   never referenced — removed.
2. All seven sections sat within ~3% lightness of each other, so the intended
   tonal variation was invisible. Story now runs on a light "paper" ground,
   giving the page a dark → dark → light → dark → dark arc.

Story carries 1,486 words — 76% of the page's prose — against one image, so
visual density collapsed where reading demand peaked. The light ground is the
fix for that fatigue; inline photography in the bio flow is still outstanding.

Hero scrim was opaque enough to hide most of the photograph (0.86 vertical /
0.80 horizontal). Eased to 0.80 / 0.70 with a faster falloff.

**Contrast.** All values verified before use (`scratchpad/contrast.js`). Body
16.9:1, muted 9.2:1, gold 8.3:1 on the warm ink; 15.8:1, 6.6:1 and 4.7:1 on
paper. The trap caught: `--gold-bright` is **2.02:1 on cream** and fails, so
the light section uses `--gold-deep` (`#8a6420`). The pale gold focus ring is
also invisible on cream, so `:focus-visible` is overridden to `--paper-ink`
inside Story.

## 2026-12-02 — Bio photography, foreword order, archive re-check

### Correction to the recovery record

The earlier claim that 12 images "were never archived" was wrong for five of
them. They are status 200 in the CDX index; the original download simply
failed and the failure was misread as absence. Re-pulled successfully:

| File | What it is |
|---|---|
| `positive-force-we-got-the-funk-sugar-hill.png` | **The 1979 UK Sugar Hill 45 label**, SH 102 |
| `brendaguitar_2017-11-27-19-51-25.png` | Unwatermarked live shot under blue light |
| `fullsizerender.jpg` | Social photograph, 4032x3024 |
| `brendalogo_...png` | CD face artwork for *Hold On To Love* |
| `the-south-wise-guy-...jpg` | Duplicate crop of the South band photo |

Operator's cover art genuinely was never captured — confirmed against the full
83-row CDX index for the domain. The Chameleon logo was never captured
standalone either, but it is embedded in the CD face artwork.

The Sugar Hill label is the most valuable item recovered. It carries the
writing credit **(B. Reynolds, A. Williams, N. Edmonds)** and the production
credit **Nate Edmonds, Sylvia Robinson, Billy Jones** — documentary evidence
of Brenda's co-writing credit, and independent confirmation that Sylvia
Robinson's involvement was Sugar Hill, not Atlantic (see open question 3). It
is now the artwork on the "Positive Force — the album" release card, replacing
a candid snapshot that was standing in for cover art.

### Alt text corrected after viewing the images

Three gallery images were described from filename rather than content and were
wrong. Files renamed to match what they actually show:

- `g-archive-1.jpg` → `g-jazz-cruise.jpg` — not an archive photo; a present-day
  smooth jazz cruise event
- `g-archive-2.jpg` → `g-stage-jumpsuit.jpg` — not "early career"; a modern
  stage shot under an LED rig
- `g-vintage-record-wall.jpg` → `g-1970s-snapshot.jpg` — not a record wall; a
  faded 1970s snapshot of Brenda flanked by two friends

**Open question:** the identification in `g-1970s-snapshot.jpg` is inferred
from context and era, not confirmed. The owner should verify who is pictured
and when before the caption "The early years" stands.

### Bio photography

Three figures now break the 1,486-word bio, placed on narrative beats rather
than at even intervals: the existing stage portrait early; the 1970s snapshot
immediately before the flashback to Harrisburg and the early years; the Bob
Baldwin stage photograph immediately before the return to the present, where
the text names him. Both promoted images were removed from the gallery so no
image and no alt text appears twice.

### Foreword order

The foreword by Jachin James now sits **above** Brenda's message in the aside.
It was last, which contradicted its own name, and its opening sentence is the
cleanest one-line statement of who she is on the page. Brenda's letter ends
with "Yours truly" and now closes the section in her own voice.

It was deliberately **not** promoted into the main column or above the
Galloway bio. Jachin James is Brenda's husband (per the bio) and CEO of
Chameleon Entertainment, which is also the management contact and the source
of one of the two press quotes. Galloway, an independent music journalist, is
the credible voice and should keep the lead.

## 2026-12-03 — Published

Live at **https://www.brendareynoldsmusic.com** (apex also serves).

### Stack

| Layer | Choice |
|---|---|
| Source | `github.com/nateedmondsjr/brendareynoldsmusic` (public) |
| Host | Cloudflare Workers static assets — not classic Pages |
| DNS | Cloudflare (`jobs` / `nucum.ns.cloudflare.com`) |
| Registrar | GoDaddy — registration only, nameservers delegated away |
| Mail | Cloudflare Email Routing, forward-only |
| Cost | Nothing beyond domain renewal |

Pushes to `main` redeploy automatically in about 30 seconds.

### Decisions made during deployment

**`public/` split.** Cloudflare has no ignore file and serves everything in the
output directory, so `README.md` and `SESSION_LOG.md` would have been fetchable
at the live domain. The site moved into `public/`; notes stay at the repo root.
Verified against the live domain: both return 404.

**`wrangler.jsonc` committed.** The build was regenerating it every deploy,
which left `not_found_handling` unset and served a bare Cloudflare 404 instead
of the styled page. Pinned, along with `html_handling`, `workers_dev` (false,
once the custom domain was live) and `preview_urls`.

**Commit authorship rewritten** to the owner's GitHub noreply address before
the first push, so a personal address never entered a public history. Backup
refs dropped and the reflog expired; zero occurrences remain.

**A personal phone number was redacted** from this log before publishing — it
had survived in a note explaining why it was removed from the site.

Note for future entries: this file is public. No personal addresses, phone
numbers or inbox names belong in it.

**Nine stale DNS records deleted** on import, all pointing at the suspended
cPanel host `72.167.204.24`: apex and `www`, plus `mail`, `cpanel`, `whm`,
`webdisk`, `webdisk.admin`, `admin` and `www.admin`. The last six were cPanel
artifacts that also advertised admin endpoints.

**`www` kept as the canonical hostname.** Canonical tag, og:url, sitemap and
the `CNAME` file all point there, and the old site ran on `www` for years, so
existing inbound links are preserved. The apex is attached as a second custom
domain and serves the same content. A 301 apex → www redirect rule is still
worth adding but is not required; the canonical tag already resolves it.

### Open

1. **Email verification pending.** The forwarding destination must click
   Cloudflare's confirmation link. Until then `info@` and `booking@` route
   nowhere. MX and DKIM records are live; SPF was still syncing.
2. **Routing rules not yet created** — blocked on the verification above.
3. **The 1970s photograph is unidentified.** The owner could not confirm who is
   pictured, so the alt text and caption now describe only what is visible.
   Restore the attribution if Brenda or Jachin confirms it.
4. **The Sylvia Robinson / Atlantic Records line stays as written** — owner's
   decision, 2026-12-03. It is Brenda's own statement. Note that the 1979 Sugar
   Hill label now published further up the same page contradicts it.
5. **Operator cover art still missing** — never archived. See below.

### GoDaddy hosting — closed out

The suspended cPanel account was still reachable (ports 2083 and 21 open, files
almost certainly intact). **The owner decided on 2026-12-03 not to retrieve
them.** Do not re-raise it.

Consequences, accepted:

- The **Operator cover art stays a typographic placeholder** permanently.
- There is **no Chameleon Entertainment logo** asset.
- Press photography keeps the "Traci with an I" watermark; the clean proofs are
  not available.
- Any mail left in the old mailboxes is gone.

There turned out to be **no hosting plan left on the GoDaddy account** — Web
Hosting is empty and GoDaddy is upselling a WordPress trial, so the cPanel
account had already been cancelled or purged. Nothing to cancel. The suspended
page still answering on 72.167.204.24 is the shared server, not an account.

The GoDaddy account now holds **only the domain registration** (Full
Protection, paid through 2028-10-31). It carries the Cloudflare nameserver
delegation and must not be cancelled.


### Verified live — 2026-12-03

| Check | Result |
|---|---|
| `https://brendareynoldsmusic.com/` | 200 |
| `https://www.brendareynoldsmusic.com/` | 200 |
| TLS | valid on both; cert covers apex + wildcard |
| Missing page | styled 404, not a Cloudflare error |
| `/SESSION_LOG.md`, `/README.md`, `/wrangler.jsonc` | 404 on both hostnames |
| `brendareynoldsmusic.nateedmondsjr.workers.dev` | 404 — `workers_dev` disabled |
| MX | route1/2/3.mx.cloudflare.net, all live |
| DKIM | `cf2024-1._domainkey` published |
| SPF | `v=spf1 include:_spf.mx.cloudflare.net ~all` published |

Mail DNS is complete. The only outstanding step is in the Cloudflare UI: the
forwarding destination must confirm Cloudflare's verification email, then two
routing rules (`info`, `booking`) plus the catch-all need creating. Until then
the contact section renders correctly but mail does not route.

## 2026-12-03 — Registrar cleanup

The registrar account now holds **only the domain registration**. The old
cPanel hosting plan was already gone from it, and an unused commerce product
has been removed. Nothing else there is load-bearing.

### Operational warning: do not let the registrar "repair" MX records

A dormant **Email Forwarding** product still exists at the registrar. It cannot
work — mail delivery is delegated to Cloudflare, and the MX records point at
`route1/2/3.mx.cloudflare.net` exclusively. The product never sees a message.

If the registrar offers to fix, restore or repair MX or DNS records "so email
forwarding works again", **decline**. Accepting would repoint mail away from
Cloudflare and break Email Routing. The MX records are not misconfigured; they
are deliberately pointed elsewhere, and the registrar has no way to know that.

The same applies to any "your email isn't working — click to fix" prompt.

Before cancelling that forwarding product, open it and record its rules. It is
the only surviving record of which addresses the old site published and where
they forwarded, and may list addresses beyond `info@` and `booking@` that are
still worth recreating in Cloudflare.

## 2026-12-03 — ADA review (3 passes) and presentation fixes

Reviewed `public/index.html`, `site.css` and `site.js`. Neither a local server
nor the browser extension was available in this session, so everything below
was found by static analysis and by computing contrast arithmetically. **No
fix here has been confirmed in a rendering engine** — the items marked
*verify* need a look in a real browser.

### Reported bugs

| Symptom | Cause | Fix |
|---|---|---|
| "Released & streaming now" wraps, orphaning "now" | `.section > .shell > h2 { max-width: 18ch }`, and the heading is 24 characters | `24ch` + `text-wrap: balance` |
| Not obvious the EP track list scrolls | nothing said so | `.player-note` hint; iframe 380→520 |
| Playing a track loses the track selection | Spotify's embed replaces the list with a now-playing view and offers no way back | "Back to the full track list" button reloads the frame from `data-src`; announced via `role="status"` |
| "Listen to these tracks & millions more on Spotify" laid out wrong | *verify* — the embed was stretched to the full 1100px shell, far wider than Spotify builds the card for | `.player-frame { max-width: 44rem }` |

The reset button is `hidden` in the markup and unhidden by JS, so it never
appears dead with scripting off.

### Found during review

| # | Issue | Fix |
|---|---|---|
| P3 | `<address>` nested in `<p>` — invalid. The parser closed the `<p>` early, leaving an empty styled paragraph that knocked the third contact card out of line | unwrapped |
| P4 | global `:focus-visible` set `border-radius: 2px`, squaring the round social pills on focus | dropped; outlines follow the element's own radius |
| P5 | no `scroll-margin-top`, so anchored sections landed under the 4.5rem sticky header | `5.5rem` on `main[id], section[id]` |
| P6 | `theme-color` `#0d0b12` did not match `--ink` `#120f0c` | aligned |
| P7 | `.release-art-fallback` glow was violet `rgba(163,148,208,…)` on a palette the file declares warm brown-black | gold |
| P8 | gallery forces 4:3 `object-fit: cover`; a 9:16 portrait kept only its middle sliver, i.e. the torso | `object-position: 50% 30%` |
| P9 | a two-line lightbox caption pushed the figure past the dialog's 92vh cap, and the dialog is `overflow: visible` | reserve `6rem` instead of `4.5rem` |

### Accessibility

| # | Issue | Fix |
|---|---|---|
| A1 | 16 gallery buttons were named only by the photo description, with no sign they open a larger view. The no-`<dialog>` fallback built its label from `data-caption`, which duplicated names — "In the studio." and "Live in performance." each sit on two photographs | `<span class="vh">View larger: </span>` in each button; dropped the fallback's `aria-label` so the moved-in children name the link. All 16 names now unique |
| A2 | `aria-current="true"` reads as a bare "current" | `"location"`, the value for a position within a page |
| A3 | skip link targeted a non-focusable `<main>` | `tabindex="-1"` |
| A4 | share image had no text alternative | `og:image:alt`, `twitter:image:alt` |
| A5 | fallback art label described a missing file rather than the artwork | reworded |
| A6 | **WCAG 1.4.11 failure.** `--line` is **1.43:1** against its ground. Fine on a card or divider, but on `.btn-ghost`, `.btn-small`, `.nav-toggle` and the social pills the border is the only thing showing a control is there, and those need 3:1. `.btn-all`'s gold border was 2.91:1 | new `--line-control` at `rgba(245,241,232,0.38)` → **3.24–3.30:1** on `--ink`/`--ink-2`/`--ink-3`; `.btn-all` 0.5→0.62 → **3.81:1**. `--line` left as-is for the decorative hairlines |

Text contrast was already sound: all 20 text/background pairs in use measure
4.66:1 or better, the worst being `--gold-deep` on `--paper`. The file's
header claim holds for text — it was silent on non-text contrast, which failed.

Checks that passed with no change: no duplicate ids, every ARIA and anchor
reference resolves, heading levels never skip, all 25 images carry `alt`,
reduced-motion honoured, forced-colors fallback present, focus never removed.

### Orphans and corrections — resolved at the owner's instruction

- **Orphan, both ends.** `cd-label-hold-on-to-love.png` had no reference and
  `.inline-figure-label` had no element — the same orphan seen from each side:
  a label figure styled and never placed. Placed in the bio beside the sentence
  that names Chameleon, whose mark the label carries. Kept rather than deleted
  because the archive recovery got only 27 of 39 images; a surviving one is not
  thrown away. Every image asset is now referenced and every CSS class used.
  - Note on the styling: `.inline-figure-label img { border: 0 }` zeroes the
    border width, so the later, more specific `.section-story .inline-figure img`
    rule restoring `border-color` has nothing to paint. The label renders
    unframed, which is what a round disc wants.
- "Today **it** Snowed" → "Today **It** Snowed", matching the sidebar and the
  release card. Title case is correct for a song title.
- "Keswick **Theater**" → "Keswick **Theatre**" — the Glenside, PA venue's own
  spelling.

Both wording changes sit in copy attributed to A. Scott Galloway and were
flagged rather than changed silently; the owner directed the fix. They fall
under the same rule as the earlier pass: unambiguous spelling only, no facts
touched.

### Still left alone

- `og:image` is the 499×501 square cover, but `twitter:card` is
  `summary_large_image`, which wants 1200×630 and will crop. Needs a new asset.
- Target size: `.footer-credit a` ("Back to top") is ~22px tall, under WCAG
  2.2's 24px. It is an inline link in a paragraph, which 2.5.8 exempts.

## 2026-12-03 — Social card and README correction

Closes the two items the review left open.

### `og:image` was the wrong shape

`twitter:card` is `summary_large_image`, which wants 1200×630, but `og:image`
pointed at the 499×501 square cover — so every share cropped it. Added
`public/assets/img/og-card.jpg` at 1200×630, plus `og:image:type`, `:width`
and `:height`, and alt text that describes the card rather than the old cover.

**Composed, not generated.** This represents a real artist and a real release,
so nothing was invented: the card lays the actual EP cover beside type set in
the site's own palette (`--ink`, `--cream`, `--gold`, `--gold-bright`,
`--muted`) and in Georgia and Segoe UI — the installed fallbacks already named
in `--font-display` and `--font-body`, so the card matches the page.

`tools/build-og-card.ps1` is committed so the card stays reproducible instead
of being an unexplainable binary. It prints measured text widths and flags
overflow rather than relying on the author's eye. `tools/` is outside
`public/` and is not served.

Two defects were caught by looking at the render rather than trusting the
code: GDI+ measures a lone space as ~0 wide under `GenericTypographic`, so
"SMOOTH JAZZ" came out "SMOOTHJAZZ" when drawn glyph-by-glyph for letter
tracking — spaces are now measured in context; and the name at 42pt left 12px
of right margin, so it dropped to 38pt.

`apple-touch-icon` still points at the square cover, which is correct — an
icon wants square.

### README described the wrong host

It documented **Cloudflare Pages**, with a dashboard walkthrough for creating
a Pages project. The site has run on **Cloudflare Workers static assets**
since deployment (`SESSION_LOG.md` above, and `wrangler.jsonc`). The two look
alike in the dashboard and take different settings, so the page was actively
misleading.

Rewritten: deploy is "push to `main`", the live URLs are stated, and the
`wrangler.jsonc` settings are tabulated with the reason each is pinned —
particularly `not_found_handling`, whose absence previously served a bare
Cloudflare 404 instead of the styled page. The stale step numbering (1–4,
where steps 1 and 2 no longer existed) is gone.

The "Falling back to GitHub Pages" section is unchanged and still correct:
`CNAME` and `.nojekyll` are inert on Cloudflare and kept deliberately.

## 2026-12-03 — Player sizing, back-to-top, and the first browser-verified pass

Playwright installed at `C:\dev\.claude-tools` (deliberately outside this repo,
which advertises no build step and no dependencies). Everything below is
**measured in a real browser**, not inferred — the first pass in this project
that can say that.

### The reset button was the wrong fix, and broken

Removed. The owner was right on both counts.

It did not work: `removeAttribute('src')` blanks the iframe, and re-setting the
identical URL does not reliably trigger a fresh navigation, so clicking it gave
an empty frame. Worse, it should never have existed — it treated a symptom.

Measured the embed directly: its header is a fixed **208px** and each track row
is **51px**, *identical at 704px and 343px wide*. The album has **9 tracks**, so
the last row's bottom sits at 208 + 9x51 = **667px**.

| iframe height | tracks fully visible |
|---|---|
| 520 (previous) | **6 of 9** |
| 700 (now) | **9 of 9** |

Clicking a track and re-counting rows: **12 before, 12 after**. The list
survives playback. An earlier probe reported "list replaced" — that was a bad
filter (`/^\d/`), which stops matching the playing row once its track number is
swapped for a playing indicator. There is no drill-in, so there is nothing to
return from and no control is needed.

The original complaint was never about losing the list. It was the list being
cut off two-thirds of the way down.

### Back to top did nothing

`id="top"` sat on `.site-header`, which is `position: sticky`. A pinned sticky
element is already at the viewport top, so the browser had nowhere to scroll.

Removed the id. With no element holding it, the HTML spec routes `#top` to the
top of the document. Verified: scrolled to 11434px, clicked, landed at 0. The
wordmark uses the same target and now works too.

### Copyright year

Already dynamic; now proven rather than assumed. Overrode the page clock to
**2031** and **2027** and confirmed the rendered year followed both. The
hardcoded `2026` is only the no-JS fallback.

### Embed width

Kept at 44rem. Full shell width (1104px) strands each track's duration far
from its title and reads worse. Stated plainly: the specific
"Listen to these tracks & millions more on Spotify" misalignment reported
earlier **could not be reproduced** in a logged-out browser at either width, so
the cap is justified on layout grounds, not as a confirmed fix for that string.

### Now verified in a browser for the first time

| Check | Result |
|---|---|
| "Released & streaming now" | **1 line**, 824px @ 52px |
| Spotify embed | 704x700, all 9 tracks, no inner scrolling at 1440 **and** 375 |
| CD-label figure | renders, 384px shown from a 446px source |
| Back to top / wordmark | 11434 -> 0 |
| Copyright year | follows a faked 2031 and 2027 clock |
| Console errors | none |

`tools/` note: the Playwright install lives outside the repo on purpose, so
`node_modules`, `package.json` and a lockfile never enter it.

## 2026-12-03 — Three-pass bug review

Browser-driven throughout (Playwright). Passes: runtime JS behaviour;
resources and payload; outbound links and error pages.

### Fixed

| # | Issue | Severity |
|---|---|---|
| 1 | `404.html` `<main>` had no `tabindex="-1"`. It carries the same skip link as the home page, which was fixed earlier — the 404 page was missed. | real, low |
| 2 | Lightbox close ran `dialogImg.src = ''`. Setting an empty `src` historically resolves against the document URL and re-requests the page as an image. Modern Chromium does not (measured: zero stray requests), so this is defensive, not a live defect. Now `removeAttribute('src')`. | nit |
| 3 | JSON-LD carried no `image`, so rich results had nothing to show. Points at the new share card. | real, low |

### Important — needs the owner's decision

**1. Two outbound links are dead.** Confirmed in a real browser, not by
status code alone.

| Link | State | Used |
|---|---|---|
| `brendareynolds.hearnow.com` | **404** — "HearNow - 404 Mroww?" | **3x**: the "All platforms" button, the *We Got The Funk 3000* card, the social list |
| `instagram.com/brendareyn/` | **"Profile isn't available"** | 2x: social list and JSON-LD `sameAs` |
| `facebook.com/WeGotTheFunk3000/` | fine — 200, "Brenda Reynolds Music", 219 followers | — |

Facebook returns 400 to `curl` but 200 to a browser; it is bot-blocking, not
broken. Worth remembering before trusting a status code on a social host.

Not changed, and deliberately not guessed. A replacement HearNow URL could not
be found, and inventing an Instagram handle risks linking to a stranger's
account — worse than a dead link. **The owner needs to supply both, or say to
remove them.** A primary "All platforms" call to action that 404s is the most
damaging defect on the site.

**2. The page ships 3.46 MB, all of it images.** Gallery thumbnails are served
at up to **6.1x** their displayed size — a 1600px file rendered at 261px.

| | |
|---|---|
| total | 3.46 MB over 28 requests |
| images | 3.46 MB over 24 files |
| heaviest | `label-we-got-the-funk-1979.png` at **573 KB** |

Every `data-full` is byte-identical to its thumbnail `src`, so each visitor
downloads full-resolution art for all 16 gallery images whether or not they
open one.

Recommended: generate ~600px derivatives, use `srcset`/`sizes` for the grid,
and keep the full file for the lightbox to fetch on click. Roughly 2 MB saved.

The 573 KB PNG must become **WebP, not JPEG** — it has genuine transparency
(32bpp ARGB, 1629 sampled pixels below full alpha; the record label is a disc
with transparent corners), so a JPEG would fill those corners with a solid
colour against the card.

### Verified clean, no change needed

Lightbox open / close / reopen, focus entering the dialog and returning to the
opening button, Escape. Mobile nav open, close on link choice, Escape, and
reset when the viewport leaves the breakpoint. Anchored sections clear the
sticky header (112px at 375px wide). Live 404 returns a real 404 and renders
styled with Fraunces. Every other outbound link resolves 200. No JS errors in
any pass.

## 2026-12-03 — Deployed 5c8d687

Pushed to `main`; Cloudflare Workers picked it up. The edge served the previous
build for the first two polls, then revalidated — all three changed markers
confirmed live (JSON-LD `image`, `404.html` `tabindex="-1"`,
`removeAttribute('src')` in site.js). Re-verified against the live URL with the
same client that does the checking: 10/10 layout checks pass, 12/12 runtime
checks pass, no console errors, 404 route returns a real 404 status.

Still open, both needing the owner's input: `brendareynolds.hearnow.com` 404s
and is linked 3x including the primary "All platforms" CTA, and
`instagram.com/brendareyn/` reports "Profile isn't available" (social list plus
JSON-LD `sameAs`). No replacement URLs guessed. Separately, the page ships
3.46 MB of images with gallery thumbnails up to 6.1x their displayed size;
~600px derivatives with `srcset` would save roughly 2 MB, and
`label-we-got-the-funk-1979.png` must go to WebP rather than JPEG because it
has genuine alpha.

## 2026-12-03 — Removed the dead links

Owner confirmed neither destination exists, so both were removed rather than
repointed. Five link occurrences plus one orphaned rule:

- JSON-LD `sameAs` lost the Instagram entry (still parses; Spotify, Apple and
  Facebook remain).
- The "All platforms" button left the Hold On To Love row, which now shows
  Spotify, Apple Music and Amazon Music.
- "We Got The Funk 3000" lost its whole `<p class="release-links">` rather than
  keeping an empty row. A release card with no links already existed
  (Positive Force), and all three cards still measure 713px.
- The social list lost Instagram and HearNow, leaving Facebook and Spotify.
- `.btn-all` was used once, on the removed button, so the rule went with it.

Also fixed a desktop-only orphan found while looking at the result: the booking
address broke as "…musicmusic.co" / "m" in the three-column contact grid. A
`<wbr>` after the `@` in both addresses moves the break to "booking@" /
"brendareynoldsmusic.com". `<wbr>` adds nothing to the text content, so the
accessible name and copy-paste are unchanged.

Verified: 29 static checks, 12 runtime checks, all 24 images decode, no empty
block elements, no console errors. Two earlier FAILs were harness artifacts,
not site defects -- lazy images report `naturalWidth` 0 until scrolled into
view over `file://`.

## 2026-12-03 — Earning its place, then a three-pass review

### Removed

- **Management and Booking were the same person at the same company.** Jachin
  James / Chameleon Entertainment appeared twice, differing only by inbox. Now
  one "Management & booking" card carrying both addresses, each labelled with
  what it is for.
- **The Spotify entry under "Follow Brenda."** It pointed at an album, not a
  profile, and was the third copy of that URL on the page. The standalone
  `.social` block went with it; Facebook now sits in the contact grid as a
  "Follow" card, which keeps the grid at three.
- **The unattributed quote in the Management card** ("Music that is melodically
  warm and natural, that connects with the emotions of the listener and takes
  them on a musical journey."). It is a mission statement, not contact
  information. Kept here in case it should move into the foreword.
- **`.contact-note` and `.social-list` CSS**, orphaned by the above, including
  the stale `.social-list a` entry in the forced-colours block.
- **The Operator placeholder tile's `role="img"` label.** It announced
  "Placeholder artwork for the single Operator" directly above an `h4` reading
  "Operator" and a meta reading "Single" -- the same words twice. Now
  `aria-hidden`.
- **Album URLs from JSON-LD `sameAs`.** `sameAs` means identity; an album page
  does not identify an artist. Facebook stays there, and both releases are now
  proper `MusicAlbum` entries with `albumReleaseType`, `byArtist` and their own
  `sameAs` links.

### Pass 1 -- semantics, ARIA, contrast

Composited every text node's real background through its ancestors and scored
it: no 1.4.3 failure. One `h1`, one `main`, every section named, every
interactive element named, no two links sharing a name but differing in target.
Gallery button names read from the real accessibility tree, not the markup --
16 unique. Heading outline has no skips.

The focus-indicator check reported the Spotify embed as having no ring. False:
tabbing with real keystrokes moves focus into the embedded document, which
draws its own. Programmatic `.focus()` never matches `:focus-visible` on a
cross-origin iframe. The check now excludes it and says why.

### Pass 2 -- presentation at 1440 / 1100 / 768 / 375

**The `h1` was clipped on every phone width.** `Brenda&nbsp;Reynolds` was one
unbreakable token, so it overflowed the hero's `overflow: hidden` instead of
wrapping: 30px lost at 375px, 67px at 320px. The non-breaking space is gone;
the name now stacks on two lines up to 414px and sits on one from 480px. It had
`text-wrap: balance` all along, which the `&nbsp;` had made useless.

Orphans: `.release-meta` left "mixes" alone at 1100px and 375px,
`.player-note` left "it." alone at 375px. Both balanced, along with
`.feature-meta` and `.section-intro`.

WCAG 2.5.8: the contact links and "Back to top" were 16-19px tall. Padding on
an inline link grows the hit area without changing the line box, so all four
widths now pass with no layout shift.

### Pass 3 -- content, metadata, dead weight

Meta description was 194 characters and would have been truncated in a search
result; rewritten at 155. Every outbound URL is now linked exactly once -- no
destination repeats. No sentence repeats verbatim. 404 keeps the skip link,
focus target, noindex and shared stylesheet.

### Known, not changed

- `data-full` equals the thumbnail `src` on all 16 gallery items, so the
  lightbox refetches the same file. Either populate it with real full-size
  derivatives or drop the attribute and read the thumbnail's own `src`.
- 3.55 MB of images. ~600px derivatives with `srcset` would save roughly 2 MB;
  `label-we-got-the-funk-1979.png` (573 KB) needs WebP, not JPEG, because it
  has genuine alpha.
- `apple-touch-icon` points at the 499px album cover rather than a 180x180
  asset.
- The photography credit appears four times: hero overlay, footer, and two
  figcaptions. Left alone -- credits are not mine to thin out.
- Six gallery captions are duplicates in pairs ("In the studio.", "Live in
  performance.", "With friends and collaborators."). Accessible names stay
  unique because the alt text differs.

### Follow-up to pass 2

Balancing the metas moved the break but left the separator leading the next
line ("U.K. CLUB SINGLE" / "· FOUR MIXES"). Each separator is now bound to the
word before it with a non-breaking space, so a line can only break after it.
Checked at 1440 / 1100 / 768 / 480 / 375 / 320: no meta overflows, which is the
failure mode the `h1` had.

### Deployed and verified

`978cae8` and `958c8ba` are live. The edge served the previous build for five
polls before revalidating. Re-run against the live URL afterwards: static
structure, pass 1, pass 2, pass 3, runtime and the layout suite all clean, no
console errors.

## 2026-12-03 — Own track list driving the Spotify embed

### Why

The owner reported that on desktop, pausing inside the embed surfaced a Spotify
window they had to close before they could pick another song.

Measured inside the live embed: four outbound links to
`open.spotify.com/...?go=1`, one of them the Spotify logo at (654,31) -- a
**24x22px** target about 100px above the 48px transport button -- plus the
album title, the artist name, and a full-width "Play on Spotify" bar at y=971
that our 700px window clipped but which still existed.

Clicking play then pause **logged out** does not navigate anywhere; verified.
So the behaviour is logged-in only and could not be reproduced here. Two
candidates remain: a mis-click on one of those links, or Spotify handing
logged-in playback to the installed desktop app. The second is widely reported
and has no official fix.

### What was built

Our own nine-row track list drives the embed through Spotify's
[iFrame API](https://developer.spotify.com/documentation/embeds/references/iframe-api).
Track URIs were read out of the embed's own payload. The embed becomes an 80px
transport bar instead of a 700px panel, and it keeps Spotify's branding visible
-- the conservative reading of their embed terms, which were **not** read.

- `sandbox="allow-scripts allow-same-origin allow-presentation"` on the embed.
  Without `allow-top-navigation` or `allow-popups` that frame cannot navigate
  the page away or open a window. Verified that playback still works both with
  the plain embed and with the API-created one.
- The list is `hidden` in the markup and unhidden only once a controller
  exists, so with JS off the full 700px embed remains the whole experience.
  Verified with JavaScript disabled.
- `createController` **replaces** the element it is given, so a MutationObserver
  re-applies the id, title and sandbox to the iframe Spotify swaps in.
- Each row is a button named "Play <title>", becoming "Pause <title>" while it
  plays; `aria-current` marks the active row; a visually hidden `role="status"`
  region announces changes. Keyboard verified: Enter starts, Space pauses,
  Tab moves on.
- Tracks run on into the next one automatically.

### Three-pass bug review of the new code

**Pass 1 found two real defects, both fixed:**

1. `playback_update` fires several times a second, and the handler repainted
   and rewrote the live region every time: **12 rewrites in 10 seconds for 2
   distinct messages**, which screen readers re-announce. Now gated on an
   actual state change -- 12 rewrites became 2, and aria writes 108 became 18.
   Pause and resume still announce.
2. When the **last** track's preview ran out, its row kept saying "Playing"
   indefinitely. The embed stops without ever setting `isPaused`, so the state
   key never changed and nothing repainted. The end of the list now paints
   "Ended" and announces it, and the list stays usable afterwards. Confirmed by
   letting a preview actually run out, not by reasoning about it.

**Pass 2:** clean at 1440 / 1100 / 768 / 375 / 320. No clipped rows, no row
under the 24px target minimum, tallest row 73px at 320px.

**Pass 3:** no duplicate ids after the iframe swap, still one iframe, still six
outbound anchors, no console errors or popups. Static, accessibility, content
and runtime suites all clean.

### Still unresolved

Logged-out visitors get **30-second previews** (`duration: 29713 ms`); that was
already true. And if the owner's problem is the desktop-app handoff rather than
a mis-click, this change may not fix it -- Spotify still decides where the audio
plays. Self-hosting the audio is the only certain fix and needs the files.

## 2026-12-03 — Player moved beside the track list

The owner asked for the player on the right of the music rather than under it,
so it stays visible while reading the list.

`.player-layout` is a two-column grid above 62rem: list on the left, Spotify
panel on the right at 22rem, the panel `position: sticky` at `top: 5.5rem` so
it clears the header. Measured: the panel pins at 88px and stays on screen for
the whole time the list is, releasing only when the list ends, which is how
sticky works inside its container. Below 62rem it stacks as before.

Both the split grid and the panel crop are **script-only classes**
(`is-split`, `is-live`). Without JS the markup is still the single full-width
700px embed.

### Sizing the panel: three wrong answers before the right one

Spotify draws its card from a fixed ladder -- 80 / 152 / 232 -- and reserves
roughly 48px of slack beneath it. Measured by creating the controller at five
heights with a fresh load each time:

| asked for | card drawn | dead space |
|-----------|-----------|------------|
| 152 | 80 | 72 |
| 200 | 152 | 48 |
| 232 | 152 | 80 |
| 280 | 232 | 48 |
| 352 | 232 | 120 |

So 352 left a 120px empty strip inside the panel, which looked like a bug.
Shortening the **iframe** to the card height did not help: Spotify re-measures
and drops to the next card down, which is why 232 yielded a 152 card. The fix
is to ask for 280, let it draw its 232 card, and crop the slack with the
**wrapper** -- the iframe still reports 280 and keeps the big card. Confirmed
232 at 1440 / 1100 / 768 / 375 / 320, with zero visible slack.

### Three-pass review of this update

**Pass 1 (behaviour):** no-JS still hides the list and keeps the 700px embed,
with no split class. With JS: play, pause, jump, keyboard Enter, auto-advance
(fired at ~35s) and end-of-list ("Ended" plus the spoken notice) all correct.
Live region still writes twice in nine seconds, so the earlier fix survived.
Sticky verified by stepping the scroll and watching the panel pin at 88.

**Pass 2 (layout):** clean at 1440 / 1100 / 768 / 375. No overflow, no clipped
rows, every target over the minimum.

**Pass 3 (integration):** no duplicate ids after the iframe swap, one iframe,
six outbound links, no horizontal overflow, no console errors or popups.
Static, accessibility, content and runtime suites all clean.

One static check had to be updated rather than the site: it asserted
`.player-frame { max-width: 44rem }`, and the cap now lives on
`.player-layout`. The intent is unchanged and is still asserted.

### Deploy state at session close

`67dc049` is on `origin/main` and the working tree is clean, but Cloudflare had
**not built it** when the session ended. Checked with cache-revalidation headers
against the page, the CSS and the JS:

| asset | marker looked for | found |
|-------|------------------|-------|
| index.html | `player-layout` | no |
| site.css | `is-split`, `is-live` | no |
| site.js | `PANEL_BOX` | no |

The live build is `033a4ee` -- it has the track list (9 `class="track"` rows,
`loadUri`, `onSpotifyIframeApiReady`) but not the split layout. Every response
came back `CF-Cache-Status: HIT`, CSS on `ETag "8e5fe401d4312799fb21be049d47daf8"`.

Earlier pushes today went live in 1-5 minutes, so a 20-plus minute wait is not
normal. There is **no `.github/workflows`** in the repo, so the deploy runs
through Cloudflare's dashboard-configured **Workers Builds** git integration,
which cannot be inspected from here; `gh` is not installed on this machine
either. Next step is the owner's Cloudflare dashboard: Workers & Pages ->
brendareynoldsmusic -> Deployments, to see whether the build is queued or failed.

Nothing is wrong with the code. The three-pass review above passed against the
local files, and the same files are what is committed.

### Still open

- **Which Spotify interruption is it?** Awaiting the owner's answer: does a
  **desktop application** appear (a handoff, which the sandbox does not fix) or
  a **browser tab** (a mis-click on the 24x22px logo link, which it does)?
- **Self-hosted audio** remains the only certain fix for the handoff and the
  only way past the 30-second preview ceiling. Blocked on audio files.
- **Images**: 3.55 MB, srcset unstarted, `label-we-got-the-funk-1979.png` needs
  WebP not JPEG, `data-full` duplicates the thumbnail on all 16 gallery items,
  `apple-touch-icon` points at the 499px cover.

## 2026-12-03 — Player panel fills the content column

`67dc049` did reach the live site in the end (the Workers build was simply slow;
nothing was wrong with it). But the owner was right that the right-hand side was
wasted: the split grid carried `max-width: 62rem`, so inside the 1104px content
column the panel stopped **112px short** of where the feature body above it and
the release cards below it end. The panel lined up with nothing.

Removed the cap on the split layout (`max-width: none` -- the 44rem cap belongs
to the stacked layout only) and widened the panel from 22rem to 24rem. The
panel's right edge now matches the rest of the page exactly:

| viewport | columns | panel right | cards right |
|----------|---------|-------------|-------------|
| 1920 | 680 + 384 | 1512 | 1512 |
| 1440 | 680 + 384 | 1272 | 1272 |
| 1280 | 682 + 384 | 1192 | 1192 |
| 1100 | 595 + 384 | 1056 | 1056 |
| 992  | 499 + 384 |  952 |  952 |

No horizontal overflow at any width; stacking below 62rem unchanged.

Re-verified after the change: sticky still pins at 88, clicking track 3 plays and
labels it "Pause ...", no console errors. Static, accessibility and layout suites
all clean.

### Not a bug: the clipped card title

The Spotify card shows "Only Baby (feat." cut off. That is Spotify's own
`Marquee_container`: the title needs 342px and the card gives it 144px at 22rem
(176px at 24rem), so Spotify scrolls it rather than truncating. Reaching 342px
would need a panel around 550px wide, which is not worth it -- and our own track
list already shows every title in full beside it.

### Verified live

`67d02e2` deployed quickly, unlike the previous commit. Checked against the live
site, not the local files:

| viewport | columns | panel right | cards right | |
|----------|---------|-------------|-------------|---|
| 1920 | 680 + 384 | 1512 | 1512 | aligned |
| 1440 | 680 + 384 | 1272 | 1272 | aligned |
| 1100 | 595 + 384 | 1056 | 1056 | aligned |

`player is-live is-split` at all three, no horizontal overflow.

### Closing state

Working tree clean, `origin/main` at `67d02e2`, nothing unpushed.

Lesson worth keeping from this round: the owner reported "still sits on bottom"
and the first instinct was to call it a stale cache. It *was* a stale cache --
but checking properly meant rendering the live page and looking at it, and that
turned up a real flaw (the 112px dead strip) that no PASS/FAIL check had caught,
because every check asserted behaviour and none asked whether the thing lined up
with the page around it.

Still open, unchanged:

- **Which Spotify interruption is it?** Desktop application (a handoff, which
  the sandbox does not fix) or browser tab (a mis-click, which it does)?
- **Self-hosted audio** -- the only certain fix for the handoff and the only way
  past the 30-second preview ceiling. Blocked on audio files.
- **Images**: 3.55 MB, srcset unstarted, `label-we-got-the-funk-1979.png` needs
  WebP not JPEG, `data-full` duplicates the thumbnail on all 16 gallery items,
  `apple-touch-icon` points at the 499px cover.

## 2026-12-03 — Operator cover art

The Operator tile had no art: it rendered a CSS placeholder
(`.release-art-fallback`) with the title set in Fraunces. Owner asked for a
cartoon of Brenda as an old-fashioned switchboard operator, with the title
lettered into the image.

### Character

Asked for a Betty Boop. Declined that specific character -- active, enforced
trademark, and this page carries streaming and store links, which is the use
that draws a takedown. Built an original 1930s rubber-hose character instead,
drawn from Brenda's own `cover-hold-on-to-love.jpg` close-up (cropped free of
its baked-in text first, so the model did not copy that typography). Era and
register without the exposure, and the likeness is hers rather than someone
else's.

When the owner later asked for more of that style, the same line held: the
styling -- flat cel paint, even-weight ink line, rounded forms, noodle arms --
is free to use; the face is not. Of four restyled variants the cutest had
drifted into that character's actual design (oversized round eyes, button nose,
bow lips, head-to-body ratio) and was rejected for the one that keeps Brenda's
cheekbones, nose and lip shape.

### Generation

`google/nano-banana-2.1/edit` via fal, 2K square, face photo as the identity
reference. Chosen over Seedream and GPT-Image for reference likeness plus
in-image typography in one pass.

### Three passes

1. **Composition** -- four variants. Rejected one for title letters colliding
   with her head, one for drifting sepia off the site palette. Picked on
   likeness and on surviving downscale to tile size.
2. **Detail** -- found white cartoon gloves with fingers merged into mittens
   (also wrong: operators worked bare-handed) and an unresolved lower hand.
   Fixed by targeted edit. One variant in that round silently reverted, so each
   crop was checked rather than the model's claims trusted.
3. **In-page** -- rendered the real page, both colour schemes, screenshotted the
   tile in the grid, ran `pass1-a11y.js` clean.

### The miss

Shipped it, and the owner came back with *there are 3 hands in the image*. There
were. Her shoulder ran to a hand near her waist, then a **separate** forearm
continued to the hand on the shelf, plus the hand on the plug. The pass-2 "fix"
had deleted a stray fingernail and declared it done -- the crop used to verify
was tight enough to show the symptom and too tight to show the extra limb
underneath it.

Rebuilt rather than patched (style was changing anyway), with an explicit
two-arms/two-hands constraint and sparser cords so limbs could not tangle.
Verified by tracing each arm unbroken from its own shoulder at full resolution.

Same shape as the last round's lesson, one level down: that time a PASS/FAIL
check missed what looking at the page caught; this time looking at the *right
region* missed what looking at the *whole figure* caught. Zoom to confirm a
detail, but judge anatomy at the scale the limb actually spans.

### Title text kept

Owner floated dropping the `<h4>Operator</h4>` as redundant now the word is in
the art. Kept it: the We Got The Funk 3000 cover also has its title baked in and
still carries its `h4`, so dropping only this one breaks a pattern already on the
page. It is also a real heading -- screen readers navigate by heading, and image
text is not selectable, searchable or translatable.

### Shipped

| file | change |
|------|--------|
| `public/assets/img/cover-operator.webp` | new, 1000x1000, 98 KB |
| `public/index.html` | placeholder tile to `<img>` + alt; `image` added to the Operator JSON-LD |
| `public/assets/css/site.css` | 24 dead `.release-art-fallback` lines removed |

WebP not JPEG: 98 KB against 248 KB at matched quality, and JPEG rings visibly
around flat colour and hard black outlines. Image payload now ~3.67 MB.

Full-resolution 2048px master lives outside the repo in the session scratchpad;
it is the only source large enough to upscale to the 3000x3000 that Spotify and
Apple Music want, so it needs copying somewhere durable if that artwork is ever
wanted.

Note: two `Session autosave` commits (`4e1fbfd`, `0465057`) captured this work
and pushed it before it could be committed under a descriptive message. History
not rewritten, since both were already on `origin/main`.

## 2026-12-04 — Owner's cover pick, caption review, contact addresses

### Cover swapped to the owner's choice

Owner reviewed all sixteen generated variants and picked
`round1-composition-2` -- the first-round composition, semi-realistic rather
than the rubber-hose restyle. Swapped in as `b067a52`, 1000x1000 WebP, 119 KB.
Alt text updated for the pose and the white gloves.

Anatomy traced at full scale before shipping this time, per the lesson from the
last round: both arms run unbroken from shoulder to hand, two hands total. No
repeat of the extra limb.

Known flaw, accepted: in the title, "OPERA" is cream and "T-O-R" turns gold,
with the O partly behind her hair. That colour break is not a design choice, it
is the model losing contrast against her head. Invisible at the 339px the tile
renders at. Fixable with a targeted edit if it ever grates.

### Art archive

All sixteen generations plus the face reference now live outside the repo at
`C:\Users\Admin\Pictures\brenda-operator-art\` (~82 MB), named by round. The
2048px master is `operator-FINAL-master-2048.png` -- the only source big enough
to upscale to the 3000x3000 Spotify and Apple want for single artwork. Not in
git: too large, and nothing on the site references it.

### Hold On To Love disc label caption

Owner asked whether the `figcaption` "The disc label, carrying the Chameleon
Entertainment mark." earns its place. It does not, and it is the odd one out:
the page's other three captions all carry a photo credit, a date or an
identification. This one restates what the alt text already says *and* what the
paragraph directly above it just explained, so the Chameleon mark lands three
times in a row. It also costs a screen reader user a double announcement, since
`figcaption` is commonly used as the figure's accessible name and the detailed
`alt` is read as well.

Recommended deleting the line. Safe to remove -- the caption rule stands alone
and the centred treatment comes from `.inline-figure-label`. **Not yet done**,
left for the next change so it does not burn a deploy on its own.

### Apex domain is fine

A bare `brendareynoldsmusic.com` written into an email read as "not working."
It was not the site: apex and `www` both return 200 and serve the real page,
confirmed by title tag. Mail clients simply will not linkify text with no
scheme. Nothing to fix here -- worth remembering before chasing a DNS ghost.

### Open: published contact addresses are dark

`booking@brendareynoldsmusic.com` and `info@brendareynoldsmusic.com` are both
published in the contact section, but a verification step with the mail host is
still outstanding and until it completes neither address delivers. The site is
currently advertising two addresses that go nowhere. Worth confirming before
anything drives traffic at the contact section.

### Note on commit hygiene

A `Session autosave` process in this environment commits and pushes
working-tree changes on its own (`4e1fbfd`, `0465057` captured the cover art
work under generic messages before it could be committed deliberately). History
was not rewritten, since both were already on `origin/main`. Worth knowing: work
here may land on the remote under an autosave message rather than a descriptive
one.
