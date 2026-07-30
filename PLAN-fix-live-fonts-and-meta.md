# PLAN: Fix broken pixel fonts on the LIVE portfolio + add SEO/social meta

> Repo: `/Users/stephydai/myroom-portfolio` · Branch: `redesign` (this is the branch Vercel deploys — do NOT switch to `main`, it holds the pre-redesign site)
> Live site: https://stephs-room.vercel.app
> Effort: ~30–45 min · Leverage: highest of all five plans (a live, recruiter-facing bug)

## Goal

1. The first Google Fonts `<link>` in `index.html` is missing `rel="stylesheet"`, so **'Pixelify Sans', 'Press Start 2P', 'Silkscreen', and 'VT323' never load** — on the live site right now, body text, the hero title, tooltips, nav buttons, tags, and blog dates all render in system fallback fonts instead of the pixel fonts the design is built around. Fix it.
2. `index.html` has **no meta description and no Open Graph / Twitter tags**, so sharing the portfolio link (to a recruiter, on LinkedIn) produces a bare, imageless preview. Add them plus an `og-image`.
3. `README.md` is still the default Vite template. Recruiters who click through from the portfolio to GitHub see boilerplate. Replace it.
4. Deploy and **verify on the live URL**.

## Exact files to touch

| File | Change |
|---|---|
| `index.html` | Add `rel="stylesheet"` to the first fonts link; add meta description + OG/Twitter tags |
| `public/og-image.png` | NEW — 1200×630 social preview generated from `public/room-cleanhd.png` |
| `README.md` | Replace Vite boilerplate with a real project README |

Do not touch `src/` in this plan.

## Steps (in order)

### Step 1 — Fix the font link
In `index.html`, find this block (currently ~line 16):

```html
    <link
      href="https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@400;500;600;700&family=Press+Start+2P&family=Silkscreen:wght@400;700&family=VT323&display=swap"
    />
```

Add `rel="stylesheet"` so it becomes:

```html
    <link
      href="https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@400;500;600;700&family=Press+Start+2P&family=Silkscreen:wght@400;700&family=VT323&display=swap"
      rel="stylesheet"
    />
```

⚠️ The **second** fonts link (M PLUS Rounded 1c) already has `rel="stylesheet"` — do not touch it, and do not end up with two `rel` attributes on the same tag.

### Step 2 — Generate the OG image (macOS `sips`, no installs needed)

```bash
cd /Users/stephydai/myroom-portfolio
sips --resampleWidth 1200 public/room-cleanhd.png --out public/og-image.png
sips -c 630 1200 public/og-image.png   # center-crop to 1200×630
sips -g pixelWidth -g pixelHeight public/og-image.png   # must print 1200 / 630
```

If the resampled height comes out *smaller* than 630 (room image wider than 1.9:1 — unlikely), instead resample by height first: `sips --resampleHeight 630`, then `sips -c 630 1200`.

### Step 3 — Add meta tags
In `index.html` `<head>`, directly after the `<title>` line, insert:

```html
    <meta name="description" content="Stephy Dai — CIS student at Bentley University. Explore my cozy pixel-art room: projects, blog, and resume." />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="Stephy Dai — cozy room" />
    <meta property="og:description" content="Explore my cozy pixel-art room: projects, blog, and resume." />
    <meta property="og:url" content="https://stephs-room.vercel.app/" />
    <meta property="og:image" content="https://stephs-room.vercel.app/og-image.png" />
    <meta name="twitter:card" content="summary_large_image" />
```

⚠️ `og:image` must be the **absolute** URL shown above — a relative `/og-image.png` will not work in link previews.

### Step 4 — Replace README.md
Overwrite `README.md` with (keep it this short; placeholder screenshot line is fine until one exists):

```markdown
# stephy's cozy room 🏠

My personal portfolio, styled as an explorable 8-bit isometric bedroom.
Hover and click the furniture — the piano, couch, avocado bean bag, and desk
each open a section (about, resume, projects, blog). Three themes: day / sunset / night.

**Live:** https://stephs-room.vercel.app

## Stack
React 19 + Vite. No UI libraries — hand-built overlay panels, hotspots, and pixel styling.
The room is a single pixel-art image with pre-composited hover-glow overlays per theme.

## Run locally
    npm install
    npm run dev
```

### Step 5 — Verify locally

```bash
npm run build && npm run preview
```

Open the preview URL and check the visual checklist in Acceptance Criteria below **before** pushing — the site has never actually rendered with these fonts, so layout must be re-checked (see Edge cases).

### Step 6 — Deploy and verify live

```bash
git add index.html README.md public/og-image.png
git commit -m "fix: load pixel fonts (missing rel=stylesheet), add SEO/OG meta, real README"
git push origin redesign
```

Vercel auto-deploys the `redesign` branch. Wait ~1–2 min, then:

```bash
curl -s https://stephs-room.vercel.app/ | grep -A1 "Pixelify"   # must show rel="stylesheet"
curl -s https://stephs-room.vercel.app/ | grep "og:image"        # must show the absolute URL
curl -sI https://stephs-room.vercel.app/og-image.png | head -3   # must be HTTP 200, image/png
```

If after 5 minutes the live HTML is unchanged, Vercel may not be watching this branch — stop and report that to Stephy rather than guessing at Vercel settings.

## Edge cases a weaker model would miss

1. **The layout has never been seen with the real fonts.** Because the link was broken, every page was designed/reviewed against fallback fonts. 'Press Start 2P' is dramatically wider than any fallback, and 'Silkscreen'/'Pixelify Sans' have different metrics. After the fix, these selectors change appearance (all in `src/App.css`): `body` (:163, Pixelify Sans), `.title` (:241, Press Start 2P), `.tooltip` (:620), `.nav-btn` (:672), `.scroll-cue` (:701), `.intro-bio` (:739), `.news-item h3/p` (:804/:813), `.panel-close` (:900), `.blog-date` (:1154), `.tag` (:1167), `.blog-back` (:1245), `.star` (:201). Check each for overflow/wrapping at desktop AND 375 px width. Elements using **'Minecraft' first** (a local font that already loads) are unaffected — don't "fix" those.
2. **Don't conclude the fonts are dead code and remove them** — the CSS references are real; only the `<link>` was broken.
3. **Deploy branch is `redesign`, not `main`.** Local `main` is the pre-redesign site; the remote only has `redesign`. Never merge or push `main`.
4. If any element truly breaks with the real fonts (e.g. `.title` overflows on mobile), the correct fix is a small `font-size` adjustment in that selector's existing `@media (max-width: 700px)` block — not removing the font.
5. `sips -c` takes `height width` (in that order), not width height.

## Acceptance criteria

- [ ] `curl -s https://stephs-room.vercel.app/ | grep Pixelify` output includes `rel="stylesheet"` (on the same tag).
- [ ] In a browser on the live site: the big "inside my room!" heading renders in Press Start 2P (blocky, all-caps look), hotspot tooltips render in Silkscreen, and body/intro text renders in Pixelify Sans. Compare against a screenshot taken before the change — they must visibly differ.
- [ ] No horizontal scrollbar and no text overflowing its card/panel at 1440 px and 375 px widths, on all three themes, with each of the 4 panels opened and the blog post view opened.
- [ ] `curl -sI https://stephs-room.vercel.app/og-image.png` → `200` and `content-type: image/png`; image is 1200×630.
- [ ] https://www.opengraph.xyz/ (or any OG preview tool) on the live URL shows title, description, and the room image.
- [ ] GitHub repo front page shows the new README with the live link.
