<div align="center">

# Waitwell

**A live walk-in waitlist for barbers, clinics and repair counters: customers join from their phone and wait anywhere, staff run the line from one board, and wait times learn from how long each service really takes.**

<p><a href="https://csjony.github.io/waitwell/demo/"><img alt="Live demo" src="https://img.shields.io/badge/Live%20demo-try%20it-1e293b?style=for-the-badge"></a></p>

<p><a href="https://github.com/csjony/waitwell/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/csjony/waitwell/actions/workflows/ci.yml/badge.svg"></a>
<a href="https://github.com/csjony/waitwell/actions/workflows/pages.yml"><img alt="Demo site build" src="https://github.com/csjony/waitwell/actions/workflows/pages.yml/badge.svg"></a><br>
<img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white">
<img alt="NestJS" src="https://img.shields.io/badge/NestJS-E0234E?style=flat-square&logo=nestjs&logoColor=white">
<img alt="tRPC" src="https://img.shields.io/badge/tRPC-2596BE?style=flat-square&logo=trpc&logoColor=white">
<img alt="Nuxt" src="https://img.shields.io/badge/Nuxt-00DC82?style=flat-square&logo=nuxt&logoColor=white">
<img alt="Svelte" src="https://img.shields.io/badge/Svelte-FF3E00?style=flat-square&logo=svelte&logoColor=white">
<img alt="PostgreSQL" src="https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white">
<img alt="Docker" src="https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white">
<img alt="license MIT" src="https://img.shields.io/badge/license%20MIT-64748b?style=flat-square"></p>

</div>

> Portfolio project, built with AI-assisted engineering. The barbershop, its staff and its customers are made up.

![Waitwell walkthrough: staff sign in, a customer joins on their phone and asks for a text, staff call them, the phone shows it's their turn, and they're served](docs/walkthrough.gif)

A walk-in line at a busy barbershop is a crowd by the door and a guess at the wait. Waitwell replaces it with a link or QR code: the customer picks a service, gets a number and a live estimate on their phone, and can say they're running late or leave the line. Staff see the whole line on one board, call the next person (with a text if they asked for one), start and finish services, and mark no-shows. Every finished service updates that service's average, so "about 25 min" gets more honest through the day.

