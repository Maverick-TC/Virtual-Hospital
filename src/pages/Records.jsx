import { useState } from 'react'
import { FileText, FlaskConical, History, Syringe, Droplet } from 'lucide-react'
import PageTitle from '../components/PageTitle.jsx'
import Toast from '../components/Toast.jsx'
import { patient, prescriptions, labReports, visitHistory, vaccinations } from '../data/records.js'

const tabs = [
  { key: 'prescriptions', label: 'Prescriptions' },
  { key: 'labs', label: 'Lab Reports' },
  { key: 'visits', label: 'Visit History' },
  { key: 'vaccines', label: 'Vaccinations' },
]

const statusClass = {
  Normal: 'status-normal',
  Review: 'status-review',
  Low: 'status-low',
  Completed: 'status-completed',
  Upcoming: 'status-upcoming',
}

export default function Records() {
  const [tab, setTab] = useState('prescriptions')
  const [toast, setToast] = useState('')

  const view = (title) => setToast(`Opening "${title}"...`)

  return (
    <div>
      <PageTitle title="Health Records" subtitle="Your complete medical history" />

      <div className="patient-card">
        <div className="patient-head">
          <div className="patient-avatar">UA</div>
          <div>
            <h2>{patient.name}</h2>
            <p>Patient ID · VH-100428</p>
          </div>
        </div>
        <div className="patient-stats">
          <div className="patient-stat">
            <div className="ps-label">Age</div>
            <div className="ps-value">{patient.age}</div>
          </div>
          <div className="patient-stat">
            <div className="ps-label">Blood Group</div>
            <div className="ps-value">{patient.bloodGroup}</div>
          </div>
          <div className="patient-stat">
            <div className="ps-label">Allergies</div>
            <div className="ps-value" style={{ fontSize: 13 }}>{patient.allergies}</div>
          </div>
        </div>
      </div>

      <div className="tabs">
        {tabs.map((t) => (
          <button
            key={t.key}
            className={`tab${tab === t.key ? ' active' : ''}`}
            onClick={() => setTab(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'prescriptions' &&
        prescriptions.map((p) => (
          <div className="list-item" key={p.id}>
            <div className="li-icon" style={{ background: 'var(--blue-soft)', color: 'var(--blue)' }}>
              <FileText size={20} />
            </div>
            <div className="li-text">
              <h4>{p.title}</h4>
              <p>{p.items}</p>
              <p>{p.doctor} · {p.date}</p>
            </div>
            <button className="view-link" onClick={() => view(p.title)}>View</button>
          </div>
        ))}

      {tab === 'labs' &&
        labReports.map((l) => (
          <div className="list-item" key={l.id}>
            <div className="li-icon" style={{ background: 'var(--purple-soft)', color: 'var(--purple)' }}>
              <FlaskConical size={20} />
            </div>
            <div className="li-text">
              <h4>{l.title}</h4>
              <p>{l.date}</p>
            </div>
            <span className={`status-pill ${statusClass[l.status]}`}>{l.status}</span>
            <button className="view-link" onClick={() => view(l.title)}>View</button>
          </div>
        ))}

      {tab === 'visits' &&
        visitHistory.map((v) => (
          <div className="list-item" key={v.id}>
            <div className="li-icon" style={{ background: 'var(--teal-soft)', color: 'var(--teal)' }}>
              <History size={20} />
            </div>
            <div className="li-text">
              <h4>{v.title}</h4>
              <p>{v.doctor} · {v.type}</p>
              <p>{v.date}</p>
            </div>
            <button className="view-link" onClick={() => view(v.title)}>View</button>
          </div>
        ))}

      {tab === 'vaccines' &&
        vaccinations.map((vac) => (
          <div className="list-item" key={vac.id}>
            <div className="li-icon" style={{ background: 'var(--green-soft)', color: 'var(--green)' }}>
              <Syringe size={20} />
            </div>
            <div className="li-text">
              <h4>{vac.title}</h4>
              <p>{vac.date}</p>
            </div>
            <span className={`status-pill ${statusClass[vac.status]}`}>{vac.status}</span>
          </div>
        ))}

      <Toast message={toast} onDone={() => setToast('')} />
    </div>
  )
}
