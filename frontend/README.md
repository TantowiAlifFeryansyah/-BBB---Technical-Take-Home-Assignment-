# Unit Management Frontend (Next.js + TypeScript)

SPA untuk dashboard operasional Bobobox.

## Menjalankan
```bash
cp .env.example .env
npm install
npm run dev
```
Default: http://localhost:3000

## Env
```env
NEXT_PUBLIC_API_BASE=http://localhost:4000
```

## Fitur
- List semua unit (nama, type, status, lastUpdated)
- Filter by **type** atau **status**
- Tambah unit baru (status default `Available`)
- Update status via dropdown (inline)
- Error message saat transisi `Occupied -> Available` langsung (rule di BE)
