import { useMemo, useState } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { artisans, products } from '../data/mockData'
import { useStore } from '../context/store'
import ArtisanCard from '../components/ArtisanCard'
import ProductCard from '../components/ProductCard'

export default function MarketplacePage({ artistView = false, wishlistView = false }) {
  const { wishlist } = useStore()
  const [params] = useSearchParams()
  const [query, setQuery] = useState('')
  const [craft, setCraft] = useState('')
  const [region, setRegion] = useState(params.get('region') || '')
  const [maxPrice, setMaxPrice] = useState(7000)
  const [sort, setSort] = useState(params.get('sort') || 'newest')
  const [limit, setLimit] = useState(6)
  const crafts = [...new Set(products.map(product => product.craft))]
  const regions = [...new Set(products.map(product => product.region))]
  const visibleProducts = useMemo(() => {
    let result = wishlistView ? products.filter(product => wishlist.includes(product.id)) : products
    result = result.filter(product =>
      (!query || `${product.title} ${product.artisan} ${product.craft}`.toLowerCase().includes(query.toLowerCase())) &&
      (!craft || product.craft === craft) && (!region || product.region === region) && product.price <= Number(maxPrice))
    return [...result].sort((a, b) => sort === 'price-low' ? a.price - b.price :
      sort === 'price-high' ? b.price - a.price :
        sort === 'popularity' ? b.popularity - a.popularity : b.newest - a.newest)
  }, [query, craft, region, maxPrice, sort, wishlist, wishlistView])

  if (artistView) {
    return <section className="artist-directory">
      <div className="page-heading"><p className="eyebrow">Artisan directory</p><h1>Hands shaping living traditions</h1></div>
      <div className="artisan-grid">{artisans.map(artisan => <ArtisanCard key={artisan.id} artisan={artisan} />)}</div>
    </section>
  }
  return (
    <section className="marketplace">
      <div className="marketplace-heading"><p className="eyebrow">{wishlistView ? 'Saved objects' : 'The marketplace'}</p>
        <h1>{wishlistView ? 'Your wishlist' : 'Discover by hand'}</h1></div>
      <div className="search-filter-row">
        <label className="market-search"><Search size={18} /><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search objects, artisans or crafts" /></label>
        <span className="filter-mobile"><SlidersHorizontal size={17} /> Filters</span>
      </div>
      <div className="filter-bar">
        <label>Craft<select value={craft} onChange={event => setCraft(event.target.value)}><option value="">All crafts</option>{crafts.map(item => <option key={item}>{item}</option>)}</select></label>
        <label>Region<select value={region} onChange={event => setRegion(event.target.value)}><option value="">All regions</option>{regions.map(item => <option key={item}>{item}</option>)}</select></label>
        <label>Maximum price <span>₹{Number(maxPrice).toLocaleString('en-IN')}</span><input type="range" min="1000" max="7000" step="500" value={maxPrice} onChange={event => setMaxPrice(event.target.value)} /></label>
        <label>Sort<select value={sort} onChange={event => setSort(event.target.value)}>
          <option value="newest">Newest</option><option value="price-low">Price: low to high</option>
          <option value="price-high">Price: high to low</option><option value="popularity">Popular</option>
        </select></label>
      </div>
      {visibleProducts.length ? <>
        <div className="product-grid">{visibleProducts.slice(0, limit).map(product => <ProductCard key={product.id} product={product} />)}</div>
        {limit < visibleProducts.length && <button className="button dark load-more" onClick={() => setLimit(count => count + 6)}>Load more</button>}
      </> : <div className="empty-state"><h2>No objects found</h2><p>Try a broader search or adjust your filters.</p>
        <button className="button dark" onClick={() => { setQuery(''); setCraft(''); setRegion(''); setMaxPrice(7000) }}>Clear filters</button></div>}
    </section>
  )
}
