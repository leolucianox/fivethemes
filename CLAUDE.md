# CLAUDE.md

Guidance for working in this repository.

## Project

**fivethemes** — a sellable, multi-theme portfolio/landing template. One fixed
component engine + several swappable "presets" (skins): each bundles its own
content, colours, fonts and metadata. Shipped presets:

- **larissa** — tattoo artist & ocean photographer (the default/reference preset;
  the only one with its own real photos under `public/fotos/{tatuagens,pessoais,viagens}`)
- **atelier** — architecture & interiors studio (light, Cormorant)
- **pulse** — DJ / electronic artist (dark, Bebas Neue)
- **fogo** — fire-kitchen restaurant (warm dark, Fraunces)
- **devfolio** — web developer portfolio (dark, Space Grotesk)

A live `PresetSwitcher` cycles all skins in one tab (the demo/sell feature). Pick
the deployed skin with `NEXT_PUBLIC_PRESET=<id>`; hide the switcher in production
with `NEXT_PUBLIC_SHOW_SWITCHER=false`. See the Architecture section for the full
preset/theming system. Marketing assets (cover + switcher demo) live in `marketing/`.

## Stack

- **Next.js 16** (App Router) + **React 19**
- **TypeScript**
- **Tailwind CSS v4** (via `@tailwindcss/postcss`; config-less, see `app/globals.css`)
- **Framer Motion** for animation
- **lucide-react** for icons
- Fonts: **Manrope** (Google) for body, **Baby Doll** (local, `fonts/babydoll/`) for display titles
- **Lenis** for smooth scrolling + gentle section snapping (see `components/smooth-scroll.tsx`)
- `playwright` is a devDependency, used only for ad-hoc screenshot verification

## Commands

```bash
npm run dev     # dev server (next dev) — falls back to port 3001 if 3000 is taken
npm run build   # production build (run this to catch type/lint errors)
npm run start   # serve the production build
npm run lint    # next lint
```

This is a Windows environment; the Bash tool runs Git Bash. `node_modules` was
copied in, so dependencies are already installed.

## Architecture — read this first

This is a **multi-preset template**. The components are a fixed engine; each
"preset" is a complete, swappable skin — content + colours + fonts + metadata.
Larissa Wand is the default/reference preset. The same code also ships several
demo skins (architecture studio, DJ, restaurant, a dev portfolio) to show range.

**To repurpose the whole site you change one preset file (and a switch), not the
components.** Components are presentational and pull copy/images from the *active*
preset via `useContent()`.

### The preset system

- `lib/content-types.ts` — preset-independent building blocks: the `Lang` type,
  the record constructors `work()`/`photo()`/`city()`, the `p(lang, pt, en)`
  string picker, the image helper `F(folder, file)` → `/fotos/<folder>/<file>.png`,
  the `Theme`/`PresetMeta`/`BrandFacts` types, and `themeVars(theme)` (maps a
  theme to the CSS custom properties the styles read).
- `lib/presets/*.ts` — one file per skin. Each exports `meta`, `theme`, `brand`
  and `content(lang)`. `content()` returns the **entire** localized content tree
  (hero, styles, work, lens, studio/about, travels, process, booking, footer,
  nav). `larissa.ts` is canonical: its `content()` return type is exported as
  `Content`, and every other preset annotates `content(lang): Content`, so TS
  guarantees all skins share the same shape.
- `lib/presets/index.ts` — the registry. Lists every preset and picks the active
  one. Default comes from `NEXT_PUBLIC_PRESET` (build-time, flash-free) and falls
  back to the first entry. **To add a skin:** create `lib/presets/<id>.ts`, then
  add one line here.
- `lib/preset.tsx` — `PresetProvider` / `usePreset()` (client). Holds the active
  preset, applies its theme to `<html>` as CSS variables, and persists the live
  choice in `localStorage` (`lw-preset`). The stored choice is only restored when
  the switcher is enabled (so production deploys stay pinned to their default).
- `lib/data.ts` — thin backwards-compatible facade: re-exports `getContent`,
  `brand` and the `Work`/`City`/`Photo`/`Lang` types from the active/default
  preset so older imports keep working. New code should use `useContent()`.
- `lib/i18n.tsx` — `LanguageProvider`, `useLang()`, `useContent()`. **Default
  language is PT**; EN toggles via `LangToggle`. `useContent()` resolves the
  active preset's `content(lang)`. Preference persists under `lw-lang`.
- `lib/cn.ts` — `clsx`-style className joiner.

### Theming

Colours and fonts are CSS custom properties consumed by Tailwind utilities
(`bg-base`, `text-ink`, `text-accent`, `bg-feature`, `text-ink/55`, …). Defaults
live in `app/globals.css` `@theme`; each preset overrides them at runtime via
`themeVars`. **Never hardcode hex or `text-black`/`bg-black` on page chrome** —
use the tokens so every preset (including dark ones) re-skins correctly. The one
exception is scrims/overlays *over photos* (e.g. `from-black/70`, the hover dim,
the "View" pills) which stay black on purpose, independent of theme.

