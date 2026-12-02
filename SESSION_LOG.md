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
| Phone numbers | All dropped. The only number on the old site (+1 215.529.5801) was Nate's |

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
