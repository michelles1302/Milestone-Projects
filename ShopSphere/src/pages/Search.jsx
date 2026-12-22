import { useMemo, useState } from 'react'
import { Search, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useProducts } from '../hooks/useProducts'
import { money } from '../components/ProductCard'
export default function SearchPage() {
 const {products,loading}=useProducts(); const [q,setQ]=useState('')
 const results=useMemo(()=>q.trim()?products.filter(p=>p.title.toLowerCase().includes(q.toLowerCase())||p.category.includes(q.toLowerCase())).slice(0,8):[],[products,q])
 return <section className="page-section search-page"><span className="eyebrow">LOOKING FOR SOMETHING?</span><h1>Search the <em>collection.</em></h1><label className="big-search"><Search/><input autoFocus value={q} onChange={e=>setQ(e.target.value)} placeholder="Try electronics, jewellery, clothing..."/></label><div className="search-results">{q && <span className="eyebrow">{loading?'SEARCHING':`${results.length} MATCHES`}</span>}{results.map(p=><Link to={`/product/${p.id}`} className="search-result" key={p.id}><img src={p.thumbnail} alt=""/><span><small>{p.category.replaceAll('-',' ')}</small><b>{p.title}</b></span><strong>{money(p.price)}</strong><ArrowUpRight/></Link>)}</div><p className="search-hint">A good place to start: <button onClick={()=>setQ('jewelery')}>jewellery</button>, <button onClick={()=>setQ('electronics')}>electronics</button>, <button onClick={()=>setQ('clothing')}>clothing</button>.</p></section>
}