export default function SectionCard({ title, subtitle, children }) {
  return (
    <section className="section-card">
      <div className="section-card__header">
        <h2>{title}</h2>
        {subtitle ? <p>{subtitle}</p> : null}
      </div>
      {children}
    </section>
  )
}
