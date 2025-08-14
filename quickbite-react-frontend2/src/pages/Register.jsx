import React, { useState } from 'react'
import { authRegister } from '../api'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function Register(){
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const nav = useNavigate();

  async function handle(e){
    e.preventDefault();
    const res = await authRegister({ name, email, password });
    if(res && res.id){
      alert('Registered: ' + res.name);
      nav('/login');
    } else {
      alert('Registration failed (backend may be down).');
    }
  }

  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} className="max-w-md mx-auto bg-white rounded-2xl p-6">
      <h2 className="text-xl font-semibold mb-4">Register</h2>
      <form onSubmit={handle} className="space-y-3">
        <input required value={name} onChange={e=>setName(e.target.value)} placeholder="Full name" className="w-full border rounded px-3 py-2" />
        <input required value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="w-full border rounded px-3 py-2" />
        <input required type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" className="w-full border rounded px-3 py-2" />
        <button className="w-full py-2 rounded bg-gradient-to-r from-indigo-600 to-pink-600 text-white">Register</button>
      </form>
    </motion.div>
  )
}
