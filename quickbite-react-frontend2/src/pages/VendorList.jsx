import React, { useEffect, useState } from 'react'
import VendorCard from '../components/VendorCard'
import { fetchVendors } from '../api'
import { motion } from 'framer-motion'

const DEMO = [
  {"id":"v1","name":"Sita Chaat Corner","cuisine":["Indian","Street Food"],"location":"MG Road","etaMins":25,"minOrder":100,"image":"https://images.unsplash.com/photo-1604908554039-2c6bbe0f0b9a?q=80&w=1200&auto=format&fit=crop"},
  {"id":"v2","name":"Karthik Dosa Hut","cuisine":["South Indian"],"location":"Jayanagar","etaMins":30,"minOrder":120,"image":"https://images.unsplash.com/photo-1625944528146-1c7f2ab6d2df?q=80&w=1200&auto=format&fit=crop"},
  {"id":"v3","name":"Tandoori Nights","cuisine":["North Indian","Grill"],"location":"Indiranagar","etaMins":35,"minOrder":150,"image":"https://images.unsplash.com/photo-1551183053-bf91a1d81141?q=80&w=1200&auto=format&fit=crop"}
];

export default function VendorList(){
  const [vendors, setVendors] = useState([]);
  const [q, setQ] = useState('');
  const [cuisine, setCuisine] = useState('');

  useEffect(()=>{ load(); },[]);

  async function load(){
    const res = await fetchVendors();
    setVendors(res || DEMO);
  }

  async function handleSearch(){
    const res = await fetchVendors(q, cuisine);
    setVendors(res || DEMO);
  }

  return (
    <>
      <div className="flex flex-col md:flex-row gap-2 mb-6">
        <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search vendors or locations..." className="flex-1 border rounded-xl px-4 py-3 shadow-sm" />
        <select value={cuisine} onChange={e=>setCuisine(e.target.value)} className="border rounded-xl px-3 py-3">
          <option value="">All cuisines</option>
          <option>Indian</option>
          <option>South Indian</option>
          <option>North Indian</option>
          <option>Street Food</option>
          <option>Grill</option>
        </select>
        <button onClick={handleSearch} className="px-4 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-pink-600 text-white">Search</button>
      </div>

      <motion.section layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {vendors.map(v=> <motion.div layout key={v.id}><VendorCard v={v} /></motion.div>)}
      </motion.section>
    </>
  )
}
