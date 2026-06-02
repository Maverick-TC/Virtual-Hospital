import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Mail,
  Phone,
  MapPin,
  ShieldCheck,
  UserCog,
  CreditCard,
  Bell,
  HelpCircle,
  LogOut,
  ChevronRight,
} from 'lucide-react'
import PageTitle from '../components/PageTitle.jsx'
import Toast from '../components/Toast.jsx'
import { patient } from '../data/records.js'

const settings = [
  { label: 'Personal Information', icon: UserCog, color: '#2563eb', bg: 'var(--blue-soft)' },
  { label: 'Payment Methods', icon: CreditCard, color: '#0d9488', bg: 'var(--teal-soft)' },
  { label: 'Notifications', icon: Bell, color: '#9333ea', bg: 'var(--purple-soft)' },
  { label: 'Help & Support', icon: HelpCircle, color: '#f59e0b', bg: 'var(--amber-soft)' },
]

export default function Profile() {
  const navigate = useNavigate()
  const [toast, setToast] = useState('')

  return (
    <div>
      <PageTitle title="Profile" back={false} />

      <div className="profile-card">
        <div className="profile-avatar">UA</div>
        <h2>{patient.name}</h2>
        <p className="role">Member since 2022 · VH-100428</p>
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <div className="profile-detail">
          <div className="pd-icon"><Mail size={18} /></div>
          <div>
            <div className="pd-label">Email</div>
            <div className="pd-value">{patient.email}</div>
          </div>
        </div>
        <div className="profile-detail">
          <div className="pd-icon"><Phone size={18} /></div>
          <div>
            <div className="pd-label">Phone</div>
            <div className="pd-value">{patient.phone}</div>
          </div>
        </div>
        <div className="profile-detail">
          <div className="pd-icon"><MapPin size={18} /></div>
          <div>
            <div className="pd-label">Location</div>
            <div className="pd-value">{patient.location}</div>
          </div>
        </div>
        <div className="profile-detail">
          <div className="pd-icon"><ShieldCheck size={18} /></div>
          <div>
            <div className="pd-label">Insurance</div>
            <div className="pd-value">{patient.insurance}</div>
          </div>
        </div>
      </div>

      <div className="section-head" style={{ margin: '0 0 12px' }}>
        <h2>Settings</h2>
      </div>

      {settings.map((s) => (
        <button
          key={s.label}
          className="settings-item"
          onClick={() => setToast(`${s.label} (demo)`)}
        >
          <div className="si-icon" style={{ background: s.bg, color: s.color }}>
            <s.icon size={18} />
          </div>
          {s.label}
          <ChevronRight size={18} className="chev" />
        </button>
      ))}

      <button
        className="settings-item logout"
        onClick={() => {
          setToast('Logged out (demo)')
          setTimeout(() => navigate('/'), 1000)
        }}
      >
        <div className="si-icon" style={{ background: 'var(--red-soft)', color: 'var(--red)' }}>
          <LogOut size={18} />
        </div>
        Log Out
      </button>

      <Toast message={toast} onDone={() => setToast('')} />
    </div>
  )
}
