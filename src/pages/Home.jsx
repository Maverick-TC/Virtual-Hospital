import { Link } from 'react-router-dom'
import {
  Search,
  Siren,
  ChevronRight,
  Video,
  CalendarPlus,
  FileText,
  Pill,
  HeartPulse,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react'
import Header from '../components/Header.jsx'
import ServiceCard from '../components/ServiceCard.jsx'
import AppointmentCard from '../components/AppointmentCard.jsx'
import { doctors } from '../data/doctors.js'

const services = [
  { to: '/doctors', icon: Video, color: '#2563eb', title: 'Consult a Doctor', subtitle: 'Video call with specialists' },
  { to: '/appointments', icon: CalendarPlus, color: '#16a34a', title: 'Book Appointment', subtitle: 'Schedule a visit with doctors' },
  { to: '/records', icon: FileText, color: '#9333ea', title: 'Health Records', subtitle: 'View your medical history' },
  { to: '/pharmacy', icon: Pill, color: '#f59e0b', title: 'Pharmacy', subtitle: 'Order medicines online' },
  { to: '/symptom-checker', icon: HeartPulse, color: '#ef4444', title: 'Symptom Checker', subtitle: 'Check symptoms and get guidance' },
  { to: '/packages', icon: ShieldCheck, color: '#0d9488', title: 'Health Packages', subtitle: 'Explore tests and packages' },
]

export default function Home() {
  const nextDoctor = doctors[0]

  return (
    <div>
      <Header />

      <section className="hero">
        <div>
          <h1 className="greeting">
            Hello, <span className="accent">Uzair</span> 👋
          </h1>
          <p className="subtitle">Quality care, wherever you are. We're here for you.</p>
        </div>
        <div className="hero-img">
          <Stethoscope size={48} />
        </div>
      </section>

      <Link to="/doctors" className="search-bar">
        <Search size={20} className="icon" />
        <input placeholder="Search doctors, specialties..." readOnly />
      </Link>

      <Link to="/emergency" className="emergency-banner">
        <div className="emergency-icon">
          <Siren size={24} />
        </div>
        <div>
          <h3>Emergency</h3>
          <p>Get immediate help in critical situations</p>
        </div>
        <span className="chevron">
          <ChevronRight size={20} />
        </span>
      </Link>

      <div className="service-grid">
        {services.map((s) => (
          <ServiceCard key={s.to} {...s} />
        ))}
      </div>

      <div className="section-head">
        <h2>Upcoming Appointment</h2>
        <Link to="/appointments" className="link-btn">
          View All <ChevronRight size={15} />
        </Link>
      </div>
      <AppointmentCard doctor={nextDoctor} date="24 May 2024, Friday" time="11:00 AM" />

      <div className="health-tip">
        <div className="ht-icon">
          <ShieldCheck size={22} />
        </div>
        <div>
          <h4>Stay healthy, stay happy!</h4>
          <p>Book regular check-ups and take charge of your health.</p>
        </div>
        <ChevronRight size={20} className="chevron" />
      </div>
    </div>
  )
}
