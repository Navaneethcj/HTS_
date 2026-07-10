# Monorepo: React (Vite) + Express + Neon PostgreSQL

An empty starter application wired up as a monorepo with npm workspaces, using [Neon](https://neon.tech) as a managed serverless PostgreSQL database.

```
monorepo/
├── apps/
│   ├── frontend/     # React + Vite app
│   └── backend/      # Express API (uses @neondatabase/serverless)
└── package.json      # npm workspaces root
```

## Prerequisites

- Node.js 18+
- A free [Neon](https://console.neon.tech) account and project

## 1. Install dependencies

From the repo root (installs both apps via workspaces):

```bash
npm install
```

## 2. Create your Neon database

1. Create a project at https://console.neon.tech (or use an existing one).
2. Copy the connection string from the Neon dashboard (Dashboard → Connection Details). It looks like:
   ```
   postgresql://<user>:<password>@<endpoint>.neon.tech/<dbname>?sslmode=require
   ```
3. Apply the schema in `apps/backend/db/init.sql` — easiest way is to paste its contents into the Neon SQL Editor (in the console), or run it with `psql`:
   ```bash
   psql "$DATABASE_URL" -f apps/backend/db/init.sql
   ```

## 3. Configure the backend

```bash
cp apps/backend/.env.example apps/backend/.env
```

Paste your Neon connection string into `DATABASE_URL` in `apps/backend/.env`.

## 4. Run the apps

From the repo root, in two terminals (or use the combined script):

```bash
npm run dev:backend    # http://localhost:4000
npm run dev:frontend   # http://localhost:5173
```

or run both together:

```bash
npm run dev
```

The frontend dev server proxies `/api/*` requests to the backend (see `apps/frontend/vite.config.js`).

Open http://localhost:5173 and click "Check backend + DB connection" to confirm everything is wired up.

## API endpoints

- `GET /api/health` — basic liveness check
- `GET /api/health/db` — confirms the API can reach PostgreSQL
- `GET /api/items` — list items
- `POST /api/items` — create an item (`{ "name": "..." }`)

## Notes

- Backend uses ESM (`"type": "module"`) and the [`@neondatabase/serverless`](https://github.com/neondatabase/serverless) driver, which talks to Neon over HTTP — no connection pool to manage, and it works in serverless/edge runtimes too. Queries use tagged-template syntax: `` sql`SELECT * FROM items WHERE id = ${id}` ``, which is automatically parameterized (safe from SQL injection).
- If you'd rather use a traditional TCP connection pool (e.g. for long-lived servers or if you want to use `node-postgres` directly), Neon also supports standard `pg`/`postgres.js` connections — just swap `src/db/neon.js` accordingly and use the same `DATABASE_URL`.
- Frontend is the default Vite React template, trimmed down to an empty starting screen.
