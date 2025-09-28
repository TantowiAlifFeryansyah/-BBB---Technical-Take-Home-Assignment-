# Bobobox Unit Management Dashboard — Full Stack (Express + Next.js)

Monorepo mini untuk take-home:
- `backend/` (Express + TypeScript) — REST API units
- `frontend/` (Next.js + TypeScript) — SPA dashboard

## Quick Start
### 1) Backend
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```
Jalan di: http://localhost:4000

### 2) Frontend
```bash
cd ../frontend
cp .env.example .env
npm install
npm run dev
```
Buka: http://localhost:3000

Pastikan `NEXT_PUBLIC_API_BASE` di FE menunjuk ke origin BE.

## API Endpoints
- `GET /api/units?status=&type=` — list + filter
- `GET /api/units/:id` — detail unit
- `POST /api/units` — create `{ name, type }` (status default `Available`)
- `PUT /api/units/:id` — update status `{ status }`

## Business Rule
Tidak boleh langsung `Occupied -> Available`.
Harus: `Occupied -> Cleaning In Progress -> Available` **atau** `Occupied -> Maintenance Needed -> Available`.
Pelanggaran balas **HTTP 400** dengan pesan jelas.

## Arsitektur
- **BE**: Express + Zod, persist ke file JSON (bisa diganti DB).
- **FE**: Next.js App Router, SWR untuk fetching/revalidate.
- **CORS**: Allowlist via env `FRONTEND_ORIGINS`.

## Saran Riwayat Commit
```bash
git init
git add backend
git commit -m "chore(be): scaffold express + ts"
git add frontend
git commit -m "chore(fe): scaffold next.js + ts"
git add backend/src
git commit -m "feat(be): units endpoints + rule transition"
git add frontend/components frontend/lib app
git commit -m "feat(fe): list, filter, add unit, update status"
git add backend/data/units.json
git commit -m "chore: seed sample units"
git add .
git commit -m "docs: add READMEs and env examples"
```
