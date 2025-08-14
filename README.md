# QuickBite — Working MVP

A tiny end-to-end demo you can run locally:
- **Backend**: Node.js + Express (in-memory data; no DB required to test)
- **Frontend**: Static HTML + Tailwind + vanilla JS

## Prereqs
- Node.js 18+
- (Optional) Python 3 for a quick static file server

## Run it

### 1) Start backend
```bash
cd backend
npm install
npm run dev
```
Backend runs at http://localhost:4000

### 2) Start frontend
Option A: double-click `frontend/index.html` to open in your browser
  
Option B: serve locally:
```bash
cd frontend
python -m http.server 5173
# then open http://localhost:5173
```

## What you can do
- Browse vendors, open a vendor, add items to cart
- See total, adjust quantities, remove items
- Checkout (creates an order on the backend) and get an order id
- (Optional) Hit `/api/auth/register` and `/api/auth/login` with a REST client to try auth

## Next steps
- Swap in MongoDB (Mongoose) for persistence
- Add real auth (hashed passwords + JWT)
- Integrate Stripe for payments
- Deploy: Render/Fly.io for backend, Netlify/Vercel for frontend