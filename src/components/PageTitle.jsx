import { useNavigate } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'

export default function PageTitle({ title, subtitle, back = true }) {
  const navigate = useNavigate()
  return (
    <div className="page-title">
      <div className="page-title-row">
        {back && (
          <button className="back-btn" onClick={() => navigate(-1)} aria-label="Go back">
            <ChevronLeft size={20} />
          </button>
        )}
        <h1>{title}</h1>
      </div>
      {subtitle && <p>{subtitle}</p>}
    </div>
  )
}
