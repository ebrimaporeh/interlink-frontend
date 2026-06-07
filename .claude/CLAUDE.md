# interlink-frontend — Public Website

## Stack

- **React** 19.2 + **Vite** 8.0 (port 5173)
- **Routing**: React Router DOM 7.15
- **Server state**: TanStack React Query 5.100
- **Styling**: Tailwind CSS 4.2 (configured via `@import "tailwindcss"` — no config file)
- **Animation**: Framer Motion 12.38
- **Icons**: Lucide React, React Icons
- **HTTP**: Axios with JWT interceptors

## Running

```bash
npm run dev       # http://localhost:5173
npm run build     # production build → dist/
npm run preview   # preview production build
```

## Data loading strategy — B+A

**Option B (static defaults)**: `src/data/data.js` contains hardcoded default values
for nav links, hero stats, contact info, footer links, and other UI-only copy.
These sections render immediately with zero network requests and are the source of
truth for static UI text.

**Option A (localStorage persistence)**: `src/providers/QueryProvider.jsx` wraps the
app with `PersistQueryClientProvider`. After the first API fetch, all React Query data
is serialised to `localStorage` under the key `INTERLINK_QUERY_CACHE`. On subsequent
page loads (even after a browser restart) data is served instantly from localStorage.

- `staleTime: 24h` for static content (about, team, courses, policies, gallery)
- `staleTime: 1h` for semi-static content (blog, resources, testimonials)
- Cache busting: admin panel writes `INTERLINK_CACHE_BUST` to localStorage;
  `QueryProvider` reads it as the `buster` to invalidate the persisted cache

## Key directories

```
src/
├── api/
│   ├── client.js       # Axios instance — auto-attaches JWT, handles 401 refresh
│   ├── endpoints.js    # All API call functions grouped by domain
│   └── queryKeys.js    # Centralised React Query cache key definitions
├── hooks/              # Custom hooks (one file per domain)
│   ├── useAuth.js      # login, register, profile, logout
│   ├── useCourses.js   # courses, categories, enrollments, reviews
│   ├── useContent.js   # about, team, gallery, testimonials, policies, FAQs, homepage
│   ├── useBlog.js      # blog posts + categories
│   └── useResources.js # resources, categories, bookmarks, trending, search
├── pages/              # Route-level page components
├── components/         # Reusable UI components
│   ├── common/         # Nav, Lightbox, EnrollModal
│   └── layout/         # Layout wrapper
├── providers/
│   └── QueryProvider.jsx  # React Query + localStorage persistence
└── data/
    └── data.js         # Static defaults (nav, hero, footer, contact, courses list)
```

## API

Base URL: `VITE_API_URL` env var, defaults to `http://127.0.0.1:8000/api`.
All requests go through `src/api/client.js` which:
1. Attaches `Authorization: Bearer <access_token>` from localStorage
2. On 401 → silently refreshes via `/auth/token/refresh/`
3. On refresh failure → clears tokens and redirects to `/login`

## Pages

| Route | Component | Data source |
|---|---|---|
| `/` | HomePage | `useHomepage`, `useCourses`, `useTestimonials` + data.js defaults |
| `/about` | AboutPage | `useAbout`, `useTeam`, `useAchievements` |
| `/courses` | CoursesPage | `useCourses`, `useCourseCategories` |
| `/resources` | ResourcesPage | `useResources`, `useResourceCategories`, `useTrendingResources` |
| `/blog` | BlogPage | `useBlogPosts`, `useBlogCategories` |
| `/gallery` | GalleryPage | `useGalleryItems`, `useGalleryCategories` |
| `/policies` | PoliciesPage | `usePolicies`, `usePolicyCategories` |
| `/contact` | ContactPage | `useSubmitContact` (mutation) + data.js contact info |

## Conventions

- Hooks are the **only** place API calls happen — pages never call `axios` directly.
- `data.js` is for **static UI copy only** — never use it as a fallback for dynamic
  API data. Use React Query's `placeholderData` if a fallback is needed.
- Tailwind v4: use utility classes directly, no `tailwind.config.js`.
- Do not add `refetchOnMount: true` to STATIC_CACHE queries; the default is already
  set to refetch only when stale (> 24h).
