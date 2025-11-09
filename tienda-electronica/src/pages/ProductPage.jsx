import React from 'react'
import { useParams } from 'react-router-dom'
import { products } from '../data/products'
import { useCart } from '../context/CartContext'

export default function ProductPage(){
  const { id } = useParams()
  const prod = products.find(p => String(p.id) === id)
  const { addToCart } = useCart()

  if(!prod) return <div>Producto no encontrado</div>

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="bg-white p-6 rounded shadow">
        <img src={prod.image} alt={prod.title} className="w-full object-contain" />
      </div>
      <div className="bg-white p-6 rounded shadow flex flex-col">
        <h2 className="text-2xl font-bold">{prod.title}</h2>
        <p className="text-xl text-gray-900 font-semibold mt-2">${prod.price}</p>
        <p className="text-gray-600 mt-4">{prod.description}</p>
        <div className="mt-auto">
          <button onClick={() => addToCart(prod)} className="mt-6 bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2 px-4 rounded">Agregar al carrito</button>
        </div>
      </div>
    </div>
  )
}
