import express from "express";
import cors from "cors";
import { nanoid } from "nanoid";

const PORT = process.env.PORT || 5000;
const app = express();
app.use(cors());
app.use(express.json());

/**
 * In-memory data store for MVP.
 * Swap with MongoDB later by replacing these arrays with Mongoose models.
 */

// Seed vendors and menus
const vendors = [
  {
    id: "v1",
    name: "Sita Chaat Corner",
    cuisine: ["Indian", "Street Food"],
    location: "MG Road",
    etaMins: 25,
    minOrder: 100,
    image: "https://images.unsplash.com/photo-1604908554039-2c6bbe0f0b9a?q=80&w=1200&auto=format&fit=crop",
    menu: [
      { id: "m1", name: "Pani Puri", price: 60 },
      { id: "m2", name: "Bhel Puri", price: 70 },
      { id: "m3", name: "Papdi Chaat", price: 80 }
    ]
  },
  {
    id: "v2",
    name: "Karthik Dosa Hut",
    cuisine: ["South Indian"],
    location: "Jayanagar",
    etaMins: 30,
    minOrder: 120,
    image: "https://images.unsplash.com/photo-1625944528146-1c7f2ab6d2df?q=80&w=1200&auto=format&fit=crop",
    menu: [
      { id: "m4", name: "Masala Dosa", price: 90 },
      { id: "m5", name: "Mysore Dosa", price: 110 },
      { id: "m6", name: "Idli (2 pcs)", price: 50 }
    ]
  },
  {
    id: "v3",
    name: "Tandoori Nights",
    cuisine: ["North Indian", "Grill"],
    location: "Indiranagar",
    etaMins: 35,
    minOrder: 150,
    image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?q=80&w=1200&auto=format&fit=crop",
    menu: [
      { id: "m7", name: "Chicken Tikka", price: 220 },
      { id: "m8", name: "Paneer Tikka", price: 180 },
      { id: "m9", name: "Butter Naan", price: 40 }
    ]
  }
];

// Simple user store (plain text for demo only!)
const users = []; // {id, name, email, password}

const orders = []; // {id, userId, vendorId, items: [{menuId, qty}], total, status, createdAt}

function calcTotal(vendorId, items){
  const vendor = vendors.find(v=>v.id===vendorId);
  if(!vendor) return 0;
  let total = 0;
  for(const it of items){
    const mi = vendor.menu.find(m=>m.id===it.menuId);
    if(mi){
      total += mi.price * (it.qty || 1);
    }
  }
  return total;
}

// Health
app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "quickbite-backend", time: new Date().toISOString() });
});

// Auth (demo only, no hashing, no JWTs)
app.post("/api/auth/register", (req, res) => {
  const { name, email, password } = req.body || {};
  if(!name || !email || !password){
    return res.status(400).json({ error: "name, email, password required" });
  }
  if(users.some(u=>u.email===email)){
    return res.status(400).json({ error: "email already registered" });
  }
  const user = { id: nanoid(), name, email, password };
  users.push(user);
  res.json({ id: user.id, name: user.name, email: user.email });
});

app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body || {};
  const user = users.find(u=>u.email===email && u.password===password);
  if(!user){
    return res.status(401).json({ error: "invalid credentials" });
  }
  // Return a fake token for demo
  res.json({ token: "demo-token-" + user.id, user: { id: user.id, name: user.name, email: user.email } });
});

// Vendors
app.get("/api/vendors", (req, res) => {
  const { q, cuisine } = req.query;
  let list = vendors.slice();
  if(q){
    const term = String(q).toLowerCase();
    list = list.filter(v=>v.name.toLowerCase().includes(term) || v.location.toLowerCase().includes(term));
  }
  if(cuisine){
    const c = String(cuisine).toLowerCase();
    list = list.filter(v=>v.cuisine.some(x=>x.toLowerCase().includes(c)));
  }
  res.json(list.map(v=>({ ...v, menu: undefined })));
});

app.get("/api/vendors/:id", (req, res) => {
  const vendor = vendors.find(v=>v.id===req.params.id);
  if(!vendor) return res.status(404).json({ error: "vendor not found" });
  res.json(vendor);
});

let lastOrderId = 0; // keep this at the top of your file, outside the endpoint

// Orders
app.post("/api/orders", (req, res) => {
  const { userId, vendorId, items } = req.body || {};
  if(!vendorId || !items || !Array.isArray(items) || items.length === 0){
    return res.status(400).json({ error: "vendorId and items[] required" });
  }

  const total = calcTotal(vendorId, items);
  if(total <= 0){
    return res.status(400).json({ error: "invalid items" });
  }

  lastOrderId += 1; // increment numeric ID for each order

  const order = {
    id: lastOrderId,       // numeric ID instead of nanoid
    userId: userId || null,
    vendorId,
    items,
    total,
    status: "PLACED",
    createdAt: new Date().toISOString()
  };

  orders.push(order);
  res.status(201).json(order);
});


app.get("/api/orders/:id", (req, res) => {
  const order = orders.find(o=>o.id===req.params.id);
  if(!order) return res.status(404).json({ error: "order not found" });
  res.json(order);
});

// Start server
app.listen(PORT, () => {
  console.log(`QuickBite backend running on http://localhost:${PORT}`);
});