import { Link } from 'react-router-dom'
import { Home } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="notfound">
      <div className="nf-code">404</div>
      <h2>Page not found</h2>
      <p>The page you're looking for doesn't exist or has moved.</p>
      <Link to="/" className="btn btn-primary" style={{ display: 'inline-flex', maxWidth: 200, margin: '0 auto' }}>
        <Home size={18} /> Back to Home
      </Link>
    </div>
  )
}
