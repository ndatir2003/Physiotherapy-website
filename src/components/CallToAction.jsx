import { Link } from 'react-router-dom'
import { clinic } from '../data/content'

export default function CallToAction() {
  return (
    <section className="cta">
      <div className="container">
        <h2>Ready to move without pain?</h2>
        <p>Book an assessment or ask us a question.</p>
        <div className="actions">
          <Link to="/contact?type=appointment" className="btn accent">Book appointment</Link>
          <a href={`tel:${clinic.phone.replace(/\s/g, '')}`} className="btn outline">Call {clinic.phone}</a>
        </div>
      </div>
    </section>
  )
}
