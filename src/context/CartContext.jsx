import React, { createContext, useState, useEffect } from 'react'

export const CartContext = createContext()

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem('cart')
    return savedCart ? JSON.parse(savedCart) : []
  })

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems))
  }, [cartItems])

  const addToCart = (product) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id)
      if (existingItem) {
        // Check if we can add more
        const totalQuantity = existingItem.quantity + 1
        const initialStock = localStorage.getItem(`stock_${product.id}`) 
          ? parseInt(localStorage.getItem(`stock_${product.id}`))
          : product.stock
        
        if (totalQuantity <= initialStock) {
          return prevItems.map(item =>
            item.id === product.id
              ? { ...item, quantity: totalQuantity, originalStock: initialStock }
              : item
          )
        }
        return prevItems
      }
      
      const initialStock = product.stock
      localStorage.setItem(`stock_${product.id}`, initialStock.toString())
      return [...prevItems, { ...product, quantity: 1, originalStock: initialStock }]
    })
  }

  const removeFromCart = (productId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId))
  }

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId)
    } else {
      setCartItems(prevItems =>
        prevItems.map(item => {
          if (item.id === productId) {
            const initialStock = item.originalStock || item.stock || 5
            if (quantity <= initialStock) {
              return { ...item, quantity }
            }
            return item
          }
          return item
        })
      )
    }
  }

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + (item.price || 0) * item.quantity, 0)
  }

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0)
  }

  const getProductStock = (productId, productStock) => {
    const item = cartItems.find(i => i.id === productId)
    const initialStock = localStorage.getItem(`stock_${productId}`)
      ? parseInt(localStorage.getItem(`stock_${productId}`))
      : productStock
    
    if (item) {
      return initialStock - item.quantity
    }
    return initialStock
  }

  return (
    <CartContext.Provider value={{
      cartItems,
      addToCart,
      removeFromCart,
      updateQuantity,
      getTotalPrice,
      getTotalItems,
      getProductStock
    }}>
      {children}
    </CartContext.Provider>
  )
}
