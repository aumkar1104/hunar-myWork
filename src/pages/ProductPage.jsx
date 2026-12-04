import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Heart, RotateCcw, Share2, ShieldCheck, Star } from 'lucide-react'
import { artisans, products } from '../data/mockData'
import { useStore } from '../context/store'
import ProductCard from '../components/ProductCard'

export default function ProductPage() {
  const { id } = useParams()
  const product = products.find(item => item.id === id) || products[0]
  const artisan = artisans.find(item => item.id === product.artisanId)
  const [imageIndex, setImageIndex] = useState(0)
  const [spinning, setSpinning] = useState(false)
  const { wishlist, toggleWishlist, addToCart, appreciated, toggleAppreciation, notify } = useStore()
  const saved = wishlist.includes(product.id)
  const starred = appreciated.includes(artisan.id)

  useEffect(() => {
    if (!spinning) return undefined
    const timer = window.setInterval(() => setImageIndex(index => (index + 1) % product.images.length), 700)
    return () => window.clearInterval(timer)
  }, [spinning, product.images.length])

  return (
    <div className="product-detail">
      <section className="detail-gallery">
        <div className="thumbs">{product.images.map((image, index) => <button key={image + index}
          onClick={() => { setImageIndex(index); setSpinning(false) }} aria-label={`View image ${index + 1}`}>
          <img src={image} alt="" /></button>)}</div>
        <div className="main-image"><img src={product.images[imageIndex]} alt={product.title} />
          <button className="spin-button" onClick={() => setSpinning(value => !value)}><RotateCcw size={16} />{spinning ? 'Stop rotation' : 'Image spin'}</button>
        </div>
      </section>
      <aside className="detail-info">
        <p className="eyebrow">{product.craft} · {product.region}</p><h1>{product.title}</h1>
        <strong className="detail-price">₹{product.price.toLocaleString('en-IN')}</strong>
        <p className="detail-description">{product.description}</p>
        <dl><div><dt>Artisan</dt><dd><Link to={`/artisan/${artisan.id}`}>{artisan.name}</Link></dd></div>
          <div><dt>Materials</dt><dd>{product.materials}</dd></div><div><dt>Dimensions</dt><dd>{product.dimensions}</dd></div></dl>
        <div className="detail-actions"><button className="button dark" onClick={() => addToCart(product)}>Add to cart</button>
          <button className={saved ? 'icon-button active' : 'icon-button'} onClick={() => toggleWishlist(product.id)} aria-label="Toggle wishlist"><Heart fill={saved ? 'currentColor' : 'none'} /></button>
          <button className="icon-button" onClick={() => {
            if (navigator.share) navigator.share({ title: product.title, url: location.href })
            else notify('Share this link with someone')
          }} aria-label="Share product"><Share2 /></button></div>
        <button className={starred ? 'appreciation active' : 'appreciation'} onClick={() => toggleAppreciation(artisan.id)}>
          <Star fill={starred ? 'currentColor' : 'none'} size={18} /> Appreciate {artisan.name}<span>{artisan.stars + Number(starred)}</span>
        </button>
      </aside>
      <section className="passport"><div className="passport-mark"><ShieldCheck /><span>Verified</span></div>
        <div><p className="eyebrow">Digital Craft Passport</p><h2>Provenance, confirmed</h2>
          <p>{artisan.name} · {product.craft} · {product.region}</p>
          <p>Materials and maker attribution are shown in this prototype as mock verification details.</p></div>
        <div className="qr" aria-label="Mock craft passport QR">▦</div></section>
      <section className="section related"><div className="section-heading"><div><p className="eyebrow">More to discover</p><h2>Related works</h2></div></div>
        <div className="product-grid">{products.filter(item => item.id !== product.id).slice(0, 3).map(item => <ProductCard key={item.id} product={item} />)}</div></section>
    </div>
  )
}
