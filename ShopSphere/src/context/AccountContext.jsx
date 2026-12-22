import { createContext, useContext, useEffect, useMemo, useState } from 'react'
const AccountContext = createContext(null)
const USER_KEY = 'ff-user-v1'
const ORDERS_KEY = 'ff-orders-v1'
export function AccountProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem(USER_KEY)) } catch { return null }
  })
  const [orders, setOrders] = useState(() => {
    try { return JSON.parse(localStorage.getItem(ORDERS_KEY)) || [] } catch { return [] }
  })
  useEffect(() => user ? localStorage.setItem(USER_KEY, JSON.stringify(user)) : localStorage.removeItem(USER_KEY), [user])
  useEffect(() => localStorage.setItem(ORDERS_KEY, JSON.stringify(orders)), [orders])
  const login = (email, password) => {
    if (!email.includes('@') || password.length < 4) throw new Error('Enter a valid email and a password of at least 4 characters.')
    const name = email.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, c => c.toUpperCase())
    setUser({ name, email })
  }
  const register = (name, email, password) => {
    if (!name.trim() || !email.includes('@') || password.length < 4) throw new Error('Please complete all fields with a valid email and a password of at least 4 characters.')
    setUser({ name: name.trim(), email })
  }
  const logout = () => setUser(null)
  const placeOrder = (items, total, shipping) => {
    const order = {
      id: `FF-${Date.now().toString().slice(-8)}`,
      date: new Date().toISOString(),
      items: items.map(item => ({ ...item })),
      total, shipping,
      status: 'Confirmed'
    }
    setOrders(current => [order, ...current])
    return order
  }
  const value = useMemo(() => ({ user, orders, login, register, logout, placeOrder, updateProfile: data => setUser(current => ({ ...current, ...data })) }), [user, orders])
  return <AccountContext.Provider value={value}>{children}</AccountContext.Provider>
}
export const useAccount = () => useContext(AccountContext)