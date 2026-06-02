import { Star, Briefcase, CheckCircle2, Clock } from 'lucide-react'

export default function DoctorCard({ doctor, onViewProfile, onBook }) {
  const available = doctor.availability.toLowerCase().includes('today')
  return (
    <div className="doctor-card">
      <div className="doctor-top">
        <div className="doctor-avatar" style={{ background: doctor.avatarColor }}>
          {doctor.initials}
        </div>
        <div style={{ flex: 1 }}>
          <div className="doctor-name">{doctor.name}</div>
          <div className="doctor-specialty">{doctor.specialty}</div>
          <div className="doctor-stats">
            <span>
              <Star size={14} className="rating-star" fill="currentColor" />
              {doctor.rating} ({doctor.reviews})
            </span>
            <span>
              <Briefcase size={14} />
              {doctor.experience}
            </span>
          </div>
          <div className={`avail-badge${available ? '' : ' soon'}`}>
            {available ? <CheckCircle2 size={13} /> : <Clock size={13} />}
            {doctor.availability}
          </div>
        </div>
      </div>

      <div className="fee">
        Consultation Fee: <strong>PKR {doctor.fee.toLocaleString()}</strong>
      </div>

      <div className="doctor-actions">
        <button className="btn btn-outline" onClick={() => onViewProfile(doctor)}>
          View Profile
        </button>
        <button className="btn btn-primary" onClick={() => onBook(doctor)}>
          Book Appointment
        </button>
      </div>
    </div>
  )
}
