import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Mic, MicOff, Video, VideoOff, PhoneOff, User, X } from 'lucide-react'
import { doctors } from '../data/doctors.js'

export default function VideoCall() {
  const navigate = useNavigate()
  const doctor = doctors[0]
  const [status, setStatus] = useState('Starting secure video call...')
  const [seconds, setSeconds] = useState(0)
  const [muted, setMuted] = useState(false)
  const [camOff, setCamOff] = useState(false)

  useEffect(() => {
    const connectTimer = setTimeout(() => setStatus('connected'), 2000)
    return () => clearTimeout(connectTimer)
  }, [])

  useEffect(() => {
    if (status !== 'connected') return
    const interval = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => clearInterval(interval)
  }, [status])

  const mm = String(Math.floor(seconds / 60)).padStart(2, '0')
  const ss = String(seconds % 60).padStart(2, '0')

  return (
    <div className="video-call">
      <div className="video-topbar">
        <span style={{ fontSize: 13, color: '#94a3b8' }}>
          {status === 'connected' ? `${mm}:${ss}` : 'Connecting...'}
        </span>
        <button className="vc-btn" style={{ width: 40, height: 40 }} onClick={() => navigate(-1)} aria-label="Close">
          <X size={18} />
        </button>
      </div>

      <div className="video-self">
        {camOff ? <VideoOff size={22} /> : <User size={28} />}
      </div>

      <div className="video-main">
        <div className="video-avatar">{doctor.initials}</div>
        <h2 style={{ fontSize: 22 }}>{doctor.name}</h2>
        <div className="video-status">
          {status === 'connected' ? doctor.specialty : status}
        </div>
      </div>

      <div className="video-controls">
        <button className="vc-btn" onClick={() => setMuted((m) => !m)} aria-label="Toggle mic">
          {muted ? <MicOff size={22} /> : <Mic size={22} />}
        </button>
        <button className="vc-btn end" onClick={() => navigate('/')} aria-label="End call">
          <PhoneOff size={24} />
        </button>
        <button className="vc-btn" onClick={() => setCamOff((c) => !c)} aria-label="Toggle camera">
          {camOff ? <VideoOff size={22} /> : <Video size={22} />}
        </button>
      </div>
    </div>
  )
}
