# Veynqor Website

The marketing website for [Veynqor, Inc.](https://veynqor.com) — fleet intelligence infrastructure for commercial EV operators.

Built with **Next.js 16** (App Router), **React 19**, **Tailwind CSS v4**, and **TypeScript**.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Routes

| Route | Description |
|-------|-------------|
| `/` | Homepage: B2B hero ("See Deeper. Act Sooner.") |
| `/products` | Product overview (V-DRIVE + SIGNAL) |
| `/products/v-drive` | V-DRIVE edge telemetry device details |
| `/products/signal` | SIGNAL cloud analytics platform details |
| `/products/v-shadow` | V-SHADOW AI repair guide (in development) |
| `/products/signal/demo` | SIGNAL live demo, with links to the SIGNAL app and the engineering view |
| `/use-cases` | Use cases (Turo Hosts, Fleet Operators, Transit, Rental) |
| `/contact` | Contact / demo request form |
| `/privacy` | Privacy policy |

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `SLACK_WEBHOOK_URL` | No | Slack webhook for contact form notifications |

## Redirects

`/kickstarter` redirects to `/products/v-drive` (set in `next.config.ts`). The Kickstarter
landing page, its email capture form and the subscribe API were removed because the campaign
is not running. They remain in git history.

## External app links

The SIGNAL app and the engineering view are linked from the navigation, the footer, the SIGNAL
page and the live demo page. Their URLs live in one place: `src/lib/links.ts`.

## Scripts

```bash
npm run dev      # Start dev server
npm run build    # Production build
npm run start    # Start production server
npm run lint     # ESLint
```

## Deploy on Vercel

The easiest way to deploy is with the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme).

See the [Next.js deployment docs](https://nextjs.org/docs/app/building-your-application/deploying) for details.
