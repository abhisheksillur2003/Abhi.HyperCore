# ABHI.HYPERCORE

A world-class, production-ready personal portfolio for a software / AI engineer.
Cinematic, minimal, and engineered for performance — built with Next.js 15, React 19,
TypeScript, Tailwind CSS v4, Framer Motion, and React Three Fiber.

![Dark](https://img.shields.io/badge/theme-dark-05060a) ![Next.js](https://img.shields.io/badge/Next.js-15-black) ![React](https://img.shields.io/badge/React-19-149eca) ![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6)

---

## ✦ Highlights

- **Balanced 3D hero** — a lazy-loaded "Hypercore" (liquid-metal distorted core + particle
  constellation) rendered with React Three Fiber. Reflections come from in-scene Lightformers,
  so **no external HDR is fetched**. It never mounts under reduced-motion or off-screen, and
  degrades to a pure-CSS fallback.
- **Complete design system** — CSS-first tokens (color, type, spacing, radius, shadow, motion)
  in `globals.css`, consumed by a set of hand-built primitives.
- **Premium motion** — Lenis smooth scroll, scroll reveals, magnetic buttons, a custom desktop
  cursor, and a scroll-progress bar. Every effect respects `prefers-reduced-motion`.
- **Accessible by default** — semantic landmarks, skip link, keyboard-operable disclosure UI,
  visible focus rings, and honored motion preferences.
- **SEO-complete** — Metadata API, OpenGraph + Twitter cards, a dynamic OG image, `Person`
  JSON-LD, `sitemap.xml`, and `robots.txt`.
- **Typed content layer** — all copy lives in `src/content/*`, so the site is yours in minutes.

## ✦ Tech stack

| Area        | Choice                                        |
| ----------- | --------------------------------------------- |
| Framework   | Next.js 15 (App Router), React 19             |
| Language    | TypeScript (strict, `noUncheckedIndexedAccess`) |
| Styling     | Tailwind CSS v4 (CSS-first `@theme`)          |
| Motion      | Framer Motion + Lenis                         |
| 3D          | React Three Fiber · three · drei              |
| Forms       | react-hook-form + zod                         |
| Icons       | lucide-react                                  |

## ✦ Getting started

```bash
npm install
npm run dev       # http://localhost:3000
```

Other scripts:

```bash
npm run build     # production build
npm run start     # serve the production build
npm run lint      # eslint
npm run typecheck # tsc --noEmit
npm run format    # prettier --write .
```

> Requires Node 18.18+ (Node 20+ recommended).

## ✦ Make it yours

All content is centralized and strongly typed. Edit these files — layout adapts automatically:

| File                        | What it holds                                   |
| --------------------------- | ----------------------------------------------- |
| `src/content/site.ts`       | Name, brand, roles, bio, email, socials, nav    |
| `src/content/projects.ts`   | Projects (drives cards **and** detail pages)    |
| `src/content/skills.ts`     | Skill categories + proficiencies                |
| `src/content/experience.ts` | Work history + education + certifications        |
| `src/content/services.ts`   | Services offered                                |

Every placeholder value is marked with a `TODO` comment. Also replace:

- `public/resume.pdf` — your real résumé (currently a placeholder).
- Project `cover` images — swap the Unsplash URLs for optimized images in `/public`.
- `site.url` in `src/content/site.ts` — your production domain (used for SEO + sitemap).

### Design tokens

Colors, typography, spacing, radii, shadows, and motion easings live in
`src/app/globals.css` under `@theme`. Change a token once and it propagates everywhere.
The token structure is authored for a future light theme via `[data-theme="light"]`
(dark ships today).

## ✦ Contact form → Supabase

The form (`src/components/sections/Contact.tsx`) posts to `POST /api/contact`, which:

1. Validates with a shared Zod schema (`src/lib/contact-schema.ts`).
2. Drops bot submissions via a honeypot field.
3. **Saves the submission to Supabase** (table `public.contacts`) through the REST API using
   the publishable key, gated by Row-Level Security.
4. Optionally also emails a copy via [Resend](https://resend.com) if those env vars are set.
5. If neither is configured, runs in **demo mode** so the UX works with zero setup.

### Supabase setup

```bash
# .env.local
NEXT_PUBLIC_SUPABASE_URL=https://<your-project-ref>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_...   # publishable key — safe to expose
```

The `contacts` table (id, name, email, subject, message, created_at) has **RLS enabled with an
insert-only public policy**: anyone can submit the form, but the data can only be *read* from the
Supabase dashboard (Table Editor → `contacts`) or with the service_role key — never through the
public API. The insert policy also validates email format and field lengths at the database layer.

> Never put the `service_role` key in a `NEXT_PUBLIC_*` variable. The publishable/anon key is the
> only key this project needs, and it is designed to be public.

### Email notification (optional)

```bash
# .env.local
RESEND_API_KEY=your_key
CONTACT_TO=you@example.com
CONTACT_FROM="Portfolio <onboarding@resend.dev>"   # optional
```

## ✦ Architecture

```
src/
├─ app/
│  ├─ layout.tsx              # fonts, metadata, JSON-LD, providers, skip link
│  ├─ page.tsx                # homepage — composes sections
│  ├─ globals.css             # design tokens (@theme) + base + utilities
│  ├─ projects/[slug]/page.tsx# deep project detail (SSG + per-page metadata)
│  ├─ api/contact/route.ts    # validated contact endpoint (Supabase + Resend)
│  ├─ sitemap.ts · robots.ts · opengraph-image.tsx · icon.svg · not-found.tsx
├─ components/
│  ├─ ui/        # Button, Badge, Tag, Container, SpotlightCard, SectionHeading
│  ├─ layout/    # Navbar, Footer
│  ├─ sections/  # Hero, About, Skills, Projects, Experience, Services, Contact
│  ├─ three/     # HeroCanvas (boundary), HeroScene (R3F), StaticFallback
│  └─ motion/    # Reveal, Magnetic, ScrollProgress, CustomCursor, SmoothScroll
├─ content/      # typed, editable content
├─ hooks/        # usePrefersReducedMotion, useMediaQuery, useMousePosition
├─ lib/          # cn, motion tokens, seo, contact schema
└─ types/        # content types
```

**Server vs client:** sections are Server Components by default; only the interactive ones
(`Hero`, `Skills`, `Experience`, `Contact`, and the motion/3D utilities) opt into
`"use client"`. The 3D scene is a `dynamic(..., { ssr: false })` import gated behind an
IntersectionObserver.

## ✦ Performance notes

- Fonts self-hosted via `next/font` (no external requests, no layout shift).
- 3D chunk is lazily fetched, capped at `dpr [1, 1.8]`, and paused off-screen.
- Animations use transform/opacity only; `optimizePackageImports` trims icon/motion imports.
- Images go through `next/image` (AVIF/WebP, responsive `sizes`).

## ✦ Deployment (Vercel)

1. Push this repo to GitHub.
2. Import it at [vercel.com/new](https://vercel.com/new) — the framework auto-detects as Next.js.
3. (Optional) add the Resend env vars above under **Project → Settings → Environment Variables**.
4. Deploy. Update `site.url` to your final domain and redeploy so SEO metadata + sitemap are correct.

Any Node host works too:

```bash
npm run build && npm run start
```

## ✦ License

Personal portfolio template — adapt freely for your own use.
