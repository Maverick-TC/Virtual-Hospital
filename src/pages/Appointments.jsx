import { useState } from 'react'
import { useLocation, useNavigate, Link } from 'react-router-dom'
import { Video, MapPin, CheckCircle2, CalendarCheck } from 'lucide-react'
import PageTitle from '../components/PageTitle.jsx'
import { doctors, timeSlots } from '../data/doctors.js'

const dates = [
  { label: 'Today', sub: '24 May' },
  { label: 'Sat', sub: '25 May' },
  { label: 'Sun', sub: '26 May' },
  { label: 'Mon', sub: '27 May' },
  { label: 'Tue', sub: '28 May' },
]

export default function Appointments() {
  const location = useLocation()
  const navigate = useNavigate()
  const preselected = location.state?.doctorId

  const [doctorId, setDoctorId] = useState(preselected || doctors[0].id)
  const [date, setDate] = useState(dates[0].label)
  const [slot, setSlot] = useState('')
  const [type, setType] = useState('video')
  const [reason, setReason] = useState('')
  const [booked, setBooked] = useState(false)

  const doctor = doctors.find((d) => d.id === doctorId)
  const canConfirm = doctorId && date && slot

  if (booked) {
    return (
      <div>
        <PageTitle title="Booking Confirmed" back={false} />
        <div className="card success-card">
          <div className="success-icon">
            <CheckCircle2 size={44} />
          </div>
          <h2>Appointment booked successfully.</h2>
          <p>You'll receive a reminder before your appointment.</p>

          <div className="summary-box">
            <div className="summary-row">
              <span className="label">Doctor</span>
              <span className="value">{doctor.name}</span>
            </div>
            <div className="summary-row">
              <span className="label">Specialty</span>
              <span className="value">{doctor.specialty}</span>
            </div>
            <div className="summary-row">
              <span className="label">Date</span>
              <span className="value">{date}</span>
            </div>
            <div className="summary-row">
              <span className="label">Time</span>
              <span className="value">{slot}</span>
            </div>
            <div className="summary-row">
              <span className="label">Type</span>
              <span className="value">{type === 'video' ? 'Video Consultation' : 'In-person Visit'}</span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10 }}>
            <Link to="/" className="btn btn-outline">
              Back Home
            </Link>
            {type === 'video' && (
              <button className="btn btn-primary" onClick={() => navigate('/video-call')}>
                <Video size={16} /> Join Call
              </button>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div>
      <PageTitle title="Book Appointment" subtitle="Pick a doctor, date and time" />

      <div className="field">
        <label>Select Doctor</label>
        <select value={doctorId} onChange={(e) => setDoctorId(e.target.value)}>
          {doctors.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name} — {d.specialty}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label>Select Date</label>
        <div className="chips">
          {dates.map((d) => (
            <button
              key={d.label}
              className={`chip${date === d.label ? ' active' : ''}`}
              onClick={() => setDate(d.label)}
              style={{ flexDirection: 'column', minWidth: 64, lineHeight: 1.3 }}
            >
              <span>{d.label}</span>
              <span style={{ fontSize: 11, opacity: 0.8 }}>{d.sub}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="field">
        <label>Select Time Slot</label>
        <div className="slot-grid">
          {timeSlots.map((t) => (
            <button
              key={t}
              className={`slot${slot === t ? ' active' : ''}`}
              onClick={() => setSlot(t)}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="field">
        <label>Appointment Type</label>
        <div className="option-row">
          <button
            className={`option-pill${type === 'video' ? ' active' : ''}`}
            onClick={() => setType('video')}
          >
            <Video size={16} /> Video Consultation
          </button>
          <button
            className={`option-pill${type === 'person' ? ' active' : ''}`}
            onClick={() => setType('person')}
          >
            <MapPin size={16} /> In-person Visit
          </button>
        </div>
      </div>

      <div className="field">
        <label>Reason for Visit</label>
        <textarea
          placeholder="Briefly describe your symptoms or reason..."
          value={reason}
          onChange={(e) => setReason(e.target.value)}
        />
      </div>

      <button
        className="btn btn-primary btn-block"
        disabled={!canConfirm}
        onClick={() => setBooked(true)}
      >
        <CalendarCheck size={18} /> Confirm Appointment
      </button>
    </div>
  )
}
