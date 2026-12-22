import { Link } from 'react-router-dom'
import { ArrowDownRight, ArrowRight } from 'lucide-react'
import { useProducts } from '../hooks/useProducts'
import ProductCard from '../components/ProductCard'
import { LoadingState, ErrorState } from '../components/States'

const collections = [
  { name: 'The daily ritual', slug: 'jewelery', note: 'Small details, chosen to last.', number: '01' },
  { name: 'Objects for every day', slug: 'electronics', note: 'Useful things with a point of view.', number: '02' },
  { name: 'Personal style', slug: "women's clothing", note: 'Pieces to make your own.', number: '03' }
]
export default function Home() {
  const { products, loading, error, retry } = useProducts()
  const picks = products.slice(0, 4)
  const heroOne = products[4]?.image || products[0]?.image
  const heroTwo = products[1]?.image || products[0]?.image
  const featureImage = products[5]?.image || products[2]?.image
  return <>
    <section className="home-hero">
      <div className="hero-copy"><span className="eyebrow"><span className="eyebrow-line"/> THE CONSIDERED EDIT / VOL. 01</span><h1>Good things<br/>for <em>real life.</em></h1><p>A growing collection of useful, interesting and quietly lovely things for the spaces you make and the days you fill.</p><Link to="/shop" className="text-cta">Explore the edit <ArrowDownRight size={18}/></Link><div className="hero-index"><span>01 — 04</span><span>OBJECTS / STYLE / HOME / EVERYDAY</span></div></div>
      <div className="hero-collage"><div className="hero-photo hero-photo-large">{heroOne && <img src={heroOne} alt="Featured product"/>}<span>FORM IN THE EVERYDAY</span></div><div className="hero-photo hero-photo-small">{heroTwo && <img src={heroTwo} alt="Featured product"/>}<span>AN OBJECT TO KEEP</span></div><div className="hero-stamp">F<br/>&<br/>F</div><span className="collage-caption">A COLLECTION OF USEFUL BEAUTY ↗</span></div>
    </section>
    <div className="ticker"><div>LESS, BUT BETTER <b>✳</b> USEFUL OBJECTS <b>✳</b> GOOD DESIGN, EVERYDAY <b>✳</b> LESS, BUT BETTER <b>✳</b> USEFUL OBJECTS <b>✳</b> GOOD DESIGN, EVERYDAY <b>✳</b></div></div>
    <section className="home-section intro-section"><div className="section-kicker">A NOTE ON THE COLLECTION <span>— 001</span></div><div className="intro-copy"><h2>Not more things.<br/><em>Better chosen things.</em></h2><div><p>We believe the objects around us should earn their place. FORM & FOUND is an open-ended edit of thoughtful finds — from everyday essentials to pieces that make you pause for a second look.</p><Link to="/about" className="underlined-link">A little about us <ArrowRight size={15}/></Link></div></div></section>
    <section className="home-section"><div className="section-head"><div><span className="eyebrow">THE CURRENT EDIT / 04 PIECES</span><h2>Worth a closer look<span>.</span></h2></div><Link to="/shop" className="underlined-link">View everything <ArrowRight size={15}/></Link></div>{loading ? <LoadingState/> : error ? <ErrorState message={error} retry={retry}/> : <div className="product-grid">{picks.map((p,i)=><ProductCard key={p.id} product={p} index={i}/>)}</div>}</section>
    <section className="collection-feature"><div className="collection-feature-image">{featureImage && <img src={featureImage} alt="Featured product"/>}</div><div className="collection-feature-copy"><span className="eyebrow">A PLACE FOR EVERYTHING</span><h2>Objects with<br/><em>a point of view.</em></h2><p>From the useful to the unexpected, explore collections built around the way we live now.</p><Link to="/collections" className="button-outline">Explore collections <ArrowRight size={16}/></Link><span className="feature-note">A CURATED SELECTION / FORM & FOUND</span></div></section>
    <section className="home-section collection-list-section"><div className="section-head"><div><span className="eyebrow">FIND YOUR THREAD</span><h2>Browse by mood.</h2></div><span className="muted-note">THREE WAYS IN / MANY THINGS TO FIND</span></div><div className="collection-list">{collections.slice(0,2).map((c,i)=><Link to={`/shop?category=${encodeURIComponent(c.slug)}`} className="collection-row" key={c.number}><span className="collection-no">{c.number}</span><div><h3>{c.name}</h3><p>{c.note}</p></div>{products.find(p=>p.category===c.slug)?.image && <img src={products.find(p=>p.category===c.slug).image} alt=""/>}<ArrowRight/></Link>)}</div></section>
    <section className="newsletter"><span className="eyebrow">LET GOOD THINGS FIND YOU</span><h2>A considered note,<br/><em>now and then.</em></h2><p>New finds, small ideas and the occasional thing worth keeping.</p><Link to="/shop" className="button-light">Explore the collection <ArrowRight size={16}/></Link></section>
  </>
}