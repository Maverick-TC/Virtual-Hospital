import { Check } from 'lucide-react'

export default function PackageCard({ pkg, onBook }) {
  return (
    <div className="package-card">
      <div className="package-head">
        <div
          className="package-emoji"
          style={{ background: `${pkg.color}1a` }}
        >
          {pkg.emoji}
        </div>
        <div>
          <h3>{pkg.name}</h3>
          <div className="package-price">PKR {pkg.price.toLocaleString()}</div>
        </div>
      </div>

      <div className="package-tests">
        {pkg.tests.map((test) => (
          <span key={test} className="test-tag">
            <Check size={11} style={{ verticalAlign: '-1px', marginRight: 2 }} />
            {test}
          </span>
        ))}
      </div>

      <button className="btn btn-primary btn-block" onClick={() => onBook(pkg)}>
        Book Package
      </button>
    </div>
  )
}
