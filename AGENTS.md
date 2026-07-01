# Event App Project Notes

## Project Goal

This project is an Astro-based cultural guide and events listing site. The main goal is to learn Astro in practice while building a realistic foundation for a future events platform.

The site should use Astro as a content-first framework:

- Fast server-rendered/static HTML by default.
- Minimal client-side JavaScript.
- Interactive islands only where browser behavior is genuinely needed.
- Clear content structure that can later be connected to a CMS or admin panel.

## Product Concept

The product is a city events guide with:

- A home page.
- An events listing page.
- Individual event detail pages.
- Automatic separation of upcoming and past events.
- Date/type/price/location metadata for every event.
- Search and filters, preferably handled on the server first.

The intended editorial feel is:

> Poster-like city events guide with a cultural magazine presentation.

## Visual Direction

The design direction is inspired by Quin, especially its events section:

- Large poster-style event cards.
- Left-side intro block with section title, short copy, filters, and search.
- Right-side vertical feed of events.
- Calm light background.
- Near-black typography.
- White event cards.
- Color primarily comes from event images.
- Confident editorial typography.
- Simple segmented filters.
- Dense square buttons and navigation.
- The site should feel like a curated cultural guide, not a table of listings.

## Astro Architecture Principles

Prefer this route structure:

```text
src/pages/
  index.astro
  events/index.astro
  events/[slug].astro
```

Prefer these component boundaries:

```text
src/components/
  EventCard.astro
  EventFilters.astro
  SearchBox.jsx or SearchBox.tsx
```

Use `.astro` components for static content and layout whenever possible. Use React/Vue/Svelte islands only for behavior that needs browser interactivity.

Do not turn the site into a SPA. Astro should deliver usable HTML without JavaScript.

## Event Data Model

Each event should eventually support:

- `title`
- `slug`
- `date`
- `time`
- `venue`
- `price`
- `description`
- `images`
- `links`
- `contacts`
- `type`
- `isOnline`
- `isFree`

Start with local data, preferably Astro Content Collections or a structured local data file. Keep the data shape easy to replace with a CMS later.

## Filtering And Search

The listing page should support filters such as:

- All
- Today
- Weekend
- Free
- Online

Server-rendered filtering should be preferred for stable filters. Client-side JavaScript can be added later for live search or instant filtering if it improves the experience.

Past events should be hidden from the main listing or moved into an archive.

## Implementation Preferences

- Keep the first version simple and understandable.
- Prefer Astro-native pages, layouts, and components.
- Use semantic HTML and accessible links/buttons.
- Avoid unnecessary dependencies.
- Avoid global client-side state unless the feature truly needs it.
- Make data, filtering logic, and presentation easy to understand separately.
- Add comments only where they clarify non-obvious logic.

## Initial Milestone

The first useful milestone should include:

- Astro project scaffold.
- Basic layout and global styles.
- Local event data.
- Home page.
- Events listing page.
- Dynamic event detail pages via `events/[slug].astro`.
- Poster-style event cards.
- Server-side filtering for core filters.
- Optional small interactive island for search only if needed.
