import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Activity, Menu, X } from 'lucide-react'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="logo" onClick={close}><Activity /> MotionCare</Link>
        <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? 'nav-links open' : 'nav-links'}>
          <NavLink to="/" onClick={close}>Home</NavLink>
          <NavLink to="/about" onClick={close}>About us</NavLink>
          <NavLink to="/contact" onClick={close}>Contact us</NavLink>
          <Link to="/contact?type=appointment" className="btn" onClick={close}>Book appointment</Link>
        </nav>
      </div>
    </header>
  )
}
