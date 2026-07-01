# Event App

Astro-based cultural guide and events listing site. The project is intentionally content-first: fast HTML by default, local content collections, and browser JavaScript only where an island is genuinely useful.

## Stack

- Astro
- Astro Content Collections
- Node.js 22
- Native `node:test` for small logic tests

## Commands

```bash
npm install
npm run dev
npm test
npm run build
```

The local development server runs at:

```text
http://127.0.0.1:4321/
```

## Project Shape

```text
src/pages/
  index.astro
  events/index.astro
  events/[slug].astro

src/components/
  EventCard.astro
  EventFilters.astro

src/content/events/
  *.md
```

Event data currently lives in Markdown files under `src/content/events`. The structure is designed so the source can later be replaced with a CMS.

## Notes

The events listing uses server-rendered query parameters for filters and search. The first version deliberately avoids SPA behavior.