Tokens: `--color-base` (page bg), `--color-ink` (text), `--color-muted`,
`--color-line`, `--color-accent` (primary), `--color-accent-2` (secondary, e.g.
"upcoming"), `--color-feature` (dark feature-band bg), `--color-feature-ink`,
plus `--font-sans` and `--font-display`. Display fonts are declared in
`app/layout.tsx` (Baby Doll, Space Grotesk, Cormorant Garamond, Fraunces, Bebas
Neue) and selected per preset via `theme.fontDisplay` — **the font variables are
on `<html>`, not `<body>`, so `--font-display` (which references them) resolves
at the same level it's declared.**

`theme.underline` picks the navbar active-page underline shape to match the
display font (`draw` hand-drawn / `serif` ticked hairline / `line` / `bar` /
`cursor` terminal block); the variants are drawn in `components/navbar.tsx`.

### Switching / previewing skins

- **Pick the deployed skin:** set `NEXT_PUBLIC_PRESET=<id>` (e.g. `atelier`). No
  flash — the server inlines that preset's theme on `<html>` and its metadata.
- **Live demo switcher:** `components/ui/preset-switcher.tsx` (the "Temas" pill,
  bottom-left) cycles all skins in one tab. Hide it in production with
  `NEXT_PUBLIC_SHOW_SWITCHER=false`, or remove `<PresetSwitcher />` from
  `app/layout.tsx`.
- `scripts/shot.mjs` — ad-hoc Playwright screenshots of every preset's home page
  (writes to `scripts/shots/`).

### Pages (App Router)

- `app/page.tsx` — home: `Hero → TattooStyles → SelectedWork → Lens → About → Process → Booking → Footer`
- `app/sobre/page.tsx` — `/sobre`: `PageHero → About(full) → Travels → Booking → Footer`
- `app/trabalhos/page.tsx` — `/trabalhos`: `PageHero → WorkGallery → PhotoStrip → Booking → Footer`
- `app/layout.tsx` — fonts (all presets' display faces), `PresetProvider` +
  `LanguageProvider`, the live `PresetSwitcher`, active-preset metadata, and the
  flash-free theme inlined on `<html>`

### Components

- `components/sections/*` — page sections (hero, tattoo-styles, selected-work,
  lens, about, travels, process, booking, footer, page-hero, photo-strip,
  work-gallery). All consume `useContent()`.
- `components/ui/*` — reusable primitives:
  - `placeholder.tsx` — renders an `<img>` with a toned fallback block. **All
    images go through this.** Plain `<img>` (not `next/image`). On a missing/
    broken `src` it falls back to the toned block, so presets can ship before
    their photos exist (the block reads as an intentional "image goes here" slot).
  - `auto-slider.tsx` — seamless infinite marquee. Renders the slide set in
    `COPIES` (4) identical groups and translates one group width per cycle, so
    the viewport never shows a blank gap (covers ultrawide/4K). Used by Hero and
    Booking.
  - `slide-card`, `marquee`, `lightbox`, `roll-text`, `lang-toggle`,
    `arrow-button`, `auto-slider`.
  - `preset-switcher.tsx` — the live demo theme switcher (cycles all presets).
- `components/brand.tsx` — `Wordmark` (text logo), reads `brand.name`.
- `components/navbar.tsx` — `fixed` bar that hides on scroll-down and slides
  back in on scroll-up (uses `window` scroll events; works with Lenis).
- `components/smooth-scroll.tsx` — wraps the app in Lenis (`ReactLenis root`) for
  smooth scrolling + smooth anchor links, and a proximity `Snap` that gently
  centres every `.snap-section` / `.snap-section-center` element. Native CSS
  scroll-snap / `scroll-behavior` are intentionally off (they'd fight Lenis).
- `hooks/*`.

### Images

Real photos live in **`public/fotos/`** (served as `/fotos/...`):

- `public/fotos/tatuagens/` — tattoo work (horse, sun, fairy, "The Death" tarot)
- `public/fotos/pessoais/` — portraits / studio shots of Larissa
- `public/fotos/viagens/` — ocean & travel photography (freediving, marine life, Galway, Frankfurt, Hawaii, Mo'orea)

Source/reference material (originals + extracted captions) is in `refs/` — that
folder is reference only and is not served.

Each image reference in `lib/data.ts` also carries a `tone` (a dominant hex
colour) used as the placeholder background before the photo loads.

## Conventions

- Bilingual PT/EN: every user-facing string must be provided in both languages
  in `lib/data.ts` (use `p()` or the `lang === "pt" ? … : …` pattern).
- Display titles use the Baby Doll face via the `title-large` / `title-display`
  utility classes (see `app/globals.css`); tattoo-style row names deliberately
  stay on Manrope.
- Don't hardcode copy in components — add it to `lib/data.ts`.
- Contact details in `brand` (email, the Google-Maps "whatsapp" slot) are
  placeholders pending real info — confirm before treating them as real.
