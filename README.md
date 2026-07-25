# Foldcraft — Creative Studio Landing Page

A single-viewport landing page for the creative studio "Foldcraft": a looping
fullscreen background video with one content group over it — the heading and a
small email contact line, both entering on a staggered animation. There is no
navigation, no buttons, and no other UI.

## Tech stack

- **React 19** + **Vite 6** + **TypeScript** (strict)
- **Tailwind CSS 4** — configured in CSS via `@theme` (v4 has no `tailwind.config.js`
  by default; `--font-geist` there generates the `font-geist` utility)
- **Geist** variable font, self-hosted from `public/assets/fonts`

No icon library or client-side state is used — the page renders the same markup on
every load.

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build
npm run preview    # serve the production build
npm run typecheck  # tsc -b
```

> There is no `lint` or `test` script configured in this project.

## Project structure

```
public/
└─ assets/
   ├─ fonts/
   │  ├─ geist-latin.woff2      # Geist variable font (300–700), latin subset
   │  ├─ geist-latin-ext.woff2  # latin-ext subset
   │  └─ NOTICE.md              # SIL OFL attribution for Geist
   └─ videos/
      └─ foldcraft-hero.mp4     # looping background video

src/
├─ components/
│  └─ HeroSection.tsx   # The whole page: video + heading + email line
├─ App.tsx
├─ main.tsx
└─ index.css            # Tailwind, @font-face, reset, fadeSlideUp keyframes
```

## Assets are fully local

Nothing is fetched from a remote host at runtime — no CDN video, no Google Fonts
request. The background video and both Geist font subsets live under
`public/assets` and are referenced by local path, so the page works offline and
does not depend on the original video URL.

To swap the background video, replace `public/assets/videos/foldcraft-hero.mp4`
(or change `HERO_VIDEO_SRC` in `src/components/HeroSection.tsx`).

## Layout

The video fills the viewport at the base of the stacking context with no `z-index`;
the content group sits above it at `z-10`. That group is vertically centred with a
flex container and nudged slightly upward (`-translate-y-6`, `md:-translate-y-8`)
for optical balance — no absolute pixel positioning.

Horizontal padding scales with the viewport (`px-6` → `xl:px-32`, i.e. 24px on
mobile up to 128px on large desktops), which keeps the text off the left edge and
away from the brighter right-hand side of the video on wide screens.

## Notes

- The only interactive element is the email address, a native `mailto:` anchor
  (no JavaScript navigation) that opens the visitor's mail client addressed to
  `khoiblack1110@gmail.com`. To change the recipient, edit the `href` in
  `HeroSection.tsx`.
- `prefers-reduced-motion: reduce` collapses the staggered entrance animations.
