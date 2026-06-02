import { useState, useMemo } from 'react'
import { Search, ShoppingBag } from 'lucide-react'
import PageTitle from '../components/PageTitle.jsx'
import MedicineCard from '../components/MedicineCard.jsx'
import Toast from '../components/Toast.jsx'
import { medicines } from '../data/medicines.js'

export default function Pharmacy() {
  const [query, setQuery] = useState('')
  const [cart, setCart] = useState({}) // { id: qty }
  const [toast, setToast] = useState('')

  const filtered = medicines.filter((m) =>
    m.name.toLowerCase().includes(query.toLowerCase())
  )

  const add = (m) => setCart((c) => ({ ...c, [m.id]: (c[m.id] || 0) + 1 }))
  const remove = (m) =>
    setCart((c) => {
      const next = { ...c }
      const q = (next[m.id] || 0) - 1
      if (q <= 0) delete next[m.id]
      else next[m.id] = q
      return next
    })

  const { items, total } = useMemo(() => {
    const items = Object.entries(cart).map(([id, qty]) => {
      const med = medicines.find((m) => m.id === id)
      return { ...med, qty }
    })
    const total = items.reduce((sum, i) => sum + i.price * i.qty, 0)
    return { items, total }
  }, [cart])

  const checkout = () => {
    setCart({})
    setToast('Order placed successfully ✅')
  }

  return (
    <div>
      <PageTitle title="Pharmacy" subtitle="Order medicines online" />

      <div className="search-bar" style={{ margin: '0 0 16px' }}>
        <Search size={20} className="icon" />
        <input
          placeholder="Search medicines..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">No medicines found.</div>
      ) : (
        filtered.map((m) => (
          <MedicineCard
            key={m.id}
            medicine={m}
            qty={cart[m.id] || 0}
            onAdd={add}
            onRemove={remove}
          />
        ))
      )}

      {items.length > 0 && (
        <div className="cart-summary">
          <h3>
            <ShoppingBag size={18} style={{ verticalAlign: '-3px', marginRight: 6 }} />
            Cart Summary
          </h3>
          {items.map((i) => (
            <div className="cart-line" key={i.id}>
              <span>
                {i.name} × {i.qty}
              </span>
              <span>PKR {(i.price * i.qty).toLocaleString()}</span>
            </div>
          ))}
          <div className="cart-total">
            <span>Total</span>
            <span>PKR {total.toLocaleString()}</span>
          </div>
          <button className="btn btn-primary btn-block" style={{ marginTop: 12 }} onClick={checkout}>
            Checkout
          </button>
        </div>
      )}

      <Toast message={toast} onDone={() => setToast('')} />
    </div>
  )
}
