# AutoCA 4.0 - Sovereign AI Intelligence Platform

## Overview

Enterprise-grade financial intelligence platform for India's tax compliance ecosystem. Serves 4 distinct role-based portals: Consumer, CA (Chartered Accountant), Firm, and Owner.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **Frontend**: React + Vite (artifacts/autoca) — Royal navy/gold/purple theme
- **API framework**: Express 5 (artifacts/api-server)
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **Auth**: JWT (jsonwebtoken + bcryptjs)
- **Charts**: Recharts
- **Animations**: Framer Motion

## Demo Credentials

| Role | Email | Password | Portal |
|------|-------|----------|--------|
| Consumer | consumer@autoca.in | consumer123 | Consumer Portal (Dashboard, Documents, Compliance, LexPulse, Stocks, Legal, AI) |
| CA | ca@autoca.in | ca123 | CA Portal (Flagged Docs, Client Vault, Blockchain Audit) |
| Firm | firm@autoca.in | firm123 | Firm Portal (Analytics, Users, Reports) |
| Owner | owner@autoca.in | owner123 | Owner Portal (System Admin, All Tenants, Global Stats) |

## Color Palette (Royal)

- Deep Navy: #0A0F2C (sidebar, dark backgrounds)
- Royal Gold: #C9A227 (primary actions, accents)
- Royal Purple: #4B0082 (secondary accents)
- Cream Ivory: #F8F6F0 (light background)
- Charcoal: #1C1C2E (text)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/scripts run seed` — seed demo data
- `pnpm --filter @workspace/api-server run dev` — run API server locally

## Architecture

```
artifacts/
  autoca/          # React + Vite frontend (all 4 portals)
    src/pages/
      Login.tsx            # Royal login with biometric simulation
      consumer/            # Consumer portal pages
      ca/                  # CA audit portal pages
      firm/                # Firm management portal pages
      owner/               # Platform owner admin pages
    src/components/
      layout/              # Sidebar, Header, PortalLayout
  api-server/      # Express API server
    src/routes/
      auth.ts              # Login/JWT
      dashboard.ts         # Summary stats
      documents.ts         # Docs + transactions + compliance
      ca.ts                # CA flagged docs + clients + review + blockchain
      lexpulse.ts          # Regulatory updates
      stocks.ts            # Stock market data
      legal.ts             # Legal queries
      ai.ts                # AI chat + agentic tasks
      users.ts             # User management

lib/
  db/              # Drizzle ORM + PostgreSQL schemas
  api-spec/        # OpenAPI spec (source of truth)
  api-client-react/ # Generated React Query hooks (from codegen)
  api-zod/         # Generated Zod schemas (from codegen)
```

## Portals

### Consumer Portal (/dashboard, /documents, /compliance, /lexpulse, /stocks, /legal, /ai-assistant)
For individuals and companies. Features AI document ingestion, compliance scoring, tax computation.

### CA Portal (/ca/dashboard, /ca/flagged, /ca/clients, /ca/blockchain, /ca/ai-assistant)
For Chartered Accountants. Features flagged document queue with approve/reject, client vault, blockchain audit trail.

### Firm Portal (/firm/dashboard, /firm/users, /firm/reports, /firm/lexpulse, /firm/blockchain)
For CA firms. Features multi-CA management, firm-wide analytics, aggregated compliance reports.

### Owner Portal (/owner/dashboard, /owner/users, /owner/tenants, /owner/blockchain, /owner/lexpulse)
Super-admin. Full system overview, tenant management, global audit trail.
