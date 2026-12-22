import { Link } from 'react-router-dom'
import { useProducts } from '../hooks/useProducts'
import { LoadingState, ErrorState } from '../components/States'

const stories = [
  { slug: "men's clothing", name: 'Everyday essentials', number: '01', description: 'Easy pieces for the everyday.' },
  { slug: "women's clothing", name: 'A personal edit', number: '02', description: 'Find a style that feels like yours.' },
  { slug: 'jewelery', name: 'Small details', number: '03', description: 'Finishing touches with character.' },
  { slug: 'electronics', name: 'Useful by design', number: '04', description: 'Technology for the things you do.' },
]

export default function Collections() {
  const { products, loading, error, retry } = useProducts()
  return <section className="page-section collections-page">
    <div className="page-intro"><span className="eyebrow">CHAPTERS OF THE COLLECTION / 04</span><h1>Find your <em>own way in.</em></h1><p>Browse the collection by the things you are looking for.</p></div>
    {loading ? <LoadingState/> : error ? <ErrorState message={error} retry={retry}/> : <div className="collections-grid">{stories.map(group => {
      const product = products.find(item => item.category === group.slug)
      return <Link to={`/shop?category=${encodeURIComponent(group.slug)}`} className="collection-card" key={group.slug}>
        <div className="collection-image">{product && <img src={product.image} alt={group.name}/>}<span>{group.number}</span></div>
        <div className="collection-card-copy"><div><h2>{group.name}</h2><p>{group.description}</p></div><span>EXPLORE ↗</span></div>
      </Link>
    })}</div>}
  </section>
}
