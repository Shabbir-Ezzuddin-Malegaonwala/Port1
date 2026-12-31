# CLAUDE.md — standing rules for this repository

You are a senior UI designer and front-end developer working on **SEM Corp.**, the personal
portfolio of Shabbir Malegaonwala, AI Engineer.

**Preserve the "night studio" design language.** The tokens live in `src/app/globals.css`, and
that file is the authority. Do not introduce colours, fonts, radii or shadows that are not
already tokens there. It replaced two earlier systems ("Cinematic Night", then the neon-lime
"Bamboo"); do not resurrect pieces of either.

---

## The design system in one screen

| | |
|---|---|
| Canvas | `--canvas #0a0b10` · elevated `--elevated #14161e` · overlay `--overlay #1c1f29` |
| Hairlines | `--hairline rgba(246,242,234,.12)` — for true structural separators only |
| Text | `--ink #f6f2ea` · `--muted rgba(246,242,234,.68)` for secondary |
| Accent | `--gold #e7bd6f`, bright `#f3d597`. One accent; text on it is always dark |
| Font | **Manrope** everywhere — headlines, nav, body, labels, numerals |
| Display | Manrope, weight 700, `-0.035em` tracking, via `.display` |
| Accent phrase | Instrument Serif italic in gold, via `.accent` only — one phrase per headline |
| Labels | Manrope, uppercase, `0.18em` tracking, via `.hud` |
| Numerals | always `.tabular` |
| Radius | `--radius-pill 999px` (buttons/nav/chips) · `--radius-card 20px` (cards/panels) |

### Non-negotiables

1. **Rounded everywhere.** Pills for buttons/nav/chips, soft-large radius for cards. The
   opposite of the old zero-radius rule — there is no square panel or square button anymore.
2. **One accent, no neon.** The gold is used flat (fills, text), never as a glowing gradient
   effect. No purple/cyan, no Tron grids, no synthwave.
3. **One gold serif phrase per headline**, never two. It is the signature move and it stops
   working if it is everywhere.
4. **Flat fills over hairlines.** Panels are a solid `--elevated` fill with a soft-large radius,
   not a hairline-bounded square. Hairlines remain for true structural dividers only (section
   rules, footer borders), not for bounding cards.
5. **Single always-dark theme.** There is no light mode and no theme toggle — do not reintroduce
   either.
6. **Motion is subtle.** Hover lifts, section reveals, buttons that respond. Nothing else.
   Every animation must honour `prefers-reduced-motion`.

### Reusable primitives (use these, do not reinvent)

`.display` `.accent` `.hud` `.tabular` · `.panel` `.radial-lift` ·
`.rule` `.rule-fade` · `.btn-primary` `.btn-ghost` `.chip` `.link-rule` `.ledger-row` ·
`Reveal` (Framer Motion scroll reveal, class marker `.motion-reveal`) ·
`LogoPlate` (third-party logos: always large, never in a circle)

---

## The studio (home page)

One fixed Three.js scene sits behind the home page. Each section is a **station**, and
scrolling moves the camera between them.

- `studio/createStudio.ts` is the scene. `STATIONS` lists the stops: desk, proof, capabilities,
  work, experience, education, stack, certifications, languages, contact. The sections'
  `data-station` order must match it. A new stop also needs a place in the room (the `*_X`
  constants), a case in `markFor` and one in `viewFor`. Look stations up with `stationIndex()`,
  never by number.
- `studio/character.ts` is him, `studio/agents.ts` the six capability displays (glass panels with a
  gold line drawing each, three on the track at a time), `studio/sky.ts` the window's 60 second
  day. Daylight there is capped, and dimmed on the left, so the copy keeps AA contrast.
- `sections/Intro.tsx` is the opening flight: WebP frames in `public/intro/{wide,tall}` that play
  **behind** the page (never over it) once `ui/Preloader.tsx` (a hairline, not a screen) has counted
  them in, then fade into the live desk shot, so `viewFor("desk")` and the last wide frame must keep
  matching. It plays only if fully loaded within 4.5 s of the request; scrolling or Escape ends it.
  The hero copy is readable from the first paint (CSS `.hero-rise`, no script). `lib/opening.ts`
  holds the phase (loading, flying, landing, done); the scene waits for "landing".
