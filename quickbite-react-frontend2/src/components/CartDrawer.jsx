import React, { useState, useEffect } from 'react'
import { useCart } from '../contexts/CartContext'
import { postOrder } from '../api'
import { motion, AnimatePresence } from 'framer-motion'

export default function CartDrawer(){
  const { items, removeItem, updateQty, clear } = useCart();
  const [open, setOpen] = useState(false);

  useEffect(()=>{
    function handler(){ setOpen(true); }
    window.addEventListener('openCart', handler);
    return ()=> window.removeEventListener('openCart', handler);
  },[]);

  const total = items.reduce((s,i)=> s + i.price * i.qty, 0);

  async function handleCheckout() {
    if(items.length === 0) { alert('Cart empty'); return; }

    // Use vendorId from first item
    const vendorId = items[0].vendorId;
    const payload = {
      vendorId,
      items: items.map(i => ({ menuId: i.menuId, qty: i.qty }))
    };

    const res = await postOrder(payload);
    if(res && res.id){
      alert(`Order placed! ID: ${res.id} — Total ₹${res.total}`);
      clear();
      setOpen(false);
  } else {
    alert('Order failed (backend not reachable).');
  }
}


  return (
    <>
      <AnimatePresence>
        {open && (
          <>
            <motion.div initial={{ opacity:0 }} animate={{ opacity:0.5 }} exit={{ opacity:0 }} className="fixed inset-0 bg-black z-40" onClick={()=>setOpen(false)} />
            <motion.aside initial={{ x:300 }} animate={{ x:0 }} exit={{ x:300 }} className="fixed right-0 top-16 z-50 h-[80vh] w-full sm:w-96 bg-white shadow-lg">
              <div className="p-4 flex items-center justify-between border-b">
                <h3 className="text-lg font-semibold">Your Cart</h3>
                <button className="px-2 py-1 border rounded" onClick={()=>setOpen(false)}>Close</button>
              </div>
              <div className="p-4 overflow-auto h-[calc(80vh-140px)]">
                {items.length===0 ? <div className="text-center text-gray-500">Cart is empty</div> : items.map(it=>(
                  <div key={it.menuId} className="flex justify-between items-center border rounded-xl p-2 mb-2">
                    <div>
                      <div className="font-medium">{it.name}</div>
                      <div className="text-sm text-gray-600">₹{it.price} × {it.qty}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="px-2 py-1 border rounded" onClick={()=> updateQty(it.menuId, Math.max(1, it.qty -1))}>-</button>
                      <button className="px-2 py-1 border rounded" onClick={()=> updateQty(it.menuId, it.qty +1)}>+</button>
                      <button className="px-2 py-1 border rounded" onClick={()=> removeItem(it.menuId)}>Remove</button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-4 border-t">
                <div className="flex justify-between font-semibold mb-3">
                  <span>Total</span>
                  <span>₹{total}</span>
                </div>
                <button className="w-full py-2 rounded-xl bg-black text-white" onClick={handleCheckout}>Checkout</button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
