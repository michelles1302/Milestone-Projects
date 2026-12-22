import { createContext, useContext, useEffect, useMemo, useState } from 'react'
const WishlistContext = createContext(null)
const KEY = 'ff-wishlist-v1'
export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState(() => {
    try { return JSON.parse(localStorage.getItem(KEY)) || [] } catch { return [] }
  })
  useEffect(() => localStorage.setItem(KEY, JSON.stringify(wishlist)), [wishlist])
  const isWishlisted = id => wishlist.some(item => item.id === id)
  const toggleWishlist = product => setWishlist(current => current.some(item => item.id === product.id) ? current.filter(item => item.id !== product.id) : [...current, product])
  const value = useMemo(() => ({ wishlist, isWishlisted, toggleWishlist }), [wishlist])
  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
}
export const useWishlist = () => useContext(WishlistContext)