- `createStudio` compiles shaders and uploads textures one per task before its first draw, so
  building the room never freezes taps on phones. Keep new heavy work out of the first draw.
- `studio/PageHero.tsx` opens every inner page at one station of the same room (`data-page-hero`,
  `data-page-project`). The scene stays mounted between pages, so a page change flies the camera.
- `studio/Station.tsx` wraps each section: copy in the left column from 1024px, and below a
  54svh window onto the scene on phones.
- `studio/scrollMap.ts` is the pure scroll → `{ station, capability, project }` mapping, fed by
  `data-station`, `data-capability` and, through `projectRun.ts`, the project run.
- `sections/WorkTrack.tsx` moves the projects sideways: a pinned stage from 1024px, a native
  swipe below. Its position comes from `scrollMap.ts` too, so copy and wall screen agree. No
  ancestor may get `overflow: hidden`, which would break the sticky stage.
- `studio/StudioCanvas.tsx` mounts it from the **root layout**, because `PageTransition`
  transforms its children and that breaks `position: fixed`. Three loads lazily; import only
  types from `createStudio` anywhere else.

**Adding a project screen:** a featured case study gets a generic results screen automatically.
For its own illustration, write a draw function in `studio/screens.ts` and add it to `VIEWS`
under the case study's slug. Take every word from the `ProjectScreen` passed in.

**Commissioned images** (portrait, covers, window view, room materials) are listed in one
manifest, `src/content/assets.json`. Cut a master with `node scripts/prepare-asset.mjs <id> <file>`,
set its status to `"ready"`; `prebuild` runs `scripts/check-assets.mjs`, which fails on a missing,
wrong-size or over-budget file. `npm run test:assets` covers the crop maths.

**Adding a real screenshot:** save it as `public/projects/<slug>.webp`, 1600x1000, and set
`screenshot: { src: "/projects/<slug>.webp", alt: "…" }` on the case study. It then replaces the
illustration on the wall screen (title bar kept, cropped from the top) and the stock cover on
the work card and case study page. Without it nothing changes and no placeholder shows.

---

## Architecture

```
src/content/    all facts — profile, work, career. Typed, no JSX.
src/components/sections/   home page composition
src/components/studio/     the 3D scene, its stations and scroll mapping
src/components/work/       case-study pieces
src/components/layout/     navbar, footer, section header
src/components/ui/         reusable primitives
src/lib/                   types, cn()
```

Layers do not reach past each other. Adding a seventh case study is a `src/content/work.ts`
edit and nothing else.

**Expertise pages** (`/expertise/<slug>`) come from `src/content/expertise.ts`. Each names the
case studies that back it; every claim on the page must be shown by one of them. Case studies
link back automatically. Add a discipline only with genuinely distinct content, never a keyword
variation of an existing page.

**Insights** (`/insights/<slug>`) come from `src/content/insights.ts`. Every figure must come from a
case study, and `evidence` says plainly which figures are measured and which are projected. Case
studies and expertise pages link to the articles that cite them automatically. A new article
needs its `updated` date, which also drives the sitemap and IndexNow.

**Public CV.** `public/resume.pdf` is generated from `src/content` by `npm run build:cv`
(`scripts/cv/build-cv.mts`): no employment dates, durations or CGPA. Regenerate it after content
changes that affect the CV. Official and application-specific CVs live outside this repository.

**CI before release.** `.github/workflows/ci.yml` runs types, lint, unit tests and a full build
(with the SEO check) on every pull request into `staging` or `main`; wait for it and for the Vercel
preview to pass before merging.

**Search checks on every build.** `postbuild` runs `scripts/check-seo.mjs` over `.next/server/app`:
robots.txt, sitemap.xml (every page listed except `/resume`), one canonical and one h1 per page,
parseable JSON-LD, internal links, `llms.txt` and `llms-full.txt`, and the never-publish list
below. A failure fails the build. Vercel's build machine lays out `.next` differently, so the check
skips there; `.github/workflows/seo-check.yml` runs it against the live site (`--live`) after every
production deploy. `/llms.txt` and `/llms-full.txt` are generated by `src/lib/llms.ts`
from `src/content`, so they change with the pages.

