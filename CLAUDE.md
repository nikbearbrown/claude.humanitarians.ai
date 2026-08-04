# CLAUDE.md — claude.humanitarians.ai

## What this site is

**claude.humanitarians.ai** is a Humanitarians AI fellows research project.

The research question, stated plainly: **How do you algorithmically find the best tools for Claude in a sea of 59,000+?**

Fellows build and test four interconnected methods:
- **Discovery** — crawling GitHub, the claude.ai marketplace, and community indexes to find candidate tools at scale
- **Ensemble ranking** — combining multiple signals algorithmically (install success rate, risk scan results, code-to-prose ratio, commit activity) — no single metric is sufficient
- **Audit pipeline** — sandboxed install checks, static risk scans (outbound network calls, exec patterns, prompt-injection strings), and triviality filters; each audit is signed with the commit SHA it ran against
- **Dedup & clustering** — identifying near-identical tools by code-similarity clustering, then verifying whether clusters are genuine duplicates or independent implementations

The catalog on this site is the publication surface: every listing requires a completed audit. The research is the process; the catalog is the evidence.

## Repository

- **GitHub remote:** `https://github.com/nikbearbrown/claude.humanitarians.ai` — CORRECT, keep it
- **Deployed to:** Vercel project mapped to the subdomain `claude.humanitarians.ai`
- **DNS/Vercel mapping:** manual — not in this repo

## Brand authority

`/Users/bear/Documents/CoWork/bear-textbooks/books/humanitarians_html` is the canonical humanitarians.ai site. Take brand decisions from there, not from bearbrown.co.

Key brand files already ported:
- `components/Header/Header.tsx` — HAI header with AI+1/Fellows/Projects/Videos nav (→ humanitarians.ai) + Directory/Criteria for this site
- `components/Footer/Footer.tsx` — HAI footer (Humanitarians AI entity, nonprofit info)
- `app/globals.css` — HAI `--hai-*` token set (obsidian/blood-red/warm-clay/dim-gray/mist/silver); `--p-*` aliases remapped to HAI equivalents so catalog components compile unchanged
- `app/layout.tsx` — Inter font (no EB Garamond), `@next/third-parties/google` for GA

## Tech stack

- **Framework:** Next.js 15, React 19, TypeScript 5
- **Styling:** Tailwind CSS 3.4 + shadcn/ui (Radix primitives) + CSS variables in `app/globals.css`
- **Dark mode:** class-based via `next-themes` (light default)
- **Icons:** lucide-react
- **Search:** Fuse.js (client-side catalog search)
- **Database:** Neon (serverless PostgreSQL) — blog, videos, tools, substack
- **Editor:** TipTap (blog editor)
- **Storage:** Vercel Blob (image uploads)
- **Analytics:** Vercel Analytics + conditional Google Analytics via `@next/third-parties/google`

## Environment variables

⚠️ **NEVER copy bearbrown.co's env here.** This is a separate Vercel project with its own Neon database and Blob store. Sharing credentials would write into bearbrown.co's production database.

See `.env.example` for all required variables. Every Neon-backed page degrades gracefully to empty state with no env vars — `npm run build` must pass clean with zero env vars.

```
DATABASE_URL=               # Neon PostgreSQL — provision a NEW project for this site
ADMIN_PASSWORD=             # Password for /admin/login
NEXT_PUBLIC_SITE_URL=https://claude.humanitarians.ai
BLOB_READ_WRITE_TOKEN=      # Vercel Blob — provision fresh, not bearbrown.co's
NEXT_PUBLIC_GA_ID=          # Set in Vercel project, never committed
YOUTUBE_API_KEY=            # Only needed for YouTube import feature
```

## Information architecture

| Route | What it is |
|---|---|
| `/` | **THE DIRECTORY** — research question hero, four areas, join CTA, stats bar, catalog with Fuse.js search |
| `/plugins/[slug]` | **Verdict page** — tier WITH RECEIPTS (sha, date, each check), install command, repo link |
| `/criteria` | **Listing criteria** — what we test, what fails, why breadth is not the goal |
| `/blog` | Blog feed (Neon-driven, Tiptap editor) |
| `/videos` | Videos (Neon-driven) |
| `/tools` | Tools directory (Neon + filesystem artifacts) |
| `/notes`, `/dev`, `/talks`, `/books` | Filesystem browsers |
| `/substack/[section]/[slug]` | Substack articles (Neon-driven) |
| `/privacy`, `/terms-of-service` | HAI legal — entity is Humanitarians AI Incorporated, EIN 33-1984805 |
| `/admin/*` | Admin dashboard (password-protected) |

## The catalog (`data/catalog/`)

Versioned in the repo as TypeScript files — no database.

- `data/catalog/types.ts` — TypeScript types
- `data/catalog/entries.ts` — All entries. Exports `getEntries()`, `getEntry(slug)`, `CATALOG_META`

**Hard rules:**
- No audit, no listing. An entry with no completed audit does not ship.
- No failed installs. If the install check fails, find a different entry.
- Tiers are derived from audit fields — never hand-waved.

**Adding an entry:** clone the repo, record HEAD sha, count prose/code lines, run the install in a sandbox, audit all hook scripts for outbound calls/filesystem writes/exec patterns, write the `CatalogEntry`.

## HAI color palette

| Token | Hex | WCAG on white | Role |
|---|---|---|---|
| `--hai-obsidian` | `#1B1B1B` | 17.22:1 AAA | Primary text (`--p-ink`) |
| `--hai-blood-red` | `#7A0000` | 11.5:1 AAA | Primary / danger (`--primary`, `--p-vermilion`) |
| `--hai-warm-clay` | `#A89068` | 3.06:1 AA large | Decoration only (`--p-terra`) |
| `--hai-dim-gray` | `#4A4D4F` | 8.52:1 AAA | Secondary text (`--p-ink-soft`) |
| `--hai-mist` | `#797C7F` | 4.2:1 AA large | Muted text (`--p-ink-muted`) |
| `--hai-silver` | `#8F8F8F` | 3.23:1 AA large | Borders only |
| `--hai-white` | `#FFFFFF` | — | Page background (`--p-bg`) |

**warm-clay on white = 3.06:1 — decorative only, never meaning-bearing.**
**blood-red on white = 11.5:1 — use for buttons, links, emphasis.**

## Files moved to `_to_delete/`

These bearbrown.co-specific marketing pages have been moved out but not deleted:
- `_to_delete/app/consulting/` — Bear Brown consulting manifesto
- `_to_delete/app/method/` — Bear Brown method pages
- `_to_delete/AUDIT-WAVE-1.md` — audit seed doc (bearbrown.co scoped)

## What NOT to do

- Do not copy bearbrown.co credentials into this project's env
- Do not add entries to the catalog without a completed audit (sha, date, install check, risk scan)
- Do not use color alone to convey tier or pass/fail — always pair with shape + label
- Do not use warm-clay (#A89068) for anything meaning-bearing — it is below WCAG 3:1 threshold for small text
- Do not add a "pending" tier — the site's thesis is verification; an unaudited entry cannot ship
- Do not rebuild the blog/tools/Neon internals — update their chrome only
- Do not commit .env or credentials to git
- Do not push without Bear's explicit instruction

## Commands

```bash
npm install --legacy-peer-deps   # install deps (--legacy-peer-deps required)
npm run dev                       # dev server on port 3000
npm run build                     # production build — run after every change
npm run lint                      # ESLint
```

Build must pass clean with zero env vars — Neon pages degrade gracefully.

## Standing instructions

After every session, update CLAUDE.md to reflect any changes.
