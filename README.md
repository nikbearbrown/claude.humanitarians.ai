# claude.humanitarians.ai

**Humanitarians AI Fellows Research Project**

The research question: **How do you algorithmically find the best tools for Claude in a sea of 59,000+?**

Fellows build and test discovery, ranking, audit, and dedup methods — and publish the results that hold up to scrutiny. The catalog on this site is the publication surface: every listing has a completed audit signed with a commit SHA.

This site deploys as its own Vercel project mapped to the subdomain `claude.humanitarians.ai`. DNS and Vercel project mapping are configured manually by the project owner — not in this repo.

## Development

```bash
npm install --legacy-peer-deps
npm run dev         # http://localhost:3000
npm run build       # must pass clean with zero env vars
```

## Environment variables

See `.env.example` for all variables. Every Neon-backed page degrades gracefully to empty state when `DATABASE_URL` is not set.

⚠️ **Never copy bearbrown.co credentials here.** This is a separate Vercel project with its own Neon database and Blob store.

## Architecture

- Next.js 15 (App Router), React 19, TypeScript
- Tailwind CSS + shadcn/ui + HAI color system
- Catalog versioned in TypeScript (`data/catalog/entries.ts`) — no database required for the core directory
- Neon PostgreSQL for blog, videos, tools, substack (optional, degrades gracefully)
- Vercel Analytics + conditional Google Analytics

## Brand

This is a Humanitarians AI property. Brand authority: `humanitarians_html/` in the parent tree. Entity: Humanitarians AI Incorporated, EIN 33-1984805.

## Contributing

Fellows contribute discovery runs, audit methodology, and ranking experiments. Research happens in the open — findings ship to the catalog when they pass scrutiny.

→ [Join the Fellows Program](https://humanitarians.ai/fellows)