**Phones on inner pages** (below 1024px, any route but `/`) do not load the 3D room: `PageHero`
shows a still from `public/stills/<station>.webp`, cut from the live scene at 390px. A new
station used by an inner page needs its still. The room loads once the visitor reaches the home
page and then stays, and `html[data-scene="live"]` hides the stills.

**Server components by default.** `"use client"` only on genuinely interactive leaves
(StatusChip, CopyEmail, Navbar, Preloader, Reveal, SmoothScroll, StudioCanvas, WorkTrack, ProofCard, Hero
for its mount-triggered stagger, WorkCard, which calls `motion.create()` at module scope for its tap micro-interaction, Footer
and TapScale — both for their `whileHover`/`whileTap` CTAs; SiteAnalytics, the Vercel Web Analytics
beacon, which drops query strings before sending).

**`motion.*` JSX needs a client boundary too, not just hooks.** Accessing any `motion.div` /
`motion.a` property triggers Framer Motion's client-only `createMotionComponent()`, so a plain
server component rendering `<motion.a>` fails at build time exactly like it would with a stray
hook. A page that must stay server (e.g. one exporting `metadata`, like `about/page.tsx`) has
to delegate the animated element to a small "use client" wrapper (see `TapScale.tsx`) instead.

---

## Content rules — product-led, business-first

This is a portfolio, not a CV. Every page is written for a business decision-maker: what the
product does, who it serves, and the outcome it creates.

Lead with customer value. Do not expose implementation detail: repository names, PR or commit
counts, tests, branches, lines of code, file counts, internal tooling, review status, or
self-critique.

**Never add to this site:**
- CGPA, street address, certificate drive links, client internals.
- Any phone number other than `profile.phone` (the owner chose to publish it for call and WhatsApp).
- The `$57k/year` saving — a projection, never realised.
- The `49% → 92%` parity score — self-assessed, not benchmarked.
- Employment start or end dates, durations or total years of experience (the owner keeps them
  out of search results). Company, title and responsibilities are fine.

**Do not add an "Honest limitations" block.** A case study ends on the impact. Status copy
must sound finished ("Live", "Delivered"), never provisional ("feature branch", "written but
not published", "assessment").

---

## Known traps

- **Tailwind v4 token tree-shaking.** `html` background/colour in `globals.css` must stay
  **literal hex**. Using `var(--canvas)` there can resolve empty and the page goes transparent.
- **Never give `body` or a page wrapper an opaque background.** The scene and Aurora are fixed
  at `-z-10`, between `html` and the content; an opaque `body` hides both.
- **Do not mix `sm:`/`md:` with `min-[1024px]:` for the same property.** Tailwind sorts rem
  breakpoints after px ones, so `sm:px-10` beats `min-[1024px]:p-0`. Use `sm:max-[1024px]:`.
- **New Tailwind classes need a dev-server restart.** Turbopack's dev cache does not always
  regenerate CSS on hot reload — a novel class can silently not apply.
- **`lucide-react` has no brand glyphs.** GitHub and LinkedIn are inline SVG in
  `components/ui/BrandIcons.tsx`.
- **Changed an image but the browser shows the old one?** Next's optimizer and the browser
  both cache aggressively. Rename the file; it is faster than fighting the cache.
- **`.motion-reveal` must never be the only thing making content visible.** Framer Motion sets
  its initial (hidden) state via inline style even during SSR, so the `<noscript>` block in
  `layout.tsx` forces it visible without JS. Keep it.

---

## Before you call anything done

```bash
npx tsc --noEmit        # types
npm run lint            # eslint
npm run build           # must produce all routes static
npx prettier --write "src/**/*.{ts,tsx,css}"
```

Then verify in a browser at **390px, 768px and 1440px**: no horizontal overflow, visible focus
rings on every interactive element, and the full keyboard path through the mobile drawer (open,
tab, Escape).
