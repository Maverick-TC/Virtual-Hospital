import { Link } from 'react-router-dom'
import { Plus, Bell } from 'lucide-react'

export default function Header({ notifications = 3 }) {
  return (
    <header className="header">
      <Link to="/" className="brand">
        <div className="brand-logo">
          <Plus size={22} strokeWidth={3} />
        </div>
        <span className="brand-name">Virtual Hospital</span>
      </Link>
      <button className="bell-btn" aria-label="Notifications">
        <Bell size={20} />
        {notifications > 0 && <span className="bell-badge">{notifications}</span>}
      </button>
    </header>
  )
}
