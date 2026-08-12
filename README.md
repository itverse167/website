# ITVerse

A premium, dark-native (with real light mode) site for **ITVerse** — a student-led technology initiative
organized into six specialized "Verses" (NetVerse, AIVerse, DataVerse, CloudVerse, CyberVerse, DeVerse).

Built with React, TypeScript, Vite, React Router, Tailwind CSS, Framer Motion, and React Three Fiber
(a real extruded 3D "IT" wordmark, not a flat graphic).

## Getting started

```bash
npm install
npm run dev       # local dev server
npm run build     # type-check + production build to dist/
npm run preview   # preview the production build locally
```

## Routes

```
/                          Home — hero, interactive ecosystem map, pillars, mission, next event, CTA
/about                     Story, NOW / NEXT / FUTURE roadmap, team
/programs                  All six Verses
/programs/:verseId         One dedicated page per Verse (netverse, aiverse, dataverse, cloudverse, cyberverse, deverse)
/community                 Community positioning page
/news                      News & events index (data-driven)
/news/:slug                One event/news detail page
/contact                   WhatsApp + Instagram only — no fake contact form
```

These are real routes (React Router + `BrowserRouter`), not scroll-anchors on one page.

### Why Vite + React Router instead of Next.js

The brief listed Next.js in the stack. I kept the existing Vite + React setup and added React Router instead,
because this site is 100% static (no SSR, no server data) and ships to a GitHub Pages **sub-path**
(`/website/`) — which Next's static export handles, but with more configuration (`basePath`, trailing
slashes, `generateStaticParams` for every dynamic route) for no runtime benefit here. React Router gives
real separate routes, deep-linkable URLs, and code-splitting per page, with a simpler static export. If you
outgrow this later (server rendering, on-demand data, etc.), Next.js is a reasonable next step.

### GitHub Pages + client-side routing

GitHub Pages doesn't do server-side rewrites, so a direct visit to e.g. `/website/programs/netverse` would
normally 404. This is handled with the standard `404.html` → `index.html` redirect trick
([spa-github-pages](https://github.com/rafgraph/spa-github-pages)) — already wired into `public/404.html`
and `index.html`. No further setup needed.

## Deploying to GitHub Pages

Pre-configured for **https://itverse167.github.io/website/**:

- `vite.config.ts` sets `base: '/website/'`.
- `.github/workflows/deploy.yml` builds and deploys `dist/` on every push to `main`.

On GitHub: push this repo as `website` under the `itverse167` account, then in **Settings → Pages** set the
source to **GitHub Actions**.

## Project structure

```
src/
  components/
    layout/       Loader, Cursor, Layout (navbar+footer shell), PageHeader
    navigation/    Navbar (theme toggle, real route links)
    logo/          ITVerseLogo, ITVerseMark
    hero/          Hero, HeroVisual, HeroScene (R3F canvas), ITVerse3DLogo (real 3D "IT")
    verses/        VerseGrid, VerseCard, VerseIcon, EcosystemMap (signature interactive hub+nodes)
    team/          TeamAvatar (abstract identity mark — no fake photos)
    sections/      WhyITVerse, Mission, UpcomingEventTeaser, CTA
    footer/        Footer
    backgrounds/   TechGrid, GlowOrbs, ParticleField, NetworkLines, NoiseOverlay
    ui/            InstagramIcon (lucide-react dropped brand icons)
  pages/           Home, About, Programs, VersePage, Community, News, NewsDetail, Contact, NotFound
  context/         ThemeContext (dark/light, persisted, defaults to dark)
  data/            verses.ts, team.ts, news.ts, projects.ts, pillars.ts, roadmapPhases.ts, nav.ts
  lib/             useLenis, useReducedMotion, useIsMobile
  types/           shared TypeScript interfaces
public/
  fonts/           helvetiker_bold.typeface.json — real font used for the 3D "IT" geometry
  404.html         GitHub Pages SPA routing fallback
```

Content lives in `src/data/*.ts`. Add a new Verse, news item, or team member by adding an object — no
component changes needed. `VersePage.tsx` is one template driven by `verses.ts`, so every Verse gets a real,
distinct, dedicated page (own color identity, own content) without duplicating the same JSX six times.

## What's real vs. still placeholder

Everything in `src/data/` is either sourced directly from the workshop proposal / CV you provided, or
explicitly marked as not yet available:

- **Real**: the six Verses, the "Beyond the Classroom" workshop (date, time, agenda, registration link),
  the three named mentors, Abdelrahman's real projects and certifications, the WhatsApp/Instagram contact
  channels.
- **Explicitly "coming soon"**: DataVerse, CloudVerse, and CyberVerse mentors (rendered as a dashed "?"
  placeholder, never a name) — until those are confirmed, add them in `src/data/verses.ts`.
- **No stats are shown anywhere** — no learner counts, mentor counts, or project counts. Do not add any
  without a verified number.
- **Team photos**: intentionally abstract initials-based avatars (`TeamAvatar.tsx`), not real photos —
  swap in real photography later by replacing that component's usage, no data-model change needed.
- **Logo**: the provided brand image is a raster mockup, not a vector/SVG source file. The in-app
  `ITVerseLogo`/`ITVerseMark`/3D hero were built to closely match its look (metallic blue→purple "IT",
  circular ring, particle network) but are an approximation, not a pixel match. If/when a real vector logo
  exists, drop it into `ITVerseMark.tsx`.

## Performance & accessibility

- The React Three Fiber hero scene lazy-loads and is skipped on mobile and when the OS "reduce motion"
  preference is on. All Framer Motion animation site-wide respects the same preference via
  `<MotionConfig reducedMotion="user">`.
- Both themes use a dedicated color system (`src/index.css` CSS variables + `tailwind.config.ts`), not a
  simple inversion — light mode uses deeper, WCAG-friendlier accent colors than dark mode.
- Semantic landmarks, visible focus states, and `aria-label`s on icon-only buttons throughout.
