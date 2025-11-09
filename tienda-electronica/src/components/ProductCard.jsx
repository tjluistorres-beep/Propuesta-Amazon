import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function ProductCard({ product }){
  const { addToCart } = useCart()
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
      <div className="bg-gray-100 p-6 flex items-center justify-center h-48">
        <img src={product.image} alt={product.title} className="max-h-40 object-contain" />
      </div>
      <div className="p-4 flex-1 flex flex-col">
      <p className="text-lg font-semibold">
            {product.price.toLocaleString('es-CO', { style: 'currency', currency: 'COP' })}
      </p>
        <p className="text-2xl font-bold text-gray-900 mb-4">${product.price}</p>
        <div className="mt-auto space-y-2">
          <button onClick={() => addToCart(product)} className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2 rounded">Agregar al carrito</button>
          <Link to={`/product/${product.id}`} className="block text-center text-sm text-gray-600 hover:underline">Ver detalle</Link>
        </div>
      </div>
    </div>
  )
}
