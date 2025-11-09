import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Header(){
  const { cart } = useCart()
  const count = cart.reduce((s, p) => s + p.qty, 0)
  return (
   <header className="bg-yellow-400 p-4 shadow-md">
      <div className="max-w-6xl mx-auto flex items-center gap-4 p-4">
        <Link to='/' className="text-2xl font-extrabold text-gray-900">Tienda<span className="text-gray-700"> Electrónica</span></Link>
        <div className="flex-1">
          <input placeholder="Buscar productos, marcas y más..." className="w-full rounded-full py-2 px-4 shadow-sm" />
        </div>
        <nav className="flex items-center gap-6 text-sm">
          <Link to="/" className="hover:underline">Cuenta</Link>
          <Link to="/cart" className="font-semibold">Carrito ({count})</Link>
        </nav>
      </div>
    </header>
  )
}
