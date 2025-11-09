import React from 'react'
import { useCart } from '../context/CartContext'

export default function CartPage(){
  const { cart, removeFromCart, updateQty } = useCart()
  const total = cart.reduce((s,p) => s + p.price * p.qty, 0)

  if(cart.length === 0) return <div className="bg-white p-6 rounded shadow"><h2 className="text-xl font-semibold">Tu carrito está vacío</h2><p className="text-gray-600">Agrega productos desde la página principal.</p></div>

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Carrito</h2>
      <div className="space-y-4">
        {cart.map(item => (
          <div key={item.id} className="flex gap-4 items-center bg-white p-4 rounded shadow">
            <img src={item.image} alt={item.title} className="w-28 h-20 object-cover" />
            <div className="flex-1">
              <div className="font-semibold">{item.title}</div>
              <div className="text-gray-600">${item.price}</div>
            </div>
            <div className="flex items-center gap-2">
              <input type="number" value={item.qty} min="1" onChange={(e)=> updateQty(item.id, Math.max(1, Number(e.target.value)))} className="w-20 p-1 border rounded" />
              <button onClick={()=> removeFromCart(item.id)} className="bg-red-500 text-white px-3 py-1 rounded">Eliminar</button>
            </div>
          </div>
        ))}
      </div>

      <div className="text-right mt-6">
        <div className="text-xl font-bold">Total: ${total}</div>
        <button className="mt-3 bg-yellow-400 py-2 px-4 rounded font-semibold">Proceder a pagar</button>
      </div>
    </div>
  )
}
