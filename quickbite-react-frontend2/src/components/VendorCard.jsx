import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function VendorCard({v}){
  return (
    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.99 }} className="rounded-2xl overflow-hidden border bg-white card-shadow">
      <img src={v.image} className="w-full h-44 object-cover" alt={v.name}/>
      <div className="p-4">
        <div className="font-semibold text-lg">{v.name}</div>
        <div className="text-sm text-gray-600">{v.cuisine?.join(', ')} • {v.location}</div>
        <div className="text-sm text-gray-600">{v.etaMins} mins • Min ₹{v.minOrder}</div>
        <Link to={`/vendor/${v.id}`} className="mt-3 inline-block px-4 py-2 rounded-lg bg-black text-white">View Menu</Link>
      </div>
    </motion.div>
  )
}
