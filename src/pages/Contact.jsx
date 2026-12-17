import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import ContactForm from '../components/ContactForm'
import SocialLinks from '../components/SocialLinks'
import { clinic } from '../data/content'

export default function Contact() {
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(clinic.address)}`

  return (
    <>
      <div className="page-head">
        <div className="container">
          <h1>Contact us</h1>
          <p>Ask a question or request an appointment.</p>
        </div>
      </div>

      <div className="container section contact">
        <div>
          <h2>Visit or call</h2>
          <p><MapPin /> <a href={mapUrl} target="_blank" rel="noreferrer">{clinic.address}</a></p>
          <p><Phone /> <a href={`tel:${clinic.phone.replace(/\s/g, '')}`}>{clinic.phone}</a></p>
          <p><Mail /> <a href={`mailto:${clinic.email}`}>{clinic.email}</a></p>
          <p><Clock /> {clinic.hours}</p>
          <h3>Follow us</h3>
          <SocialLinks />
        </div>
        <ContactForm />
      </div>
    </>
  )
}
