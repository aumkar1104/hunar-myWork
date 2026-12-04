import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { artisans, products, regions, stories } from '../data/mockData'
import ArtisanCard from '../components/ArtisanCard'
import FeaturedCarousel from '../components/FeaturedCarousel'
import ProductCard from '../components/ProductCard'

export default function HomePage() {
  return (
    <>
      <FeaturedCarousel />
      <section className="section" id="featured-artisan-collection">
        <div className="section-heading">
          <div><p className="eyebrow">The Hunar circle</p><h2>Featured artisans</h2></div>
          <Link className="text-link" to="/artists">Meet all artisans <ArrowRight size={16} /></Link>
        </div>
        <div className="artisan-grid">{artisans.map(artisan => <ArtisanCard key={artisan.id} artisan={artisan} />)}</div>
      </section>
      <section className="editorial-band">
        <div><p className="eyebrow">Selected handicrafts</p><h2>Objects of lasting presence</h2></div>
        <div className="selected-layout">{products.slice(0, 3).map(product => <ProductCard key={product.id} product={product} />)}</div>
      </section>
      <section className="section">
        <div className="section-heading">
          <div><p className="eyebrow">By place</p><h2>Discover by region</h2></div>
          <Link className="text-link" to="/crafts">Explore the map <ArrowRight size={16} /></Link>
        </div>
        <div className="region-grid">
          {regions.map((region, index) => <Link className={index === 0 ? 'region-card tall' : 'region-card'} to="/crafts" key={region.name}>
            <img src={region.image} alt="" loading="lazy" />
            <span><b>{region.name}</b><small>{region.count} artisans · {region.craft}</small></span>
          </Link>)}
        </div>
      </section>
      <section className="dark-section">
        <div className="section-heading"><div><p className="eyebrow">Stories from the makers</p><h2>Notes on making</h2></div>
          <Link className="text-link light" to="/stories">Read the journal <ArrowRight size={16} /></Link></div>
        <div className="stories-grid">{stories.map((story, index) => <Link to={`/story/${story.id}`}
          className={index === 0 ? 'story-feature' : 'story-small'} key={story.id}>
          <img src={story.image} alt="" loading="lazy" />
          <div><small>{story.category}</small><h3>{story.title}</h3><p>{story.excerpt}</p></div>
        </Link>)}</div>
      </section>
      <section className="section">
        <div className="section-heading"><div><p className="eyebrow">Just arrived</p><h2>New arrivals</h2></div>
          <Link className="text-link" to="/discover?sort=newest">View all <ArrowRight size={16} /></Link></div>
        <div className="product-grid">{[...products].sort((a, b) => b.newest - a.newest).slice(0, 4)
          .map(product => <ProductCard key={product.id} product={product} />)}</div>
      </section>
      <section className="mission">
        <div className="mission-pattern" />
        <div><p className="eyebrow">Our cultural responsibility</p>
          <h2>Preserving the hands, knowledge and dignity behind every object.</h2>
          <p>Hunar connects artisans, regional knowledge and thoughtful buyers in a shared marketplace built around living craft traditions.</p>
          <Link className="button dark" to="/story/about">About Hunar</Link></div>
      </section>
    </>
  )
}
