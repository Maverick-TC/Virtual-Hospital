import { Link } from 'react-router-dom'

export default function ServiceCard({ to, icon: Icon, color, title, subtitle }) {
  return (
    <Link to={to} className="service-card">
      <div className="service-icon" style={{ background: color }}>
        <Icon size={24} />
      </div>
      <h4>{title}</h4>
      <p>{subtitle}</p>
    </Link>
  )
}
