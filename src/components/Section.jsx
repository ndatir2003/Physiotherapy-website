export default function Section({ title, intro, tint, children }) {
  return (
    <section className={tint ? 'section tint' : 'section'}>
      <div className="container">
        <h2>{title}</h2>
        {intro && <p className="intro">{intro}</p>}
        {children}
      </div>
    </section>
  )
}
