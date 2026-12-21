# CareSync Web

Frontend for **CareSync — Next-Gen Telehealth & Specialist Care Booking Platform**.
A Next.js App Router application providing the public site, authentication flows
and the three role-based dashboards (Patient, Operator, Administrator).

> **Status:** foundation complete — routing, design system, API/auth clients and
> form tooling are in place and verified. Business modules (specialists, slots,
> appointments, payments, admin, AI) land per `../docs/development-roadmap.md`.

**Backend:** `../api` (Express) · **Design docs:** `../docs/`

---

## Tech stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack) |
| Language | TypeScript, `strict: true` |
| Styling | Tailwind CSS v4 |
| Components | shadcn/ui (Radix primitives) |
| Server state | TanStack Query v5 |
| HTTP | Axios (single shared instance) |
| Forms | React Hook Form + Zod |
| Auth | Better Auth **client** → external Express auth server |
| Toasts | Sonner |
| Animation | Motion |
| Charts | Recharts |
| Theme | next-themes |
| Icons | Lucide React |

---

## Local setup

```bash
# 1. Install dependencies
npm install

# 2. Create your environment file
cp .env.example .env
#    defaults point at http://localhost:8080 — the backend must match

# 3. Start the dev server
npm run dev
```

Open <http://localhost:3000>.

> **Order matters:** the backend must be running before authentication can be
> exercised. `npm run build` must also run at least once before
> `npm run typecheck` on a fresh clone (Next.js generates route types during
> the build).

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Next.js dev server with Turbopack |
| `npm run build` | Production build — also regenerates `.next/types` |
| `npm start` | Serve the production build |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint (expects 0 errors, 0 warnings) |
| `npm run lint:fix` | ESLint with autofix |

**Verify before every commit:** `npm run build && npm run typecheck && npm run lint`
(in that order — `typecheck` depends on the generated route types).

---

## Project structure

```
web/
├── .env.example            public URLs only — never secrets
├── components.json         shadcn/ui configuration
├── next.config.ts
├── src/
│   ├── proxy.ts            route guard (Next 16's replacement for middleware.ts)
│   │
│   ├── app/                ROUTES ONLY — no business logic
│   │   ├── layout.tsx      root layout: fonts, metadata, <AppProviders>
│   │   ├── globals.css     design tokens (oklch palette, semantic colours)
│   │   ├── error.tsx       route error boundary
│   │   ├── not-found.tsx   global 404
│   │   ├── (public)/       /  /pricing  /about  /contact
│   │   ├── (auth)/         /login  /register  /forgot-password  /reset-password
│   │   └── (dashboard)/    /dashboard/**  /settings   (behind RequireAuth)
│   │
│   ├── components/
│   │   ├── ui/             shadcn/ui primitives — generated, treat as vendor code
│   │   ├── design/         CareSync design system (PageHeader, StatCard, states…)
│   │   └── layout/         public header/footer, dashboard shell
│   │
│   ├── features/           product code, one folder per domain
│   │   ├── auth/           schemas · api · session · components
│   │   └── settings/       profile / appearance / security panel
│   │
│   ├── config/             env.ts (public vars), site.ts, navigation.ts
│   ├── providers/          Theme → Query → Session → Tooltip → Toaster
│   ├── hooks/              use-debounce, use-mounted, use-media-query, use-toast…
│   ├── lib/
│   │   ├── api/            the ONE Axios instance, ApiError, unwrap, verbs
│   │   ├── auth/           the ONE Better Auth client + AuthError
│   │   ├── form/           useZodForm + resolver helpers
│   │   ├── query/          QueryClient, query-key factories, helpers
│   │   ├── validation/     shared Zod field validators
│   │   ├── rbac.ts         role → route mapping (PRESENTATION ONLY)
│   │   └── utils.ts        cn()
│   └── types/              api.ts (transport), domain.ts (business contracts)
```

### Rules this structure enforces

1. **`src/app/` holds routes, not logic.** Pages compose components; they never
   call Axios and contain no business rules.
2. **`features/` is where product code lives.** A feature owns its schema,
   service, hooks and components. Features share through `lib/`, `types/` or
   `components/design/` — never by importing each other's internals.
3. **`lib/` is the only place infrastructure is defined.** Exactly one Axios
   instance, one Better Auth client, one QueryClient, one `cn()`.
4. **Client Components only where genuinely required** — providers, session,
   forms and interactive shells. Everything else stays a Server Component.
5. **Frontend role data is presentation only.** Route guards improve navigation;
   the Express API authorizes every protected request.

---

## Environment variables

See [`.env.example`](.env.example).

| Variable | Default | Purpose |
|---|---|---|
| `NEXT_PUBLIC_API_BASE_URL` | `http://localhost:8080/api/v1` | Express REST base URL |
| `NEXT_PUBLIC_BETTER_AUTH_URL` | `http://localhost:8080/api/auth` | Better Auth base URL |
| `NEXT_PUBLIC_APP_URL` | `http://localhost:3000` | public origin (OAuth callbacks, metadata) |

These are **public URLs**, safe to expose. Database credentials, Better Auth
secrets, payment keys and the Gemini key live only on the backend.

---

## Routes

| Group | Routes |
|---|---|
| `(public)` | `/` · `/pricing` · `/about` · `/contact` |
| `(auth)` | `/login` · `/register` · `/forgot-password` · `/reset-password` |
| `(dashboard)` | `/dashboard` (role redirect) · `/dashboard/patient/**` · `/dashboard/operator/**` · `/dashboard/admin/**` · `/settings` |

`/dashboard` resolves to the signed-in role's home route, so every post-login
redirect targets a single decision point.

---

## Verification

```bash
npm run build       # production build + route type generation
npm run typecheck   # tsc --noEmit
npm run lint        # eslint — 0 errors, 0 warnings
```

All three currently pass.

---

## Deployment (Vercel)

- **Build command:** `npm run build` · **Output:** default Next.js output
- Set the three `NEXT_PUBLIC_*` variables to the deployed Vercel and Render URLs
- The backend must list the Vercel origin in `CLIENT_URL` (CORS) and in Better
  Auth's trusted origins, or cookies will be rejected cross-site
- Hard-refreshing a private route must preserve the session — this is an
  explicit assignment acceptance criterion

---

## Related documents

| Doc | Contents |
|---|---|
| `../docs/requirements.md` | consolidated assignment requirements + open decisions |
| `../docs/architecture.md` | system topology, middleware pipeline, security posture |
| `../docs/api-design.md` | endpoint contract this app consumes |
| `../docs/development-roadmap.md` | phase-by-phase plan |
| `../docs/frontend-architecture.md` | full frontend design contract |
