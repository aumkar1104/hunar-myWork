import { useEffect, useState } from 'react'
import { StoreContext } from './store'

function readStorage(key, fallback) {
  return JSON.parse(localStorage.getItem(key)) ?? fallback
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => readStorage('hunar_cart', []))
  const [wishlist, setWishlist] = useState(() => readStorage('hunar_wishlist', []))
  const [appreciated, setAppreciated] = useState(() => readStorage('hunar_appreciated', []))
  const [user, setUser] = useState(() => readStorage('hunar_user', null))
  const [toast, setToast] = useState('')

  useEffect(() => localStorage.setItem('hunar_cart', JSON.stringify(cart)), [cart])
  useEffect(() => localStorage.setItem('hunar_wishlist', JSON.stringify(wishlist)), [wishlist])
  useEffect(() => localStorage.setItem('hunar_appreciated', JSON.stringify(appreciated)), [appreciated])
  useEffect(() => localStorage.setItem('hunar_user', JSON.stringify(user)), [user])
  useEffect(() => {
    if (!toast) return undefined
    const timer = window.setTimeout(() => setToast(''), 2600)
    return () => window.clearTimeout(timer)
  }, [toast])

  const notify = message => setToast(message)
  const addToCart = product => {
    setCart(items => {
      const current = items.find(item => item.id === product.id)
      return current
        ? items.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...items, { ...product, quantity: 1 }]
    })
    notify('Added to cart')
  }
  const updateQuantity = (id, quantity) => setCart(items =>
    quantity < 1 ? items.filter(item => item.id !== id) :
      items.map(item => item.id === id ? { ...item, quantity } : item))
  const toggleWishlist = id => setWishlist(items =>
    items.includes(id) ? items.filter(item => item !== id) : [...items, id])
  const toggleAppreciation = id => {
    if (!user) {
      notify('Sign in to appreciate this artisan')
      return
    }
    setAppreciated(items => items.includes(id) ? items.filter(item => item !== id) : [...items, id])
  }

  return (
    <StoreContext.Provider value={{
      cart, wishlist, appreciated, user, setUser, toast, notify,
      addToCart, updateQuantity, toggleWishlist, toggleAppreciation,
    }}>
      {children}
    </StoreContext.Provider>
  )
}
