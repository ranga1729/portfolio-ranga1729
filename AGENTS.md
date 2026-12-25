<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Project overview

Personal portfolio for **Ranga Mudunkotuwa** (software engineer + part-time O/L ICT tutor, Sri Lanka). Next.js 16 App Router + React 19 + TypeScript (`strict: true`), Tailwind CSS v4 (`app/globals.css` uses `@theme inline` tokens), `motion`/`gsap`, `lucide-react`/`react-icons`, shadcn/Radix primitives (`components.json`, `@/components/ui`).

## Commands (npm; `package-lock.json` present)

- `npm run dev` — Next dev server
- `npm run build` — production build
- `npm run start` — serve production build
- `npm run lint` — ESLint (`eslint.config.mjs`, Next core-web-vitals + TS rules)
- No test script is configured. There is no `typecheck` script; use `npx tsc --noEmit` when a type check is needed.

## Routes / structure

- `app/page.tsx` → `/` (single-page portfolio composed from `components/*` sections).
- `app/class/page.tsx` → `/class` (O/L ICT class schedule; metadata + JSON-LD in `components/class/`).
- `app/articles/page.tsx` → `/articles` (articles listing; uses `data/articles.ts` + `components/articles/`).
- `app/sli/page.tsx` → `/sli` (SL Inspire page; content in `components/sli/`, `data/sli.ts`).
- `app/layout.tsx`: global fonts/metadata, `Header`/`Footer`, `PersonJsonLd`, Vercel analytics/speed insights; GA renders only when `NEXT_PUBLIC_GA_ID` is set.
- `app/robots.ts`, `app/sitemap.ts`: crawler metadata (sitemap `lastModified` is hardcoded—update when publishing content changes).

## Source of truth for content

- `types/general.ts` and `types/class.ts`/`types/articles.ts`/`types/sli.ts`: shared shapes.
- `data/general.ts`: main site content (nav, about, roles, experience, education, projects, tech stack, socials, contact/CV). Prefer editing data here over hardcoding copy in components.
- `data/class.ts`: institute schedules/contact/map data used by `/class` and class JSON-LD.
- `data/articles.ts`: article cards/metadata.
- When changing names, phone numbers, URLs, schedules, or profile claims, keep these in sync: `data/general.ts`, `data/class.ts`, `components/person-json-ld.tsx`, `components/class/class-schedule-json-ld.tsx`, `app/layout.tsx` metadata, `public/llms.txt`, and route metadata.

## Project-specific conventions / gotchas

- Use `@/` imports. Keep components typed against `types/*`.
- Match existing visual language (dark theme, mono labels, `font-heading`, bordered cards, subtle motion). Preserve basic a11y (semantic sections/headings, alt text, focus-visible, labels for icon-only links).
- `next.config.ts` enables `cacheComponents` and partial prerendering/prefetching; follow Next 16 App Router constraints when adding data fetching or dynamic behavior.
- Canonical site URL defaults to `https://rangamudunkotuwa.vercel.app` but is driven by `NEXT_PUBLIC_SITE_URL` in layout/robots/sitemap/JSON-LD. Set it for non-default deployments.
- `public/llms.txt` is manually maintained (not generated). It currently contains class/profile facts that can drift from `data/class.ts`; update it alongside content changes.
- No `.github` workflows or repo-local OpenCode config are present.

