import { Link } from 'react-router-dom'
import Section from '../components/Section'
import Cards from '../components/Cards'
import CallToAction from '../components/CallToAction'
import { services, approaches, experts, testimonials, facilities } from '../data/content'

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div>
            <h1>Get back to the movements you miss</h1>
            <p>Physiotherapy and rehabilitation for pain, injury, surgery recovery and neurological conditions.</p>
            <div className="actions">
              <Link to="/contact?type=appointment" className="btn">Book appointment</Link>
              <Link to="/about" className="btn outline">About our center</Link>
            </div>
          </div>
          <img src="/images/hero.svg" alt="Patient raising an arm during a mobility exercise" />
        </div>
      </section>

      <Section title="Welcome to MotionCare" intro="We are a physiotherapy and rehabilitation center with more than 10 years of patient care. We find the cause of your problem, treat it, and teach you how to keep it from coming back.">
        <Link to="/about">Read our story</Link>
      </Section>

      <Section title="Services and treatments" tint><Cards items={services} /></Section>
      <Section title="Treatment approaches and specializations"><Cards items={approaches} /></Section>
      <Section title="Meet our physiotherapists" tint><Cards items={experts} /></Section>

      <Section title="What our patients say">
        <div className="grid">
          {testimonials.map((t) => (
            <blockquote className="card" key={t.name}>
              <p>“{t.text}”</p>
              <strong>{t.name}</strong>
            </blockquote>
          ))}
        </div>
      </Section>

      <Section title="Facilities and infrastructure" tint><Cards items={facilities} /></Section>
      <CallToAction />
    </>
  )
}