The [live demo](https://csjony.github.io/waitwell/demo/) puts the staff board and a customer's phone side by side. Both run the real tRPC router and queue logic in your browser, on a shared in-browser store, so nothing you type leaves the page. Sign in with any name (the demo PIN is filled in), join the line on the phone, and watch the board change.

## For reviewers

**What it shows, in 30 seconds**

- **One typed API, end to end.** The tRPC router is the contract: the NestJS server mounts it, the Nuxt dashboard and the Svelte widget call it with full type inference, and live updates are tRPC subscriptions over server-sent events. Change a field and all three fail to compile.
- **NestJS used for what it's good at:** modules and providers for config, the database pool, the repository and the queue; lifecycle hooks for migrations, seeding and the text outbox; Helmet, CORS and health/readiness endpoints.
- **Correct under concurrency.** Changes to one shop's line take turns (a row lock held for one transaction), so two staff can't fill the last chair twice, a call and its text are stored together, and every update also checks the version the person saw. Tests press everything at once on a real PostgreSQL.
- **Nobody loses their place.** A phone whose join was answered into a dead spot asks again with the same key and gets the same ticket. A server restart or a lost connection leaves the ticket on screen and catches up by itself.
- **Privacy by design.** A phone number is kept only while the visit is open (a database check enforces it), staff see only its last two digits, and the outbox redacts it once a text is handed off or dropped. A visit nobody closed is closed after twelve hours, so a number can't linger. Staff see only their own shop's line and texts. Customers reach their ticket with a secret they alone hold; a wrong secret gets the same answer as a missing ticket.
- **Two front ends for two jobs.** The customer side is a Svelte 5 custom element, `<waitwell-widget>`, that drops into any site with one script tag. The staff side is a Nuxt 4 app.

**Code worth reading**

| File | Why |
| --- | --- |
| [`packages/core/src/eta.ts`](packages/core/src/eta.ts) | The wait estimate: simulates each chair, uses learned service times (EWMA with outlier clamping), keeps called customers at the front |
| [`packages/core/src/queue.ts`](packages/core/src/queue.ts) | Every rule of the line: joins, running late, calling, starting, finishing, no-shows, staff limits |
| [`packages/core/src/router.ts`](packages/core/src/router.ts) | The tRPC router, the staff-session middleware and the live subscriptions |
| [`apps/api/src/pg-repo.ts`](apps/api/src/pg-repo.ts) | PostgreSQL repository: one change to a line at a time, optimistic updates, migrations under an advisory lock, an outbox with retries |
| [`apps/api/src/queue.module.ts`](apps/api/src/queue.module.ts) | The NestJS wiring: providers, lifecycle hooks, the outbox loop |
| [`apps/widget/src/Widget.svelte`](apps/widget/src/Widget.svelte) | The customer widget as a custom element |
| [`apps/dashboard/app/components/Board.vue`](apps/dashboard/app/components/Board.vue) | The staff board, driven by one live subscription |
| [`packages/demo/src/index.ts`](packages/demo/src/index.ts) | How the demo runs the real router in the browser, shared across tabs and the phone frame |

**Tests:** 41 tests. The queue rules run against an in-memory store; the API tests start the real NestJS app on PostgreSQL and drive it over HTTP with the tRPC client (including staff who press Start together, the same join sent four times, and two servers draining one outbox); the widget test mounts `<waitwell-widget>` and joins the line. CI also builds the Docker image, brings up the compose stack and checks it answers, and the demo build takes the screenshots below, failing if the page doesn't do what this README says.

## How it fits together

```mermaid
flowchart LR
  subgraph Customer
    W["&lt;waitwell-widget&gt;<br/>Svelte 5 custom element"]
  end
  subgraph Staff
    D["Dashboard<br/>Nuxt 4"]
  end
  subgraph API["NestJS API"]
    R["tRPC router<br/>queries, mutations, SSE subscriptions"]
    Q["Queue rules + ETA<br/>packages/core"]
    P["PgRepo<br/>optimistic updates"]
    O["Outbox worker"]
  end
  DB[("PostgreSQL")]
  W -- "join, status, watch" --> R
  D -- "board, call, start, finish" --> R
  R --> Q --> P --> DB
  O --> DB
```

The queue rules live in `packages/core` and depend only on a `Repo` interface, so the same code runs on PostgreSQL in the API, on memory in the tests, and on a shared `localStorage` store in the demo.

## Screens

| Staff board and the customer's phone | After the customer is called |
| --- | --- |
| ![Board](https://csjony.github.io/waitwell/shots/joined.png) | ![Called](https://csjony.github.io/waitwell/shots/called.png) |

## Run it

```bash
# Everything in containers: PostgreSQL and the API on :3000, seeded with the demo shop
docker compose up --build

# Or locally, with Node 22
npm install
npm test                                   # core and widget; API tests use PostgreSQL if WAITWELL_TEST_DATABASE_URL is set
npm run build -w @waitwell/core
npm run dev -w @waitwell/api               # API on :3000 (in-memory store unless DATABASE_URL is set)
WAITWELL_API=http://localhost:3000 npm run dev -w @waitwell/dashboard
npm run dev -w @waitwell/widget            # the widget on its own
npm run demo                               # builds the static demo site into site/
```

Embedding the widget on a shop's own site:

```html
<script type="module" src="https://your-host/waitwell-widget.js"></script>
<waitwell-widget api="https://api.your-host" location="harbour-street"></waitwell-widget>
```

**Configuration (API)**

| Variable | Meaning |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string. Required in production; without it the API keeps the line in memory |
| `WAITWELL_STAFF_SECRET` | Signs staff sessions. Required in production, 32+ characters |
| `WAITWELL_STAFF_PINS` | `slug:pin` pairs, comma separated. Required in production, 6 characters or more |
| `WAITWELL_CORS_ORIGINS` | Allowed origins for the dashboard and widget |
| `WAITWELL_SEED_DEMO` | `1` to create the made-up shop. On by default in development, off in production |
| `WAITWELL_TRUST_PROXY` | `1` behind a reverse proxy, so rate limits see the real client |

## Limits, honestly

- Texts are simulated: the outbox records what would be sent. Wiring a provider is one function in the outbox worker, which already retries, gives up after five tries and never texts someone who has left. A crash between the provider's answer and the database could send one text twice; a provider's idempotency key would close that.
- Wrong PINs pause sign-in for that address, and for the whole shop after thirty in an hour. Someone determined could keep the sign-in page paused; staff already signed in aren't affected.
- One server process. Live updates use an in-process event bus; a second instance would need PostgreSQL `LISTEN/NOTIFY` or Redis in its place, which the `Bus` interface is shaped for.
- Staff sign in with a shared location PIN, which suits a small shop. A larger business would want per-person accounts.

## Licence

MIT
