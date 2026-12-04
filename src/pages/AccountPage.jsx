import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../context/store'

export default function AccountPage() {
  const { user, setUser, notify } = useStore()
  const [name, setName] = useState(user?.name || '')
  const [email, setEmail] = useState(user?.email || '')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()
  const signIn = event => {
    event.preventDefault()
    const displayName = name.trim() || email.split('@')[0]
    setUser({ name: displayName, email })
    notify('Welcome to Hunar')
    navigate('/artisan-dashboard')
  }
  if (user) return <section className="account-page">
    <p className="eyebrow">Your account</p><h1>Namaste, {user.name}</h1>
    <p>Signed in as {user.email}</p><div className="account-links">
      <Link to="/artisan-dashboard" className="button dark">Open dashboard</Link>
      <Link to="/cart" className="button outline">View your cart</Link>
      <button className="text-button" onClick={() => { setUser(null); notify('You have signed out') }}>Sign out</button>
    </div><p className="form-note">Prototype account only. No password or personal data is sent to a server.</p>
  </section>
  return <section className="account-page">
    <p className="eyebrow">Welcome to Hunar</p><h1>Sign in or join us</h1>
    <p>Save objects, appreciate artisans and follow the stories behind the work.</p>
    <form className="account-form" onSubmit={signIn}>
      <label>Your name <input value={name} onChange={event => setName(event.target.value)} placeholder="Name (optional)" autoComplete="name" /></label>
      <label>Email address <input type="email" required value={email} onChange={event => setEmail(event.target.value)} autoComplete="email" /></label>
      <label>Password <input type="password" required minLength="4" value={password} onChange={event => setPassword(event.target.value)} autoComplete="current-password" /></label>
      <button className="button dark" type="submit">Continue</button>
    </form>
    <p className="form-note">This is a local prototype sign-in. Credentials are not sent or stored; only your display name and email are saved in this browser.</p>
  </section>
}
