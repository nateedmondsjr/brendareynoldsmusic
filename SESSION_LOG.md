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
