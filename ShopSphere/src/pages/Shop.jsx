import { useMemo, useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { Search, SlidersHorizontal } from 'lucide-react'
import { useProducts } from '../hooks/useProducts'
import ProductCard from '../components/ProductCard'
import { LoadingState, ErrorState, EmptyState } from '../components/States'
export default function Shop() {
  const { products, categories, loading, error, retry } = useProducts()
  const [params, setParams] = useSearchParams()
  const [search, setSearch] = useState(params.get('q') || '')
  const [sort, setSort] = useState('featured')
  const category = params.get('category') || 'all'
  const setCategory = value => { const next = new URLSearchParams(params); value === 'all' ? next.delete('category') : next.set('category', value); setParams(next) }
  const visible = useMemo(() => {
    let result = products.filter(p => p.title.toLowerCase().includes(search.toLowerCase()) && (category === 'all' || p.category === category))
    if (sort === 'low') result.sort((a,b)=>a.price-b.price)
    if (sort === 'high') result.sort((a,b)=>b.price-a.price)
    if (sort === 'rating') result.sort((a,b)=>b.rating-a.rating)
    return result
  }, [products, search, category, sort])
  return <section className="page-section shop-page"><div className="page-intro"><span className="eyebrow">THE OPEN SHELF / ALL OBJECTS</span><h1>Find your <em>thing.</em></h1><p>A little bit of everything, selected with a little more thought.</p></div>
    <div className="shop-controls"><label className="search-box"><Search size={18}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search the collection..." aria-label="Search products"/></label><label className="select-control"><SlidersHorizontal size={16}/><select value={category} onChange={e=>setCategory(e.target.value)}><option value="all">All departments</option>{categories.map(c=><option key={c} value={c}>{c.replaceAll('-',' ')}</option>)}</select></label><label className="select-control"><select value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">Sort: Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="rating">Top rated</option></select></label><span className="result-count">{visible.length} OBJECTS</span></div>
    {loading ? <LoadingState/> : error ? <ErrorState message={error} retry={retry}/> : visible.length ? <div className="product-grid">{visible.map((p,i)=><ProductCard key={p.id} product={p} index={i}/>)}</div> : <EmptyState title="Nothing on this shelf." text="Try another search or clear the filters." action="Clear filters" to="/shop"/>}
  </section>
}