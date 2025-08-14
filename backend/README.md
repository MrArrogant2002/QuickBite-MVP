# QuickBite Backend (MVP)

Minimal Express server with in-memory data for vendors, users, and orders.

## Run
```bash
cd backend
npm install
npm run dev
```
Server starts on `http://localhost:4000`.

## API
- `GET /api/health`
- `GET /api/vendors` (query: `q`, `cuisine`)
- `GET /api/vendors/:id`
- `POST /api/auth/register` `{name,email,password}`
- `POST /api/auth/login` `{email,password}`
- `POST /api/orders` `{userId?, vendorId, items:[{menuId, qty}]}`
- `GET /api/orders/:id`