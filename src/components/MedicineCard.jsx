import { Plus, Minus, ShoppingCart } from 'lucide-react'

export default function MedicineCard({ medicine, qty = 0, onAdd, onRemove }) {
  return (
    <div className="medicine-card">
      <div className="medicine-emoji">{medicine.emoji}</div>
      <div className="medicine-info">
        <h4>{medicine.name}</h4>
        <p>{medicine.description}</p>
        <div className="medicine-price">PKR {medicine.price.toLocaleString()}</div>
      </div>
      {qty > 0 ? (
        <div className="qty-control">
          <button className="qty-btn" onClick={() => onRemove(medicine)} aria-label="Remove one">
            <Minus size={15} />
          </button>
          <strong>{qty}</strong>
          <button className="qty-btn" onClick={() => onAdd(medicine)} aria-label="Add one">
            <Plus size={15} />
          </button>
        </div>
      ) : (
        <button className="add-cart-btn" onClick={() => onAdd(medicine)}>
          <ShoppingCart size={14} />
          Add
        </button>
      )}
    </div>
  )
}
