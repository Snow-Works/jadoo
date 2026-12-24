# Jadoo — Online Travel Booking [https://jadooonlioneflightbooking.vercel.app]

A modern travel booking web app, i rebuilt from a vanilla HTML/CSS/JS project into a full-stack Next.js application.

> **Original repo:** [Jadoo-Online-Travel](https://github.com/Snow-Works) — static landing page + auth.
> **This repo:** Next.js 16 (App Router), TypeScript, CSS Modules, Framer Motion, signed cookie sessions, flight search, 5-step booking wizard, user-scoped dashboard.

---

## Features

- **Landing page** — animated hero (floating planes, parallax beige shape), services, destinations, trip steps, testimonials, brand marquee, newsletter, footer
- **Flight search** — filters (price, stops, airline, departure window), sort (price, duration, departure), skeleton loading, empty states, URL-as-source-of-truth so every search is shareable
- **5-step booking wizard** — flight summary → passenger details → seat selection → payment → confirmation
- **Auth** — signed HMAC-SHA256 cookie sessions, Next.js middleware route protection, signup + login, logout, redirect-back-after-login with open-redirect protection
- **Dashboard** — bookings filtered by logged-in user
- **Dark mode** — system-aware, persisted via `next-themes`
- **Responsive** — 320px up
- **Motion** — Framer Motion throughout (scroll-triggered animations, card reflow, hover states)

---

## Tech stack

| Layer            | Choice                                      |
| ---------------- | ------------------------------------------- |
| Framework        | Next.js 16 (App Router, Turbopack)          |
| Language         | TypeScript (strict)                         |
| Styling          | CSS Modules + CSS Variables (design tokens) |
| Animation        | Framer Motion                               |
| Auth             | Signed HMAC cookie sessions via Web Crypto  |
| Route protection | `middleware.ts` (Edge-compatible)           |
| Persistence      | localStorage (demo)                         |
| Linting          | ESLint + Prettier + Husky pre-commit        |
| Deployment       | Vercel                                      |

---

## Getting started

### Prerequisites

- Node.js 20+ (see `.nvmrc`)
- npm 10+

### Install

```bash
git clone https://github.com/Snow-Works/jadoo.git
cd jadoo
npm install
```

### Environment

```bash
cp .env.example .env.local
```

Generate `AUTH_SECRET`:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Paste the output into `.env.local`:

```text
AUTH_SECRET=<your-64-char-hex-string>
```

### Run

```bash
npm run dev
```

Open [https://jadooonlioneflightbooking.vercel.app]

### Demo credentials

```text
Email:    test@jadoo.com
Password: password123

Email:    test@jadoo.com
Password: password123
```

Or sign up for a new account (stored in localStorage — see "Auth model" below).

---

## Scripts

| Command                | What it does                            |
| ---------------------- | --------------------------------------- |
| `npm run dev`          | Start dev server                        |
| `npm run build`        | Production build                        |
| `npm run start`        | Serve the production build              |
| `npm run lint`         | ESLint                                  |
| `npm run typecheck`    | `tsc --noEmit` — TypeScript check       |
| `npm run format`       | Prettier write                          |
| `npm run format:check` | Prettier verify (used in CI/pre-commit) |

Husky runs Prettier on staged files before every commit via `lint-staged`.

---

## Architecture

```
src/
├── app/                    Next.js App Router
│   ├── api/                ── BACKEND BOUNDARY ──
│   │   ├── auth/
│   │   │   ├── login/      POST /api/auth/login    (demo accounts)
│   │   │   ├── session/    POST / DELETE session cookie
│   │   │   └── me/         GET current user
│   │   ├── flights/
│   │   │   ├── route.ts    GET search (from, to, cabin)
│   │   │   └── [id]/       GET single flight
│   │   └── bookings/
│   │       └── route.ts    POST booking (session-gated, server-priced)
│   ├── booking/            5-step wizard (middleware-protected)
│   ├── dashboard/          User bookings (middleware-protected)
│   ├── flights/            Flight search
│   ├── login/              Auth page
│   ├── layout.tsx          Root layout + theme provider
│   └── page.tsx            Landing
├── components/
│   ├── booking/            Wizard shell + StepIndicator + steps
│   ├── flights/            FlightCard, Filters, FlightsClient
│   ├── layout/             Navbar, Footer
│   ├── sections/           Landing page sections
│   └── ui/                 ThemeProvider, ScrollProgress
├── lib/
│   ├── auth/               Session signing, password hashing, user storage
│   ├── data/               Mock flights + seat map generator
│   └── storage/            localStorage helpers
├── middleware.ts           Route protection (/booking, /dashboard)
├── styles/globals.css      Design tokens + dark mode
└── types/                  TypeScript interfaces
```

**Backend boundary:** every file under `src/app/api/` is backend. Route Handlers live in `route.ts`; pages in `page.tsx`. `src/middleware.ts` runs before every protected request.

---

## Auth model & trade-offs

This is a **portfolio project**, so auth is deliberately simplified but architected correctly. What's real vs. what's demo:

| Concern            | What we do                                                          | What production would do                    |
| ------------------ | ------------------------------------------------------------------- | ------------------------------------------- |
| Password storage   | SHA-256 via Web Crypto (client-side)                                | bcrypt/argon2 + per-user salt (server-side) |
| User store         | localStorage + 2 hardcoded demo accounts                            | Database with unique constraints            |
| Session            | HMAC-SHA256 signed cookie, `httpOnly`, `sameSite=lax`, 7-day expiry | Same, plus refresh-token rotation           |
| Route protection   | `middleware.ts` on `/booking/*` + `/dashboard/*`                    | Same                                        |
| Price integrity    | Total **recomputed server-side** in `POST /api/bookings`            | Same                                        |
| User data boundary | Bookings filtered by `booking.userEmail === session.email`          | Same, via `WHERE user_id = ?`               |

**What's real (production-pattern code):**

- Sessions are signed — can't be forged without `AUTH_SECRET`
- Cookies are `httpOnly` — JavaScript can't read them (XSS-resistant)
- Middleware rejects unauthenticated requests before the page renders
- Server recomputes prices from trusted inputs (client never sends price)
- Bookings are filtered by the session's `email` — one user can't see another's

**What's demo (documented, not hidden):**

- Passwords are hashed client-side before localStorage — not a real backend
- Signup users don't sync across browsers/devices
- No email verification, no password reset flow
- Payment is a mock — no Stripe

The interesting engineering is on the server side, and it's all production-pattern code.

---

## Deploying

### Vercel (recommended)

1. Push this repo to GitHub
2. Import at [vercel.com/new](https://jadooonlioneflightbooking.vercel.app)
3. Add environment variable `AUTH_SECRET` (same value from `.env.local`, or generate a new one for production)
4. Deploy

Vercel auto-detects Next.js. API routes become serverless functions.

### Any other Node host

Requires Node 20+. Set `AUTH_SECRET` in the environment.

---

## License

MIT
