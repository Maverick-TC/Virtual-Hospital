import { useState } from 'react'
import PageTitle from '../components/PageTitle.jsx'
import PackageCard from '../components/PackageCard.jsx'
import Toast from '../components/Toast.jsx'
import { packages } from '../data/packages.js'

export default function Packages() {
  const [toast, setToast] = useState('')

  const book = (pkg) => setToast(`${pkg.name} booked successfully ✅`)

  return (
    <div>
      <PageTitle title="Health Packages" subtitle="Preventive checkups at the best prices" />

      {packages.map((pkg) => (
        <PackageCard key={pkg.id} pkg={pkg} onBook={book} />
      ))}

      <Toast message={toast} onDone={() => setToast('')} />
    </div>
  )
}
