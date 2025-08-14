import React, { useState } from 'react'
import { authLogin } from '../api'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function Login(){
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const nav = useNavigate();

  async function handle(e){
    e.preventDefault();
    const res = await authLogin({ email, password });
    if(res && res.token){
      localStorage.setItem('qb_user', JSON.stringify(res.user));
      alert('Logged in as '+res.user.name);
      nav('/');
    } else {
      alert('Login failed (backend may be down).');
    }
  }

  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} className="max-w-md mx-auto bg-white rounded-2xl p-6">
      <h2 className="text-xl font-semibold mb-4">Login</h2>
      <form onSubmit={handle} className="space-y-3">
        <input required value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="w-full border rounded px-3 py-2" />
        <input required type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" className="w-full border rounded px-3 py-2" />
        <button className="w-full py-2 rounded bg-gradient-to-r from-indigo-600 to-pink-600 text-white">Login</button>
      </form>
    </motion.div>
  )
}
