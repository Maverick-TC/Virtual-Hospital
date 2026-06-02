import { NavLink } from 'react-router-dom'
import { Home, Calendar, Stethoscope, MessageCircle, User } from 'lucide-react'

const items = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/appointments', label: 'Appointments', icon: Calendar },
  { to: '/doctors', label: 'Doctors', icon: Stethoscope },
  { to: '/messages', label: 'Messages', icon: MessageCircle, dot: true },
  { to: '/profile', label: 'Profile', icon: User },
]

export default function BottomNav() {
  return (
    <nav className="bottom-nav">
      {items.map(({ to, label, icon: Icon, end, dot }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
        >
          <Icon size={22} />
          {dot && <span className="nav-dot" />}
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  )
}
