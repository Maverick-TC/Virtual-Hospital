import { Routes, Route, useLocation } from 'react-router-dom'
import BottomNav from './components/BottomNav.jsx'
import Home from './pages/Home.jsx'
import Doctors from './pages/Doctors.jsx'
import Appointments from './pages/Appointments.jsx'
import Records from './pages/Records.jsx'
import Pharmacy from './pages/Pharmacy.jsx'
import SymptomChecker from './pages/SymptomChecker.jsx'
import Packages from './pages/Packages.jsx'
import Messages from './pages/Messages.jsx'
import Profile from './pages/Profile.jsx'
import Emergency from './pages/Emergency.jsx'
import VideoCall from './pages/VideoCall.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  const location = useLocation()
  // Hide bottom nav on the immersive video call screen
  const hideNav = location.pathname === '/video-call'

  return (
    <div className="app-shell">
      <div className="app-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/appointments" element={<Appointments />} />
          <Route path="/records" element={<Records />} />
          <Route path="/pharmacy" element={<Pharmacy />} />
          <Route path="/symptom-checker" element={<SymptomChecker />} />
          <Route path="/packages" element={<Packages />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/emergency" element={<Emergency />} />
          <Route path="/video-call" element={<VideoCall />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      {!hideNav && <BottomNav />}
    </div>
  )
}
