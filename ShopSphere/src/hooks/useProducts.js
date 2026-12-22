import { useEffect, useState } from 'react'
import { getProducts, getCategories } from '../services/api'

export function useProducts() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = async () => {
    setLoading(true)
    setError('')
    try {
      const [items, groups] = await Promise.all([getProducts(), getCategories()])
      setProducts(items)
      setCategories(groups)
    } catch (err) {
      setError(err.message || 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])
  return { products, categories, loading, error, retry: load }
}