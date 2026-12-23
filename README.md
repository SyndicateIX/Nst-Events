<div align="center">

<img src="apps/dashboard/public/images/hero-islands.jpg" alt="NST-Events Campus Platform Banner" width="100%" style="border-radius: 12px;" />

# NST-EVENTS

### **One Campus. Every Club. Zero Proxy Attendance.**

*The unified campus event management, multi-club operations, dynamic QR attendance, and leaderboard platform built for **Newton School of Technology (NST), ADYPU Pune** — engineered for **3,000+ active students**.*

<p>
  <a href="https://nst-events-kappa.vercel.app/"><img src="https://img.shields.io/badge/LIVE%20DEMO-nst--events--kappa.vercel.app-A8E27C?style=for-the-badge&labelColor=061431&logo=vercel&logoColor=white" alt="Live Demo" /></a>
  <a href="https://github.com/SyndicateIX/Nst-Events"><img src="https://img.shields.io/badge/GITHUB-SyndicateIX%2FNst--Events-6AD5E7?style=for-the-badge&labelColor=061431&logo=github&logoColor=white" alt="GitHub" /></a>
  <img src="https://img.shields.io/badge/SCALE-3%2C000%2B%20Students-D9A520?style=for-the-badge&labelColor=061431" alt="Scale" />
  <img src="https://img.shields.io/badge/LICENSE-MIT-F4F0E1?style=for-the-badge&labelColor=061431" alt="License" />
</p>

<p>
  <img src="https://img.shields.io/badge/Next.js-16-061431?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-19-0B1F4B?style=flat-square&logo=react&logoColor=6AD5E7" alt="React" />
  <img src="https://img.shields.io/badge/Expo-React%20Native-061431?style=flat-square&logo=expo&logoColor=white" alt="Expo" />
  <img src="https://img.shields.io/badge/Express-TypeScript-0B1F4B?style=flat-square&logo=express&logoColor=A8E27C" alt="Express" />
  <img src="https://img.shields.io/badge/Prisma-5-061431?style=flat-square&logo=prisma&logoColor=white" alt="Prisma" />
  <img src="https://img.shields.io/badge/PostgreSQL-PostGIS%20%2B%20pgmq-1C61A1?style=flat-square&logo=postgresql&logoColor=white" alt="PostgreSQL" />
  <img src="https://img.shields.io/badge/Turborepo-pnpm%209-061431?style=flat-square&logo=turborepo&logoColor=FF1E56" alt="Turborepo" />
</p>

<p>
  <a href="#-overview">Overview</a> •
  <a href="#-core-features">Features</a> •
  <a href="#-system-architecture">Architecture</a> •
  <a href="#-dynamic-qr-attendance">QR Attendance</a> •
  <a href="#-two-tier-role-model">Role Model</a> •
  <a href="#-monorepo-structure">Structure</a> •
  <a href="#-quick-start">Quick Start</a> •
  <a href="#-roadmap">Roadmap</a>
</p>

</div>

---

## Campus Preview

<table>
  <tr>
    <td width="33%" align="center">
      <img src="apps/dashboard/public/images/campus-adypu-isometric.jpg" alt="ADYPU Campus Isometric Art" width="100%" />
      <br /><sub><b>Campus Courtyard</b> · ADYPU Pune</sub>
    </td>
    <td width="33%" align="center">
      <img src="apps/dashboard/public/images/event-tech.jpg" alt="Hackathons and Tech Tracks" width="100%" />
      <br /><sub><b>Tech &amp; Hackathons</b> · All Clubs</sub>
    </td>
    <td width="33%" align="center">
      <img src="apps/dashboard/public/images/crowd-recap.jpg" alt="Campus Events Community" width="100%" />
      <br /><sub><b>3,000+ Builders</b> · Verified XP</sub>
    </td>
  </tr>
</table>

---

## Overview

Traditional college campuses run events across scattered group chats, error-prone spreadsheets, and static QR posters that invite proxy attendance. **NST-Events** replaces all of it with a single, trustworthy campus operating layer.

