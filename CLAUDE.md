# Portfolio — Cozy 8-bit Isometric Room

## What this is
A personal portfolio for Stephy Dai styled as an explorable 8-bit pixel-art bedroom.
Visitors hover/click furniture to open portfolio sections. It should feel like
peeking into someone's cozy digital room, NOT like reading a resume.

## Approach (IMPORTANT — read before coding)
Do NOT redraw the room in code. The room is a single pixel-art IMAGE used as the
background. Your job is to build interactive hotspots ON TOP of that image:
hover glow, label tooltip, click -> pop-up panel. This keeps it pixel-perfect.
Reference / asset image: `public/room.png` (look at it before positioning hotspots).

## Tech stack
- React + Vite (already scaffolded). Plain CSS or CSS modules. NO Tailwind, NO UI libs.
- No router needed; sections open as overlay panels.
- Keep it ONE component tree, small and readable. Don't add dependencies without asking.

## The 4 hotspots (top section)
Position each as a clickable, hoverable region over the matching object in room.png:
- Piano  -> "About Me"     (bio, photo, fun facts)
- Violin -> "Resume & Contact" (experience, links, email)
- Avocado bean bag -> "Creative Corner / Projects / Builds"
- Desk   -> "Blog"
On hover: subtle glow outline + a pixel-font tooltip label. On click: pop-up panel.

## Scroll-down section
Below the room, a SIMPLER flat layout (cards/stacked sections) with the SAME cozy
palette and pixel fonts. A "▼ SCROLL ▼" cue invites scrolling. The first card is an
"About Me" card with avatar + short bio, like a polaroid taped to the wall.

## Visual style
- 8-bit pixel art, isometric, cozy. Crisp pixels everywhere:
  apply `image-rendering: pixelated;` to images, no anti-aliasing, no soft shadows.
- Fonts (Google Fonts): "Press Start 2P" for the big title, "Silkscreen" or "VT323"
  for body/labels. Small text should stay readable.
- Approximate palette (SAMPLE exact values from room.png; these are starting points):
  - Background navy:  #21366b  (darker toward bottom)
  - Wall cream:       #e7ddc4
  - Wood floor:       #6b4423
  - Sofa green:       #3e6b4a
  - Accent pink:      #e88fb8
  - Accent lavender:  #b6a1e0
  - Panel border:     #4a7a8c  (teal, pixel/inset border style)
  - Text cream:       #f0e9d6
- Buttons/panels use a chunky pixel border (think 2-4px inset/outset blocks), not rounded.

## "3D feel" without 3D
Add a SUBTLE mouse-parallax tilt to the room (a few degrees, transform on mousemove)
and a soft glow on hotspot hover. Do NOT use Three.js or WebGL unless I ask — it won't
match the image and wastes effort.

## Conventions / guardrails (to save tokens)
- Build ONLY what the current prompt asks. Do not pre-build future sections.
- Use placeholder text I can swap later; don't invent fake resume details.
- Keep responses short; show diffs, not whole-file reprints, when editing.
- Mobile: room scales down; hotspots stay aligned (use % positioning, not fixed px).
