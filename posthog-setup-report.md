<wizard-report>
# PostHog post-wizard report

The wizard has completed a deep integration of PostHog into the DevEvents Next.js App Router project. Here is a summary of all changes made:

- **`instrumentation-client.ts`** (new file): Initializes PostHog client-side using the `posthog-js` SDK via the Next.js 15.3+ `instrumentation-client` convention. Configured with a reverse proxy host (`/ingest`), exception capture enabled, and debug mode in development.
- **`next.config.ts`**: Added PostHog reverse proxy rewrites (`/ingest/static/*` and `/ingest/*`) and `skipTrailingSlashRedirect: true` to ensure reliable event delivery and bypass tracking blockers.
- **`.env.local`**: Created with `NEXT_PUBLIC_POSTHOG_KEY` and `NEXT_PUBLIC_POSTHOG_HOST` environment variables (covered by `.gitignore`).
- **`app/page.tsx`**: Converted to a client component (`'use client'`); added `explore_events_clicked` capture on the "Explore Events" CTA button click.
- **`app/components/EventCard.tsx`**: Converted to a client component; added `event_card_clicked` capture on event card link clicks, with properties `event_title`, `event_slug`, `event_location`, and `event_date`.
- **`app/components/Header.tsx`**: Converted to a client component; added `create_event_clicked` capture on the "Create Event" nav link click.

## Events instrumented

| Event | Description | File |
|---|---|---|
| `explore_events_clicked` | User clicks the "Explore Events" CTA button on the homepage hero — top of the event discovery funnel | `app/page.tsx` |
| `event_card_clicked` | User clicks on an event card to view event details — key conversion event | `app/components/EventCard.tsx` |
| `create_event_clicked` | User clicks the "Create Event" button in the navigation header | `app/components/Header.tsx` |

## Next steps

We've built some insights and a dashboard for you to keep an eye on user behavior, based on the events we just instrumented:

- **Dashboard**: [Analytics basics](https://us.posthog.com/project/332727/dashboard/1334452)
- **Insight**: [All Navigation Events (30d)](https://us.posthog.com/project/332727/insights/X3XUUSja) — Daily trend of all three tracked events together
- **Insight**: [Event Discovery Funnel: CTA to Card Click](https://us.posthog.com/project/332727/insights/7bnj9Tk7) — Conversion funnel from "Explore Events" to event card click
- **Insight**: [Unique Users Clicking Event Cards (30d)](https://us.posthog.com/project/332727/insights/5sICvDb7) — Daily unique users (DAU) engaging with event listings
- **Insight**: [Create Event Intent (30d)](https://us.posthog.com/project/332727/insights/aQ5S32Bq) — Daily trend of supply-side intent via "Create Event" nav clicks

### Agent skill

We've left an agent skill folder in your project. You can use this context for further agent development when using Claude Code. This will help ensure the model provides the most up-to-date approaches for integrating PostHog.

</wizard-report>
