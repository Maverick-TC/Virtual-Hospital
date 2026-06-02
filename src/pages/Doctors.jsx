import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, X, Star, Briefcase, Globe } from 'lucide-react'
import PageTitle from '../components/PageTitle.jsx'
import DoctorCard from '../components/DoctorCard.jsx'
import { doctors } from '../data/doctors.js'

const specialties = ['All', 'Cardiologist', 'Dermatologist', 'Pediatrician', 'General Physician', 'Neurologist']

export default function Doctors() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)

  const filtered = doctors.filter((d) => {
    const matchesFilter = filter === 'All' || d.specialty === filter
    const matchesQuery =
      d.name.toLowerCase().includes(query.toLowerCase()) ||
      d.specialty.toLowerCase().includes(query.toLowerCase())
    return matchesFilter && matchesQuery
  })

  const handleBook = (doctor) => {
    navigate('/appointments', { state: { doctorId: doctor.id } })
  }

  return (
    <div>
      <PageTitle title="Find Doctors" subtitle="Consult with top specialists near you" />

      <div className="search-bar" style={{ margin: '0 0 14px' }}>
        <Search size={20} className="icon" />
        <input
          placeholder="Search doctors, specialties..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="chips">
        {specialties.map((s) => (
          <button
            key={s}
            className={`chip${filter === s ? ' active' : ''}`}
            onClick={() => setFilter(s)}
          >
            {s}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">No doctors match your search.</div>
      ) : (
        filtered.map((doctor) => (
          <DoctorCard
            key={doctor.id}
            doctor={doctor}
            onViewProfile={setSelected}
            onBook={handleBook}
          />
        ))
      )}

      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelected(null)} aria-label="Close">
              <X size={18} />
            </button>

            <div style={{ textAlign: 'center', marginBottom: 16 }}>
              <div
                className="doctor-avatar"
                style={{ background: selected.avatarColor, margin: '0 auto 12px', width: 76, height: 76, fontSize: 26 }}
              >
                {selected.initials}
              </div>
              <h2 style={{ fontSize: 20 }}>{selected.name}</h2>
              <div className="doctor-specialty">{selected.specialty}</div>
            </div>

            <div className="doctor-stats" style={{ justifyContent: 'center', marginBottom: 14 }}>
              <span>
                <Star size={14} className="rating-star" fill="currentColor" />
                {selected.rating} ({selected.reviews})
              </span>
              <span>
                <Briefcase size={14} />
                {selected.experience}
              </span>
            </div>

            <p style={{ fontSize: 13.5, color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: 14 }}>
              {selected.about}
            </p>

            <div className="summary-box">
              <div className="summary-row">
                <span className="label">
                  <Globe size={13} style={{ verticalAlign: '-2px', marginRight: 4 }} />
                  Languages
                </span>
                <span className="value">{selected.languages.join(', ')}</span>
              </div>
              <div className="summary-row">
                <span className="label">Availability</span>
                <span className="value">{selected.availability}</span>
              </div>
              <div className="summary-row">
                <span className="label">Consultation Fee</span>
                <span className="value">PKR {selected.fee.toLocaleString()}</span>
              </div>
            </div>

            <button
              className="btn btn-primary btn-block"
              onClick={() => {
                setSelected(null)
                handleBook(selected)
              }}
            >
              Book Appointment
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