| Campus Pain Point | How NST-Events Solves It |
| :--- | :--- |
| Fragmented event announcements | Unified campus discovery feed across every club |
| Manual, error-prone registrations | Atomic individual & team registrations with live waitlisting |
| Screenshot & proxy attendance | Rotating 30s TOTP QR + PostGIS geofence + spoof detection |
| Disconnected club operations | Independent club dashboards sharing one campus infrastructure |
| Poor campus-wide visibility | Real-time XP leaderboards, analytics, and immutable audit logs |

---

## Core Features

<table>
  <tr>
    <th width="33%">Students</th>
    <th width="33%">Club Admins &amp; Core</th>
    <th width="33%">Faculty &amp; Platform Admins</th>
  </tr>
  <tr>
    <td valign="top">
      <ul>
        <li>Institutional Google OAuth (<code>@adypu.edu.in</code>)</li>
        <li>Cross-club event discovery &amp; filtering</li>
        <li>Solo &amp; team registration with waitlists</li>
        <li>Personal schedule &amp; digital event passes</li>
        <li>Dynamic TOTP QR + geofence check-in</li>
        <li>Live student &amp; club XP leaderboards</li>
        <li>In-app &amp; push notifications (Expo)</li>
        <li>Public projects &amp; student directory</li>
      </ul>
    </td>
    <td valign="top">
      <ul>
        <li>Dedicated club operations dashboard</li>
        <li>Create, edit &amp; submit events for approval</li>
        <li>Project rotating 30s QR sessions</li>
        <li>Participant rosters &amp; check-in analytics</li>
        <li>Club roster &amp; scoped role management</li>
        <li>Attendance dispute review workflow</li>
        <li>Audited offline Operations Mode cache</li>
        <li>Leadership handover <i>(Planned V1.1)</i></li>
      </ul>
    </td>
    <td valign="top">
      <ul>
        <li>Institutional Google OAuth (<code>@newtonschool.co</code>)</li>
        <li>Approval oversight for club &amp; faculty events</li>
        <li>Manage all users, clubs &amp; role assignments</li>
        <li>Lifecycle intervention (approve / reject / lock)</li>
        <li>Campus-wide analytics &amp; queue monitoring</li>
        <li>Security, rate-limit &amp; auth audit logs</li>
        <li>System-wide notification controls</li>
        <li>Defense-in-depth PostgreSQL RLS policies</li>
      </ul>
    </td>
  </tr>
</table>

---

## System Architecture

```mermaid
flowchart LR
    subgraph Clients["Clients"]
        Web["Web Dashboard<br/>Next.js 16 + React 19"]
        Mobile["Student Mobile App<br/>Expo React Native"]
    end

    subgraph Edge["Edge & Routing"]
        CF["Cloudflare / Vercel Edge"]
        Ingress["Traefik Ingress"]
    end

    subgraph Backend["Backend Services"]
        API["API Server<br/>Express + TypeScript<br/>(RBAC · OAuth · SSE)"]
        Worker["Queue Worker<br/>Node.js + pgmq<br/>(Expo Push)"]
    end

    subgraph Data["Data Layer"]
        PG[("PostgreSQL<br/>PostGIS · pgmq · RLS")]
    end

    Web --> CF --> Ingress --> API
    Mobile --> CF --> Ingress --> API
    API --> PG
    API -.->|enqueue jobs| PG
    Worker <-->|poll pgmq| PG
    Worker -->|push notifications| Mobile
```

| Layer | Technology |
| :--- | :--- |
| **Web Dashboard** | Next.js 16 (App Router, Turbopack), React 19, Tailwind CSS v4, TanStack Query |
| **Mobile App** | Expo React Native |
| **API Server** | Node.js, Express, TypeScript (`router -> service -> schema` per domain) |
| **Queue Worker** | Dedicated Node.js worker consuming `pgmq` topics for push notifications |
| **Database & ORM** | PostgreSQL with **PostGIS** (geofencing) + **pgmq** (queues), Prisma 5 |
| **Authentication** | Google OAuth 2.0 (15m JWT + 30d rotating `HttpOnly`, `SameSite=Strict` cookie) |
| **Authorization** | Dual-layer: Express RBAC (primary) + PostgreSQL Row-Level Security (defense-in-depth) |
| **Real-Time** | Server-Sent Events (SSE) with 30-second heartbeats |
| **Deployment** | Vercel (Web Preview) · Kubernetes / K3s + Traefik + Cloudflare (Production) |

