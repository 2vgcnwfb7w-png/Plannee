export default function StatCard({ title, value, subtitle }) {
  return (
    <div className="statCard">
      <span>{title}</span>
      <strong>{value}</strong>
      <p>{subtitle}</p>
    </div>
  )
}
