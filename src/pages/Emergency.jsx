import { useState } from 'react'
import { Siren, Phone, Stethoscope, Hospital, MapPin } from 'lucide-react'
import PageTitle from '../components/PageTitle.jsx'
import Toast from '../components/Toast.jsx'

const options = [
  {
    label: 'Call Ambulance',
    desc: 'Request an ambulance to your location',
    icon: Phone,
    color: '#ef4444',
    message: 'Demo: Ambulance request sent. Help is on the way.',
  },
  {
    label: 'Contact Emergency Doctor',
    desc: 'Connect instantly with an on-call doctor',
    icon: Stethoscope,
    color: '#2563eb',
    message: 'Demo: Connecting you to an on-call emergency doctor...',
  },
  {
    label: 'Find Nearby Hospital',
    desc: 'Locate hospitals close to you',
    icon: Hospital,
    color: '#0d9488',
    message: 'Demo: Showing nearby hospitals on the map.',
  },
  {
    label: 'Share Location',
    desc: 'Send your live location to emergency contacts',
    icon: MapPin,
    color: '#9333ea',
    message: 'Demo: Your location has been shared with emergency contacts.',
  },
]

export default function Emergency() {
  const [toast, setToast] = useState('')

  return (
    <div className="emergency-page" style={{ margin: '-20px -18px -96px', padding: '20px 18px 96px', minHeight: '100dvh' }}>
      <PageTitle title="Emergency" />

      <div className="emergency-hero">
        <div className="pulse">
          <Siren size={40} />
        </div>
        <h1>Need help now?</h1>
        <p>
          Choose an option below. This is a demo — no real emergency services will be contacted.
        </p>
      </div>

      {options.map((o) => (
        <button key={o.label} className="emergency-option" onClick={() => setToast(o.message)}>
          <div className="eo-icon" style={{ background: o.color }}>
            <o.icon size={24} />
          </div>
          <div>
            <h4>{o.label}</h4>
            <p>{o.desc}</p>
          </div>
        </button>
      ))}

      <Toast message={toast} onDone={() => setToast('')} duration={2800} />
    </div>
  )
}