---

## Dynamic QR Attendance

Static QR codes get screenshotted and shared in seconds. NST-Events enforces **physical presence** with a cryptographically rotating window combined with spatial validation.

```mermaid
sequenceDiagram
    participant Org as Organizer Screen
    participant Stu as Student Mobile App
    participant API as Express API
    participant DB as PostgreSQL + PostGIS

    Org->>API: Start attendance session
    API-->>Org: TOTP seed + venue geofence
    loop Every 30 seconds
        Org->>Org: Rotate HMAC QR code
    end
    Stu->>Org: Scan live QR code
    Stu->>API: Submit TOTP token + GPS coordinates
    API->>API: Verify HMAC window & mock-location flags
    API->>DB: Check ST_DWithin(student, venue_polygon)
    DB-->>API: Inside geofence + atomic upsert
    API-->>Stu: Verified ✓ (+XP awarded)
```

> **Offline Operations Mode:** When auditorium Wi-Fi drops, authorized organizer devices cache encrypted check-ins locally and reconcile with an audit trail once connectivity returns. Student devices always validate synchronously against the live TOTP window and geofence.

---

## Two-Tier Role Model

A user holds **one global role** platform-wide and can simultaneously hold **different club roles** across multiple clubs (for example, `CLUB_ADMIN` in NST SDC and `MEMBER` in AI / ML Guild).

| Scope | Roles | Enforcement |
| :--- | :--- | :--- |
| **Global (`global_role`)** | `STUDENT`, `FACULTY_ADMIN`, `PLATFORM_ADMIN` | Express RBAC + PostgreSQL RLS |
| **Per-Club (`club_role`)** | `FACULTY_MENTOR`, `CLUB_ADMIN`, `CORE_MEMBER`, `MEMBER` | Scoped per `ClubMembership` |

### Domain-Restricted Authentication

```text
@adypu.edu.in     -> Students
@newtonschool.co  -> Faculty & Management
```

Both Express middleware **and** PostgreSQL Row-Level Security (RLS) must agree on every protected operation.

---

## Design Language

The web experience blends a **midnight-sky & warm-parchment pixel-editorial** aesthetic built for clarity, campus personality, and zero visual clutter:

- **Palette**: Midnight Sky (`#123B7C` → `#6AA9C2`), Deep Night (`#061431` / `#0B1F4B`), Warm Parchment (`#F4F0E1` / `#EBE5D0`), Acid Mint (`#A8E27C`), Ice Cyan (`#6AD5E7`), Warm Gold (`#D9A520`)
- **Typography**: `Jersey 10` (display headlines & counters), `Silkscreen` (HUD labels & badges), `Inter` (body copy), `JetBrains Mono` (coordinates & codes)
- **Craft**: Chamfered pixel-cut cards with unclipped `drop-shadow` depth, stepped skyline dividers, twinkling starfields, dot-matrix textures, and `prefers-reduced-motion` support

---

## Monorepo Structure

```text
nst-events/
├── apps/
│   ├── dashboard/          # Next.js 16 web portal, landing page & student/admin hubs
│   ├── api/                # Express + TypeScript REST & SSE API server
│   ├── mobile/             # Expo React Native student mobile app
│   └── worker/             # Node.js pgmq background worker (Expo Push)
├── packages/
│   ├── database/           # Prisma schema, migrations, SQL functions & seed scripts
│   ├── shared/             # Shared TypeScript DTOs, Zod schemas & domain constants
│   └── config/             # Shared ESLint, Prettier & TS configs
├── docker/                 # Dockerfiles & local Postgres compose setup
├── infrastructure/         # Kubernetes manifests, Traefik Ingress & Grafana dashboards
├── docs/                   # Security, disaster recovery & audit guides
└── scripts/                # Dev role provisioning & operational helpers
```

