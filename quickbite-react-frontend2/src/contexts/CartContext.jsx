import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export function CartProvider({ children }){
  const [items, setItems] = useState(()=> {
    try { return JSON.parse(localStorage.getItem('qb_cart')) || []; } catch { return []; }
  });

  useEffect(()=>{ localStorage.setItem('qb_cart', JSON.stringify(items)); }, [items]);

  function addItem(item){
    setItems(prev=>{
      const found = prev.find(x=>x.menuId === item.menuId);
      if(found) return prev.map(x=> x.menuId===item.menuId ? {...x, qty: x.qty + item.qty} : x);
      return [...prev, item];
    });
  }
  function removeItem(menuId){ setItems(prev=> prev.filter(x=> x.menuId !== menuId)); }
  function updateQty(menuId, qty){ setItems(prev=> prev.map(x=> x.menuId===menuId ? {...x, qty} : x)); }
  function clear(){ setItems([]); }

  return <CartContext.Provider value={{ items, addItem, removeItem, updateQty, clear }}>
    {children}
  </CartContext.Provider>
}

export function useCart(){ return useContext(CartContext); }
