# The Literary Legacy of Ed Stauffer

Author website for **The Ed Stauffer Legacy Editions**, published by Janice Stauffer Publishing.

Next.js (App Router) · TypeScript · Tailwind CSS · Framer Motion · deployed on Vercel.

## Local setup

Requires Node 20.9 or newer.

## Design tokens

Colours live as CSS variables in `src/app/globals.css` and are exposed as Tailwind tokens in `tailwind.config.ts` (`bg-ink`, `text-gold`, `border-smoke`, …). Type scale, spacing and motion easing are defined there too. Pages must use these tokens rather than one-off values. See `/styleguide`.

## Editing book content

All book content is in `src/data/books.ts`. Synopses are the client's official copy. Fields still waiting on the client are marked `TODO`; the site hides them or shows a "coming soon" state.

To release *My Ex*: add its cover to `public/images/covers/`, then change `cover` and `status` on its entry.