---

## Quick Start

### Prerequisites
- **Node.js** `>= 20`
- **pnpm** `9.x` *(via `corepack enable` or `corepack pnpm`)*
- **Docker** *(for full backend + PostgreSQL/PostGIS stack)*

### 1. Install & Build Shared Packages

```bash
corepack pnpm install
cp .env.example .env
cp apps/dashboard/.env.example apps/dashboard/.env.local

# Generate Prisma Client and build internal workspace packages
corepack pnpm --filter @nst/database build
corepack pnpm --filter @nst/shared build
```

### 2. Standalone Web Dashboard Preview (No Backend Required)

```bash
# Run just the Next.js dashboard with dev/demo fallbacks enabled
cd apps/dashboard
corepack pnpm dev
# -> http://localhost:3000
```

### 3. Full Stack (PostgreSQL + API + Dashboard + Worker)

```bash
# Start local Postgres (+ PostGIS / pgmq)
docker compose -f docker/docker-compose.yml up -d

# Push schema & run all workspace dev servers
corepack pnpm --filter @nst/database db:migrate:deploy
corepack pnpm dev
```

### Useful Scripts

| Command | Description |
| :--- | :--- |
| `corepack pnpm build` | Build all packages and apps via Turborepo |
| `corepack pnpm typecheck` | Run TypeScript typechecks across the monorepo |
| `corepack pnpm lint` | Lint workspace packages |
| `corepack pnpm --filter @nst/dashboard test` | Run Vitest unit & component suites |
| `corepack pnpm --filter @nst/dashboard build` | Production Next.js build |

---

## Key Environment Variables

| Variable | Scope | Purpose |
| :--- | :--- | :--- |
| `DATABASE_URL` | API / DB | PostgreSQL connection string (`nst_app` role) |
| `WORKER_DATABASE_URL` | Worker | PostgreSQL connection string (`nst_worker` role) |
| `JWT_SECRET` / `COOKIE_SECRET` | API | 32+ char secrets for tokens & signed cookies |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | API | Google OAuth 2.0 credentials |
| `ALLOWED_EMAIL_DOMAINS` | API | `adypu.edu.in,newtonschool.co` |
| `EXPO_ACCESS_TOKEN` | Worker | Expo Push notification token |
| `NEXT_PUBLIC_API_URL` | Dashboard | Backend API base URL (`http://localhost:3001`) |
| `NEXT_PUBLIC_DEMO_MODE` | Dashboard | Set `true` for standalone frontend preview without API |

---

## Roadmap

- [x] **V1 Core**: Institutional OAuth, multi-club RBAC + RLS, event discovery, solo/team registrations, waitlists, dynamic TOTP QR + geofence attendance, SSE updates, Expo push worker, student & admin dashboards
- [x] **Pixel-Editorial Web Redesign**: Midnight-sky & warm-parchment UI, live QR simulator, interactive club/track filtering, standalone Vercel demo mode
- [ ] **V1.1**: Leadership handover workflow (`LeadershipHandoverRequest`), standalone campus announcements feed (`/v1/announcements`), automated waitlist promotion claim windows
- [ ] **Pilot & V2**: Club banner uploads, cryptographic certificate generation & verification, recruitment workflows, event media galleries

> **Note:** Guest event passes and optimistic-UI registration were deliberately evaluated and rejected for V1 to keep attendance and seat counts authoritative.

---

## Repository Constitution & Docs

- **Canonical Docs**: [github.com/sohamdhande/nst-events-docs](https://github.com/sohamdhande/nst-events-docs)
- **Operations Handbook**: [OPERATIONS.md](OPERATIONS.md)
- **Contributing Guide**: [CONTRIBUTING.md](CONTRIBUTING.md)
- **Security Policy**: [SECURITY.md](SECURITY.md)
- **License**: [MIT](LICENSE)

---

<div align="center">

**Built for Newton School of Technology · Student Developer Community (SDC)**<br />
<sub>ADYPU Campus · Lohegaon, Pune, Maharashtra</sub>

</div>
