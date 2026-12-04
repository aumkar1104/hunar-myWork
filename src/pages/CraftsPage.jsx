import { CircleMarker, MapContainer, Popup, TileLayer } from 'react-leaflet'
import { Link } from 'react-router-dom'
import { regions } from '../data/mockData'

export default function CraftsPage() {
  return (
    <section className="crafts-page">
      <div className="page-heading"><p className="eyebrow">A map of making</p><h1>Crafts grow from place</h1>
        <p>Explore the regional traditions, materials and makers that shape each practice.</p></div>
      <div className="map-layout">
        <MapContainer center={[21.2, 79.1]} zoom={4.5} scrollWheelZoom={false} className="craft-map">
          <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          {regions.map(region => <CircleMarker key={region.name} center={region.position} radius={9}
            pathOptions={{ color: '#315f45', fillColor: '#c4a468', fillOpacity: 0.9 }}>
            <Popup><b>{region.name}</b><br />{region.craft} · {region.count} artisans</Popup>
          </CircleMarker>)}
        </MapContainer>
        <div className="region-list">{regions.map(region => <article key={region.name}>
          <img src={region.image} alt="" loading="lazy" /><div><p className="eyebrow">{region.craft}</p>
            <h2>{region.name}</h2><p>{region.count} makers in this collection</p></div>
          <Link to={`/discover?region=${encodeURIComponent(region.name)}`} aria-label={`Discover ${region.name} crafts`}>↗</Link>
        </article>)}</div>
      </div>
      <p className="map-note">Map markers are illustrative and point to representative craft regions.</p>
    </section>
  )
}
