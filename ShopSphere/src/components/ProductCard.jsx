import { Link } from 'react-router-dom'
import { Heart, ArrowUpRight, Star } from 'lucide-react'
import { useWishlist } from '../context/WishlistContext'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
export function money(value) { return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value) }
export default function ProductCard({ product, index = 0 }) {
  const { isWishlisted, toggleWishlist } = useWishlist()
  const { addToCart } = useCart()
  const notify = useToast()
  const saved = isWishlisted(product.id)
  return <article className="product-card">
    <div className={`product-visual visual-tone-${index % 5}`}>
      <Link to={`/product/${product.id}`} className="product-image-link"><img src={product.thumbnail || product.images?.[0]} alt={product.title} loading="lazy"/></Link>
      <button className={`save-button ${saved ? 'saved' : ''}`} onClick={() => { toggleWishlist(product); notify(saved ? 'Removed from saved pieces' : 'Saved to your wishlist') }} aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}><Heart size={17} fill={saved ? 'currentColor' : 'none'}/></button>
      <button className="quick-add" onClick={() => { addToCart(product); notify('Added to your bag') }}>ADD TO BAG <span>+</span></button>
    </div>
    <div className="product-info"><div><span className="product-category">{product.category.replaceAll('-', ' ')}</span><Link to={`/product/${product.id}`} className="product-name">{product.title}</Link></div><div className="product-price">{money(product.price)}</div></div>
    <div className="product-card-foot"><span>№ {String(product.id).padStart(3, '0')} · <Star size={10} fill="currentColor" style={{display:'inline',verticalAlign:'middle'}}/> {Number(product.rating).toFixed(1)} ({product.ratingCount})</span><Link to={`/product/${product.id}`} aria-label={`View ${product.title}`}><ArrowUpRight size={15}/></Link></div>
  </article>
}