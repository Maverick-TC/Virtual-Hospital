import { useNavigate } from 'react-router-dom'
import { Calendar, Clock, Video } from 'lucide-react'

export default function AppointmentCard({ doctor, date, time }) {
  const navigate = useNavigate()
  return (
    <div className="appt-card">
      <div className="appt-avatar" style={{ background: doctor.avatarColor }}>
        {doctor.initials}
      </div>
      <div className="appt-info">
        <div className="appt-name-row">
          <strong>{doctor.name}</strong>
          <span className="tag">{doctor.specialty}</span>
        </div>
        <div className="appt-meta">
          <span>
            <Calendar size={13} />
            {date}
          </span>
          <span>
            <Clock size={13} />
            {time}
          </span>
        </div>
      </div>
      <button className="join-btn" onClick={() => navigate('/video-call')}>
        <Video size={15} />
        Join Call
      </button>
    </div>
  )
}
