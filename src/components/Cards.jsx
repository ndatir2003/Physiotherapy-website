import { Accessibility, Baby, Bone, Brain, Dumbbell, HeartPulse } from 'lucide-react'

const icons = { Accessibility, Baby, Bone, Brain, Dumbbell, HeartPulse }

// One reusable card grid for services, experts, facilities and more
export default function Cards({ items }) {
  return (
    <div className="grid">
      {items.map((item) => {
        const Icon = icons[item.icon]
        return (
          <article className="card" key={item.title || item.name}>
            {item.image && <img src={item.image} alt={item.title || item.name} />}
            {Icon && <Icon className="card-icon" />}
            <h3>{item.title || item.name}</h3>
            {item.role && <strong>{item.role}</strong>}
            <p>{item.text || item.degree}</p>
          </article>
        )
      })}
    </div>
  )
}
