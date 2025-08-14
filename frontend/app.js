const API_BASE = "http://localhost:4000/api";

const el = (sel) => document.querySelector(sel);
const money = (n) => "₹" + n.toFixed(0);

let cart = { vendorId: null, items: [] }; // {menuId, name, price, qty}
let vendorsCache = [];

function saveCart(){
  localStorage.setItem("qb_cart", JSON.stringify(cart));
  updateCartCount();
}
function loadCart(){
  try {
    cart = JSON.parse(localStorage.getItem("qb_cart")) || { vendorId: null, items: [] };
  } catch {
    cart = { vendorId: null, items: [] };
  }
  updateCartCount();
}
function updateCartCount(){
  const count = cart.items.reduce((s, it)=> s + it.qty, 0);
  el("#cartCount").textContent = String(count);
}
loadCart();

async function fetchVendors(q="", cuisine=""){
  const params = new URLSearchParams();
  if(q) params.set("q", q);
  if(cuisine) params.set("cuisine", cuisine);
  const r = await fetch(`${API_BASE}/vendors?${params.toString()}`);
  vendorsCache = await r.json();
  renderVendors(vendorsCache);
}

function renderVendors(list){
  const root = el("#vendors");
  root.innerHTML = "";
  list.forEach(v => {
    const card = document.createElement("div");
    card.className = "rounded-2xl overflow-hidden border bg-white shadow-sm hover:shadow transition";
    card.innerHTML = `
      <img src="${v.image}" class="w-full h-36 object-cover">
      <div class="p-3">
        <div class="font-semibold">${v.name}</div>
        <div class="text-sm text-gray-600">${v.cuisine.join(", ")} • ${v.location}</div>
        <div class="text-sm text-gray-600">${v.etaMins} mins • Min ${money(v.minOrder)}</div>
        <button class="mt-2 px-3 py-1.5 rounded-lg bg-black text-white">View Menu</button>
      </div>
    `;
    card.querySelector("button").onclick = () => openVendor(v.id);
    root.appendChild(card);
  });
}

async function openVendor(vendorId){
  const r = await fetch(`${API_BASE}/vendors/${vendorId}`);
  const v = await r.json();
  const modal = el("#vendorModal");
  el("#vendorTitle").textContent = v.name;
  el("#vendorImg").src = v.image;
  el("#vendorMeta").textContent = `${v.cuisine.join(", ")} • ${v.location} • ETA ${v.etaMins} mins • Min ${money(v.minOrder)}`;
  const list = el("#menuList");
  list.innerHTML = "";
  v.menu.forEach(mi => {
    const li = document.createElement("li");
    li.className = "flex items-center justify-between border rounded-xl p-2";
    li.innerHTML = `
      <div>
        <div class="font-medium">${mi.name}</div>
        <div class="text-sm text-gray-600">${money(mi.price)}</div>
      </div>
      <div class="flex items-center gap-2">
        <button class="px-3 py-1 rounded-lg border" data-action="minus">-</button>
        <span class="w-6 text-center" data-qty>0</span>
        <button class="px-3 py-1 rounded-lg border" data-action="plus">+</button>
        <button class="px-3 py-1.5 rounded-lg bg-black text-white" data-action="add">Add</button>
      </div>
    `;
    const qtyEl = li.querySelector("[data-qty]");
    let qty = 0;
    li.querySelectorAll("button").forEach(btn => {
      btn.onclick = () => {
        const action = btn.dataset.action;
        if(action === "minus"){ qty = Math.max(0, qty - 1); }
        if(action === "plus"){ qty = qty + 1; }
        if(action === "add"){
          if(qty <= 0) return;
          if(cart.vendorId && cart.vendorId !== v.id){
            if(!confirm("Cart has items from another vendor. Clear cart?")) return;
            cart = { vendorId: null, items: [] };
          }
          cart.vendorId = v.id;
          const existing = cart.items.find(it => it.menuId === mi.id);
          if(existing){ existing.qty += qty; }
          else { cart.items.push({ menuId: mi.id, name: mi.name, price: mi.price, qty }); }
          qty = 0;
          qtyEl.textContent = "0";
          saveCart();
        }
        qtyEl.textContent = String(qty);
      };
    });
    list.appendChild(li);
  });
  modal.classList.remove("hidden");
  modal.classList.add("flex");
}
function closeVendor(){ 
  const modal = el("#vendorModal");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

function openCart(){
  const modal = el("#cartModal");
  const list = el("#cartItems");
  list.innerHTML = "";
  let total = 0;
  cart.items.forEach((it, idx) => {
    total += it.price * it.qty;
    const li = document.createElement("li");
    li.className = "flex justify-between items-center border rounded-xl p-2";
    li.innerHTML = `
      <div>
        <div class="font-medium">${it.name}</div>
        <div class="text-sm text-gray-600">${money(it.price)} × ${it.qty}</div>
      </div>
      <div class="flex items-center gap-2">
        <button class="px-3 py-1 rounded-lg border" data-action="dec">-</button>
        <button class="px-3 py-1 rounded-lg border" data-action="inc">+</button>
        <button class="px-3 py-1 rounded-lg border" data-action="del">Remove</button>
      </div>
    `;
    li.querySelector('[data-action="dec"]').onclick = () => { it.qty = Math.max(1, it.qty - 1); saveCart(); openCart(); };
    li.querySelector('[data-action="inc"]').onclick = () => { it.qty += 1; saveCart(); openCart(); };
    li.querySelector('[data-action="del"]').onclick = () => { cart.items.splice(idx,1); if(cart.items.length===0) cart.vendorId=null; saveCart(); openCart(); };
    list.appendChild(li);
  });
  el("#cartTotal").textContent = money(total);
  modal.classList.remove("hidden");
  modal.classList.add("flex");
}
function closeCart(){
  const modal = el("#cartModal");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

async function checkout(){
  if(!cart.vendorId || cart.items.length===0){
    alert("Your cart is empty."); return;
  }
  const payload = {
    vendorId: cart.vendorId,
    items: cart.items.map(it => ({ menuId: it.menuId, qty: it.qty }))
  };
  const r = await fetch(`${API_BASE}/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  if(!r.ok){
    const err = await r.json().catch(()=>({error:"failed"}));
    alert("Order failed: " + (err.error || r.statusText));
    return;
  }
  const order = await r.json();
  alert("Order placed! ID: " + order.id + "\nTotal: " + money(order.total));
  cart = { vendorId: null, items: [] };
  saveCart();
  closeCart();
}

el("#searchBtn").onclick = () => fetchVendors(el("#searchInput").value, el("#cuisineSelect").value);
el("#cartBtn").onclick = openCart;
el("#closeCart").onclick = closeCart;
el("#closeVendor").onclick = closeVendor;
el("#checkoutBtn").onclick = checkout;

// initial load
fetchVendors();