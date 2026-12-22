import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Heart, Search, ShoppingBag, UserRound, Menu, X } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useAccount } from '../context/AccountContext'

export function Header() {
  const [open, setOpen] = useState(false)
  const { itemCount } = useCart()
  const { wishlist } = useWishlist()
  const { user } = useAccount()
  const close = () => setOpen(false)
  return <>
    <div className="announcement"><span>COMPOSED FOR EVERYDAY LIVING</span><span>Complimentary delivery on orders over $100</span><span>ISSUE 01 / 2026</span></div>
    <header className="site-header">
      <button className="mobile-menu icon-button" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>
      <Link to="/" className="wordmark" onClick={close}>FORM <i>&</i> FOUND<span>OBJECTS FOR EVERYDAY LIVING</span></Link>
      <nav className={open ? 'main-nav is-open' : 'main-nav'}>
        <NavLink to="/" end onClick={close}>Discover</NavLink>
        <NavLink to="/shop" onClick={close}>Shop</NavLink>
        <NavLink to="/collections" onClick={close}>Collections</NavLink>
        <NavLink to="/about" onClick={close}>Our story</NavLink>
      </nav>
      <div className="header-actions">
        <Link className="icon-link search-link" to="/search" aria-label="Search"><Search/><span>Search</span></Link>
        <Link className="icon-link" to="/wishlist" aria-label="Wishlist"><Heart/><b>{wishlist.length}</b></Link>
        <Link className="icon-link" to={user ? '/account' : '/login'} aria-label="Account"><UserRound/><span className="desktop-only">{user ? 'Account' : 'Sign in'}</span></Link>
        <Link className="icon-link" to="/cart" aria-label="Shopping bag"><ShoppingBag/><b>{itemCount}</b></Link>
      </div>
    </header>
  </>
}
export function Footer() {
  return <footer className="site-footer">
    <div className="footer-top"><div><Link to="/" className="wordmark footer-mark">FORM <i>&</i> FOUND<span>OBJECTS FOR EVERYDAY LIVING</span></Link><p>Useful things. Beautifully considered.<br/>A little more intention in the everyday.</p></div>
      <div className="footer-links"><div><b>Explore</b><Link to="/shop">All objects</Link><Link to="/collections">Collections</Link><Link to="/wishlist">Saved pieces</Link></div><div><b>FORM & FOUND</b><Link to="/about">Our story</Link><Link to="/account">Your account</Link><Link to="/orders">Order history</Link></div><div><b>Help</b><Link to="/cart">Shopping bag</Link><Link to="/checkout">Checkout</Link></div></div>
    </div><div className="footer-bottom"><span>© 2026 FORM & FOUND — STUDENT PROJECT</span><span>PRODUCT DATA PROVIDED BY DUMMYJSON. DEMO CHECKOUT ONLY.</span><a href="#top">BACK TO TOP ↑</a></div>
  </footer>
}