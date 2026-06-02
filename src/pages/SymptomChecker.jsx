import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Check, AlertTriangle, Info, Siren, Stethoscope } from 'lucide-react'
import PageTitle from '../components/PageTitle.jsx'

const symptomList = ['Fever', 'Cough', 'Headache', 'Fatigue', 'Sore throat', 'Chest pain']

export default function SymptomChecker() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState([])
  const [severity, setSeverity] = useState('Mild')
  const [duration, setDuration] = useState('1-2 days')
  const [result, setResult] = useState(null)

  const toggle = (s) =>
    setSelected((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]))

  const getGuidance = () => {
    if (selected.includes('Chest pain')) {
      setResult('urgent')
    } else if (selected.length === 0) {
      setResult('none')
    } else {
      setResult('mild')
    }
  }

  return (
    <div>
      <PageTitle title="Symptom Checker" subtitle="Tell us how you're feeling" />

      <div className="disclaimer">
        <AlertTriangle size={18} />
        <span>
          This tool provides general wellness guidance only and is <strong>not medical advice</strong>.
          For any health concern, please consult a qualified doctor.
        </span>
      </div>

      <div className="field">
        <label>Select your symptoms</label>
        <div className="symptom-grid">
          {symptomList.map((s) => {
            const active = selected.includes(s)
            return (
              <button
                key={s}
                className={`symptom-check${active ? ' active' : ''}`}
                onClick={() => toggle(s)}
              >
                <span className="box">{active && <Check size={14} />}</span>
                {s}
              </button>
            )
          })}
        </div>
      </div>

      <div className="field">
        <label>Severity</label>
        <select value={severity} onChange={(e) => setSeverity(e.target.value)}>
          <option>Mild</option>
          <option>Moderate</option>
          <option>Severe</option>
        </select>
      </div>

      <div className="field">
        <label>Duration</label>
        <select value={duration} onChange={(e) => setDuration(e.target.value)}>
          <option>Less than a day</option>
          <option>1-2 days</option>
          <option>3-5 days</option>
          <option>More than a week</option>
        </select>
      </div>

      <button className="btn btn-primary btn-block" onClick={getGuidance}>
        Get Guidance
      </button>

      {result === 'none' && (
        <div className="result-box safe">
          <h3>
            <Info size={18} /> No symptoms selected
          </h3>
          <p>Please select at least one symptom to receive general guidance.</p>
        </div>
      )}

      {result === 'mild' && (
        <div className="result-box safe">
          <h3>
            <Info size={18} /> General Guidance
          </h3>
          <p>Based on what you shared, your symptoms appear manageable at home. You may consider:</p>
          <ul>
            <li>Getting plenty of rest</li>
            <li>Staying well hydrated</li>
            <li>Monitoring your temperature</li>
          </ul>
          <p style={{ marginTop: 10 }}>
            If symptoms persist beyond a few days or worsen, please book a general physician.
          </p>
          <button
            className="btn btn-primary btn-block"
            style={{ marginTop: 12 }}
            onClick={() => navigate('/appointments')}
          >
            <Stethoscope size={16} /> Book a General Physician
          </button>
        </div>
      )}

      {result === 'urgent' && (
        <div className="result-box urgent">
          <h3>
            <AlertTriangle size={18} /> Seek urgent care
          </h3>
          <p>
            You selected <strong>chest pain</strong>. This can sometimes signal a serious condition.
            Please do not wait — contact emergency services or get medical help right away.
          </p>
          <button
            className="btn btn-danger btn-block"
            style={{ marginTop: 12 }}
            onClick={() => navigate('/emergency')}
          >
            <Siren size={18} /> Go to Emergency
          </button>
        </div>
      )}
    </div>
  )
}
