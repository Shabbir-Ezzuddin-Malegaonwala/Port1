# CLAUDE.md — standing rules for this repository

You are a senior UI designer and front-end developer working on **SEM Corp.**, the personal
portfolio of Shabbir Malegaonwala, AI Engineer.

**Preserve the imported design language.** The visual system is matched to bamboo-card.com
("Bamboo") and is transcribed in `src/app/globals.css`. That file is the authority. Do not
introduce colours, fonts, radii or shadows that are not already tokens there. This replaced an
earlier "Cinematic Night" system (midnight navy, gold-as-precious-metal, zero radius, Newsreader
serif) in a full, deliberate swap — do not resurrect pieces of it.

---

## The design system in one screen

| | |
|---|---|
| Canvas | `--canvas #000000` · elevated `--elevated #121212` · overlay `--overlay #1a1a1a` |
| Hairlines | `--hairline rgba(255,255,255,.1)` — for true structural separators only |
| Text | `--ink #ffffff` · `--muted rgba(255,255,255,.6)` for secondary |
| Accent | `--gold #84f718` (neon lime), bright `#a6fb52`. One accent, used boldly |
| Font | **Bricolage Grotesque** everywhere — headlines, nav, body, labels, numerals |
| Display | Bricolage Grotesque, weight 700, via `.display` |
| Accent phrase | Bricolage Grotesque bold lime, via `.accent` — one phrase per headline |
| Labels | Bricolage Grotesque, uppercase, `0.24em` tracking, via `.hud` |
| Numerals | always `.tabular` |
| Radius | `--radius-pill 999px` (buttons/nav/chips) · `--radius-card 28px` (cards/panels) |

### Non-negotiables

1. **Rounded everywhere.** Pills for buttons/nav/chips, soft-large radius for cards. The
   opposite of the old zero-radius rule — there is no square panel or square button anymore.
2. **One accent, no neon gradients.** The lime is used flat and boldly (fills, text), never as
   a glowing gradient effect. No purple/cyan, no Tron grids, no synthwave.
3. **One bold lime phrase per headline**, never two. It is the signature move and it stops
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
`Reveal` (Framer Motion scroll reveal, class marker `.motion-reveal`)

---

## Architecture

```
src/content/    all facts — profile, work, career. Typed, no JSX.
src/components/sections/   home page composition
src/components/work/       case-study pieces
src/components/layout/     navbar, footer, section header
src/components/ui/         reusable primitives
src/lib/                   types, cn()
```

Layers do not reach past each other. Adding a seventh case study is a `src/content/work.ts`
edit and nothing else.

**Server components by default.** `"use client"` only on genuinely interactive leaves
(StatusChip, CopyEmail, Navbar, Preloader, Reveal, SmoothScroll, Hero — the
mount-triggered stagger and scroll-driven portrait parallax both need hooks — SelectedWork,
WorkCard, which calls `motion.create()` at module scope for its tap micro-interaction, Footer
and TapScale — both for their `whileHover`/`whileTap` CTAs).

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
- CGPA, street address, phone number, certificate drive links, client internals.
- The `$57k/year` saving — a projection, never realised.
- The `49% → 92%` parity score — self-assessed, not benchmarked.

**Do not add an "Honest limitations" block.** A case study ends on the impact. Status copy
must sound finished ("Live", "Delivered"), never provisional ("feature branch", "written but
not published", "assessment").

---

## Known traps

- **Tailwind v4 token tree-shaking.** `html` background/colour in `globals.css` must stay
  **literal hex**. Using `var(--canvas)` there can resolve empty and the page goes transparent.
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
