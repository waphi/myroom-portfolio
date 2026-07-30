# PLAN: Cut the portfolio's image payload (~23 MB of PNGs → target <1.5 MB first load)

> Repo: `/Users/stephydai/myroom-portfolio` · Branch: `redesign` (the deployed branch)
> Live site: https://stephs-room.vercel.app
> Prerequisite: do PLAN-fix-live-fonts-and-meta.md first (it also touches `index.html`/deploy; doing this second avoids conflicts).

## Goal

`public/` ships ~23 MB of PNGs. The room scene alone is 15 images (base room + 4 hover overlays, × 3 themes) at 1.3–1.6 MB **each**. All 5 images for the current theme are mounted eagerly in JSX, so first paint pulls ~8 MB; switching themes pulls ~7 MB more. Convert the 15 room images to **lossless WebP** (pixel art compresses extremely well losslessly), lazy-load below-the-fold images, and verify the live site loads fast without any visual change.

## Exact files to touch

| File | Change |
|---|---|
| `scripts/optimize-images.mjs` | NEW — sharp-based converter |
| `package.json` | add `sharp` to devDependencies + `optimize:images` script |
| `src/App.jsx` | `roomSrc()` returns `.webp`; add `loading="lazy"` to below-fold imgs |
| `public/*.webp` | NEW — 15 generated files |
| `public/*.png` (the 15 room images) | DELETE after verification (they stay in git history) |

Do NOT touch: `public/cloud*.png` (used as CSS masks in `src/App.css`), favicons, `public/og-image.png`, `public/socials/*`, `public/proj-*.png`, `public/profilepic.jpg`, `public/fonts/*`.

## Steps (in order)

### Step 1 — Record the baseline
```bash
cd /Users/stephydai/myroom-portfolio
du -ch public/room-cleanhd*.png public/*-hover*.png | tail -1        # expect ~22 MB
sips -g pixelWidth -g pixelHeight public/room-cleanhd.png            # note the dimensions
```

### Step 2 — Install sharp and write the converter
```bash
npm install -D sharp
```

Create `scripts/optimize-images.mjs`:

```js
import sharp from 'sharp'
import { readdirSync, statSync } from 'node:fs'

// The 15 room-scene images: room-cleanhd, piano-hover, couch-hover,
// avocado-hover, desk-hover — each in day (no suffix), -sunset, -night.
const bases = ['room-cleanhd', 'piano-hover', 'couch-hover', 'avocado-hover', 'desk-hover']
const themes = ['', '-sunset', '-night']

for (const base of bases) {
  for (const theme of themes) {
    const src = `public/${base}${theme}.png`
    const out = `public/${base}${theme}.webp`
    await sharp(src).webp({ lossless: true, effort: 6 }).toFile(out)
    const kb = (n) => Math.round(statSync(n).size / 1024)
    console.log(`${src} ${kb(src)}KB -> ${out} ${kb(out)}KB`)
  }
}
```

Add to `package.json` scripts: `"optimize:images": "node scripts/optimize-images.mjs"`, then run `npm run optimize:images`.

**Decision gate:** if any output file is still > 400 KB, add `.resize({ width: 1600, kernel: 'nearest' })` before `.webp(...)` and re-run — but ONLY with `kernel: 'nearest'`, and only if the source width is ≥ 3200 (see edge case 2). If outputs are already small (typical for pixel art: 5–15× smaller), skip resizing entirely.

### Step 3 — Point the app at .webp
In `src/App.jsx` (~line 83) change:

```js
const roomSrc = (base, theme) =>
  theme === 'day' ? `/${base}.png` : `/${base}-${theme}.png`
```
to
```js
const roomSrc = (base, theme) =>
  theme === 'day' ? `/${base}.webp` : `/${base}-${theme}.webp`
```

