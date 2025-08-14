import React from 'react';
import { useParams } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { fetchVendor } from '../api';

export default function VendorPage() {
  const { id } = useParams();
  const { addItem } = useCart();
  const [vendor, setVendor] = React.useState(null);

  React.useEffect(() => {
    fetchVendor(id)
      .then(data => setVendor(data))
      .catch(err => console.error("Error loading vendor:", err));
  }, [id]);

  if(!vendor) return <div className="text-center py-10">Loading menu...</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">{vendor.name}</h1>
      <div className="space-y-4">
        {vendor.menu.map(mi => (
          <div key={mi.id} className="p-4 border rounded bg-white flex items-center justify-between">
            <div>
              <div className="font-medium">{mi.name}</div>
              <div className="text-sm text-gray-600">₹{mi.price}</div>
            </div>
            <QuantityAdder
              onAdd={(qty) =>
                addItem({
                  vendorId: vendor.id,  // ✅ include vendorId
                  menuId: mi.id,
                  name: mi.name,
                  price: mi.price,
                  qty
                })
              }
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function QuantityAdder({ onAdd }) {
  const [q, setQ] = React.useState(1);
  return (
    <div className="flex items-center gap-2">
      <button className="px-2 py-1 border rounded" onClick={() => setQ(Math.max(1,q-1))}>-</button>
      <div className="w-6 text-center">{q}</div>
      <button className="px-2 py-1 border rounded" onClick={() => setQ(q+1)}>+</button>
      <button className="px-3 py-1 rounded bg-gradient-to-r from-indigo-600 to-pink-600 text-white" onClick={() => onAdd(q)}>Add</button>
    </div>
  );
}
