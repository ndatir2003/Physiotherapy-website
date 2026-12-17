import { Link } from 'react-router-dom'
import { clinic } from '../data/content'
import SocialLinks from './SocialLinks'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container grid">
        <div>
          <h3>{clinic.name}</h3>
          <p>Physiotherapy and rehabilitation that gets you moving again.</p>
          <SocialLinks />
        </div>
        <div>
          <h3>Pages</h3>
          <p><Link to="/">Home</Link></p>
          <p><Link to="/about">About us</Link></p>
          <p><Link to="/contact">Contact us</Link></p>
        </div>
        <div>
          <h3>Contact</h3>
          <p>{clinic.address}</p>
          <p><a href={`tel:${clinic.phone.replace(/\s/g, '')}`}>{clinic.phone}</a></p>
          <p><a href={`mailto:${clinic.email}`}>{clinic.email}</a></p>
          <p>{clinic.hours}</p>
        </div>
      </div>
      <p className="copyright">© {new Date().getFullYear()} {clinic.name}</p>
    </footer>
  )
}