This single function feeds both the base room `<img>` and all 4 hover-overlay `<img>`s, in all 3 themes — no other room-image references exist in JSX. Verify with: `grep -rn "cleanhd\|hover" src/` (every hit must go through `roomSrc` or be CSS you're not touching).

### Step 4 — Lazy-load below-the-fold images
In `src/App.jsx` add `loading="lazy"` to:
- the `<img src="/profilepic.jpg">` in the intro card (~line 600)
- the three project card images `/proj-busybee.png`, `/proj-unboxd.png`, `/proj-mushroom.png` (these are inside the Projects panel, which only mounts when opened — the attribute is harmless insurance if that ever changes)

Do NOT add `loading="lazy"` to the room image or the 4 hover overlays — the overlays must be decoded before the user hovers, or the glow will flash white on first hover.

### Step 5 — Verify locally, then delete the old PNGs
```bash
npm run build && npm run preview
```
Full visual pass (checklist below). Only after it passes:
```bash
rm public/room-cleanhd*.png public/piano-hover*.png public/couch-hover*.png public/avocado-hover*.png public/desk-hover*.png
npm run build && npm run preview   # second pass to catch any straggler reference (broken-image icon)
```

### Step 6 — Commit and deploy
```bash
git add -A
git commit -m "perf: convert room scene to lossless webp (~22MB -> small), lazy-load below-fold images"
git push origin redesign
```
Verify live after deploy:
```bash
curl -sI https://stephs-room.vercel.app/room-cleanhd.webp | head -3   # 200, image/webp
curl -sI https://stephs-room.vercel.app/room-cleanhd.png | head -1    # 404 (old file gone)
```

## Edge cases a weaker model would miss

1. **Lossy WebP smears pixel art.** Default `sharp().webp()` is lossy and will blur the crisp pixel edges the whole aesthetic depends on. `lossless: true` is mandatory, and for pixel art it still crushes file size.
2. **Resizing pixel art with the default kernel (lanczos) destroys it**, and even `nearest` produces uneven "wobbly" pixels at non-integer scale factors. That's why resizing is a fallback gated on file size, restricted to integer-ish downscales (≥3200 px source → 1600), never the default.
3. **The hover overlays are full-room images stacked over the base**, revealed by CSS class `is-on`. If they lazy-load, the first hover flashes. Keep them eager.
4. **`cloud1-3.png` are consumed by CSS as `--cloud-mask` masks** (`src/App.css`), not by `roomSrc()`. Converting them would require CSS edits for zero meaningful savings (~small files). Leave them.
5. **The loading screen is a fixed 2.5 s timer** (`App.jsx` ~line 420), not tied to image load. After this optimization the room will typically be ready well inside it — do not "improve" the loading screen in this plan; it's a separate design decision.
6. **`og-image.png` (from the fonts/meta plan) is generated from `room-cleanhd.png`.** If you delete the PNGs before that plan has run, generate the OG image first — or from the webp via sharp. Check `public/og-image.png` exists before deleting.
7. Git history keeps the deleted PNGs, so the repo stays heavy to clone but the *deployed site* gets light. Do not rewrite history to slim the repo — not worth the risk here.

## Acceptance criteria

- [ ] `npm run optimize:images` prints all 15 conversions; total of the 15 `.webp` files (`du -ch public/*.webp | tail -1`) is **< 1.5 MB** (if lossless lands above that even after the gated resize, report actual numbers rather than switching to lossy).
- [ ] Local preview: room renders pixel-crisp (zoom to 200% and compare a screenshot region against the PNG version — edges identical), all 4 hover glows appear instantly on hover with no flash, all 3 themes switch correctly.
- [ ] Browser devtools Network tab on a hard reload of the live site: total transferred **< 1.5 MB** (excluding fonts), versus ~8 MB before.
- [ ] No broken-image icons anywhere: landing, all 4 panels, blog index + post, all 3 themes.
- [ ] `curl -sI https://stephs-room.vercel.app/room-cleanhd.webp` returns `200` with `content-type: image/webp`.
