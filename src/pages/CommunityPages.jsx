import { useState } from 'react'
import { ArrowUpRight, Check, CircleHelp, PackageCheck, Send } from 'lucide-react'
import { Link } from 'react-router-dom'
import { artisans, products } from '../data/mockData'
import { useStore } from '../context/store'
import ProductCard from '../components/ProductCard'

export function ArtisanDashboardPage() {
  const { user, notify } = useStore()
  const [tab, setTab] = useState('overview')
  const artisan = artisans.find(item => item.name.toLowerCase() === user?.name?.toLowerCase()) || artisans[0]
  const collection = products.filter(product => product.artisanId === artisan.id)
  return <section className="dashboard-page">
    <div className="dashboard-heading"><div><p className="eyebrow">Hunar for makers</p><h1>Artisan dashboard</h1><p>Welcome, {user?.name || artisan.name}. This is your local workspace preview.</p></div>
      <Link to={`/artisan/${artisan.id}`} className="button outline">View public profile <ArrowUpRight size={15} /></Link></div>
    <nav className="dashboard-tabs" aria-label="Dashboard sections">{['overview', 'my crafts', 'orders', 'profile'].map(item =>
      <button className={tab === item ? 'selected' : ''} key={item} onClick={() => setTab(item)}>{item}</button>)}</nav>
    {tab === 'overview' && <><div className="metric-grid"><article><small>Profile views</small><strong>1,284</strong><span>+12% this month</span></article>
      <article><small>Appreciations</small><strong>{artisan.stars}</strong><span>Across your work</span></article>
      <article><small>Listed works</small><strong>{collection.length}</strong><span>Visible in marketplace</span></article></div>
      <div className="dashboard-note"><Check size={18} /><div><b>Your artisan story is live</b><p>Buyers can discover your work and learn about its regional tradition.</p></div></div></>}
    {tab === 'my crafts' && <><div className="section-heading"><div><p className="eyebrow">Your collection</p><h2>Listed works</h2></div>
      <button className="button dark" onClick={() => notify('New listing creation is a prototype feature')}>Add a craft</button></div>
      <div className="product-grid">{collection.map(product => <ProductCard key={product.id} product={product} />)}</div></>}
    {tab === 'orders' && <div className="empty-state"><PackageCheck size={28} /><h2>No new orders</h2><p>New order activity will appear here.</p></div>}
    {tab === 'profile' && <div className="dashboard-note"><div><b>{artisan.name}</b><p>{artisan.craft} · {artisan.region}</p>
      <button className="text-button" onClick={() => notify('Profile editing is a prototype feature')}>Edit profile details</button></div></div>}
    <p className="form-note">All dashboard metrics are demonstration data. This prototype does not connect to a seller account or process real orders.</p>
  </section>
}

export function AdminPage() {
  const [pending, setPending] = useState(['New artisan submission · Kutch embroidery', 'New product submission · Handwoven stole'])
  const review = item => setPending(items => items.filter(entry => entry !== item))
  return <section className="admin-page"><div className="dashboard-heading"><div><p className="eyebrow">Hunar operations</p><h1>Reviewer dashboard</h1><p>Review marketplace submissions and maintain craft provenance.</p></div>
    <span className="reviewer-badge">Demo reviewer</span></div>
    <div className="metric-grid"><article><small>Artisans</small><strong>{artisans.length}</strong><span>Verified profiles</span></article>
      <article><small>Listed works</small><strong>{products.length}</strong><span>Marketplace objects</span></article>
      <article><small>Waiting for review</small><strong>{pending.length}</strong><span>Mock submissions</span></article></div>
    <h2>Queue for review</h2>{pending.length ? <div className="review-list">{pending.map(item => <article key={item}><span>{item}</span>
      <button className="button dark" onClick={() => review(item)}>Mark reviewed</button></article>)}</div> :
      <div className="empty-state"><Check size={24} /><h2>Queue clear</h2><p>New submissions will appear here.</p></div>}
    <p className="form-note">Reviewer workspace is a visual prototype; review actions are stored in memory only.</p>
  </section>
}

const suggestions = [
  { words: ['gift', 'present'], title: 'Thoughtful gifting', response: 'For a meaningful gift, explore the Blue Floral Prayer Bowl or a Madhubani painting—each is made in small batches and linked to its maker.' },
  { words: ['blue', 'pottery', 'ceramic'], title: 'Blue pottery', response: 'Jaipur blue pottery is known for its cobalt designs and luminous glaze. Meet Iqbal Hussain and explore his hand-painted work.' },
  { words: ['textile', 'fabric', 'cloth', 'weave'], title: 'Textiles and stories', response: 'Explore Kalamkari textiles from Andhra Pradesh, where hand drawing and natural dyes bring a narrative to cloth.' },
  { words: ['region', 'place', 'map'], title: 'Craft by place', response: 'Hunar features makers from Bihar, Rajasthan, Maharashtra and Andhra Pradesh. Explore their craft traditions on the regional map.' },
]

export function Concierge() {
  const [open, setOpen] = useState(false)
  const [question, setQuestion] = useState('')
  const [messages, setMessages] = useState([{ role: 'assistant', text: 'Namaste. I can help you discover makers, materials and craft traditions.' }])
  const ask = text => {
    const prompt = text.trim()
    if (!prompt) return
    const answer = suggestions.find(item => item.words.some(word => prompt.toLowerCase().includes(word)))
    setMessages(items => [...items, { role: 'user', text: prompt }, {
      role: 'assistant',
      text: answer?.response || 'I can help you explore crafts, regions, makers and meaningful gifts. Try asking about pottery, textiles or a place.',
    }])
    setQuestion('')
  }
  return <>
    <button className="concierge-launch" onClick={() => setOpen(value => !value)} aria-label={open ? 'Close Hunar guide' : 'Open Hunar guide'}>
      <CircleHelp size={18} /><span>Ask Hunar</span></button>
    {open && <aside className="concierge-panel" aria-label="Hunar discovery guide">
      <header><div><small>HUNAR GUIDE</small><strong>Discover with care</strong></div><button onClick={() => setOpen(false)} aria-label="Close guide">×</button></header>
      <div className="concierge-messages" aria-live="polite">{messages.map((message, index) => <p className={message.role} key={`${index}-${message.text}`}>{message.text}</p>)}</div>
      <div className="suggestion-chips">{['Gift ideas', 'Blue pottery', 'Textiles'].map(item =>
        <button key={item} onClick={() => ask(item)}>{item}</button>)}</div>
      <form onSubmit={event => { event.preventDefault(); ask(question) }}><input value={question} onChange={event => setQuestion(event.target.value)} placeholder="Ask about craft or place…" aria-label="Ask the Hunar guide" />
        <button aria-label="Send question"><Send size={16} /></button></form>
      <small className="concierge-disclaimer">A curated guide prototype, not an AI service.</small>
    </aside>}
  </>
}
