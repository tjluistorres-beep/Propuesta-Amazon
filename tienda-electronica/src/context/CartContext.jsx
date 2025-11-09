import React, { createContext, useState, useContext } from 'react'

const CartContext = createContext()

export function CartProvider({ children }){
  const [cart, setCart] = useState([])

  function addToCart(product){
    setCart(prev => {
      const existing = prev.find(p => p.id === product.id)
      if(existing){
        return prev.map(p => p.id===product.id ? {...p, qty: p.qty + 1} : p)
      }
      return [...prev, {...product, qty:1}]
    })
  }

  function removeFromCart(id){
    setCart(prev => prev.filter(p => p.id !== id))
  }

  function updateQty(id, qty){
    setCart(prev => prev.map(p => p.id===id ? {...p, qty} : p))
  }

  return (
    <CartContext.Provider value={{cart, addToCart, removeFromCart, updateQty}}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart(){ return useContext(CartContext) }
