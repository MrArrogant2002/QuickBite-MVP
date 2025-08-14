import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import VendorList from './pages/VendorList'
import VendorPage from './pages/VendorPage'
import Login from './pages/Login'
import Register from './pages/Register'
import { useCart } from './contexts/CartContext'
import CartDrawer from './components/CartDrawer'

export default function App(){
  const { items } = useCart();
  const count = items.reduce((s,i)=>s+i.qty,0);
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-gray-100">
      <header className="bg-white/90 border-b sticky top-0 z-40 backdrop-blur">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="text-2xl font-extrabold tracking-tight">🍔 QuickBite</Link>
          <div className="flex items-center gap-3">
            <Link to="/login" className="px-3 py-1.5 border rounded hover:bg-gray-50">Login</Link>
            <Link to="/register" className="px-3 py-1.5 border rounded hover:bg-gray-50">Register</Link>
            <button className="px-3 py-1.5 bg-black text-white rounded" onClick={()=>{
              const ev = new CustomEvent('openCart');
              window.dispatchEvent(ev);
            }}>Cart ({count})</button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6">
        <Routes>
          <Route path="/" element={<VendorList />} />
          <Route path="/vendor/:id" element={<VendorPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </main>

      <CartDrawer />
    </div>
  )
}
