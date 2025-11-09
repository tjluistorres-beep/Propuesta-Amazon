import React from 'react'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'

export default function HomePage(){
  return (
    <section>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold">Electrónica destacada</h1>
          <p className="text-gray-600">Selecciona entre audífonos, smartwatches, laptops y más.</p>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </section>
  )
}
