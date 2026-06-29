export default function Placeholder({ title, description }) {
  return (
    <section className="page">
      <header className="pageHeader">
        <div>
          <p className="eyebrow">Nächste Ausbaustufe</p>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
      </header>

      <div className="panel">
        <h3>Geplant</h3>
        <p className="empty">
          Dieser Bereich ist vorbereitet und wird in der nächsten Phase mit echten Funktionen gefüllt.
        </p>
      </div>
    </section>
  )
}
