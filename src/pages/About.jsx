import { CheckCircle } from 'lucide-react'
import Section from '../components/Section'
import Cards from '../components/Cards'
import CallToAction from '../components/CallToAction'
import { services, approaches, steps, experts, facilities, reasons } from '../data/content'

const purpose = [
  { title: 'Our mission', text: 'To give every patient honest, evidence-based care that restores movement and confidence.' },
  { title: 'Our vision', text: 'A community where pain and injury do not stop people from living fully.' },
  { title: 'Our experience', text: 'Over 10 years in orthopaedic, sports, neurological, paediatric and elderly rehabilitation.' },
]

export default function About() {
  return (
    <>
      <div className="page-head">
        <div className="container">
          <h1>About MotionCare</h1>
          <p>MotionCare is a physiotherapy and rehabilitation center where each patient gets time, attention and a clear plan. Our team treats people of all ages, from children to seniors.</p>
        </div>
      </div>

      <Section title="Mission, vision and expertise"><Cards items={purpose} /></Section>
      <Section title="Services and specializations" tint><Cards items={services} /></Section>
      <Section title="Treatment methods"><Cards items={approaches} /></Section>

      <Section title="Your rehabilitation journey" tint>
        <ol className="grid steps">
          {steps.map((step) => (
            <li className="card" key={step.title}><h3>{step.title}</h3><p>{step.text}</p></li>
          ))}
        </ol>
      </Section>

      <Section title="Physiotherapist profiles and qualifications"><Cards items={experts} /></Section>

      <Section title="Why choose us" tint>
        <ul className="checks">
          {reasons.map((reason) => <li key={reason}><CheckCircle /> {reason}</li>)}
        </ul>
      </Section>

      <Section title="Facilities and patient care" intro="We explain treatment in simple language, ask for your consent, respect your privacy and review progress with you.">
        <Cards items={facilities} />
      </Section>
      <CallToAction />
    </>
  )
}
