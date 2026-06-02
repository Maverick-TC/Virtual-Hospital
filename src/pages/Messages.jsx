import { useState, useRef, useEffect } from 'react'
import { Send, ChevronLeft } from 'lucide-react'
import PageTitle from '../components/PageTitle.jsx'
import { doctors } from '../data/doctors.js'

const initialChats = {
  'arjun-mehta': [
    { from: 'them', text: 'Hello Priya, how are you feeling after our last consultation?', time: '09:30 AM' },
    { from: 'me', text: "Hi Doctor, much better. The chest tightness has reduced.", time: '09:32 AM' },
    { from: 'them', text: 'That\'s great to hear. Keep taking the medication as prescribed.', time: '09:33 AM' },
  ],
  'sara-khan': [
    { from: 'them', text: 'Your skin test results look normal. No allergies detected.', time: 'Yesterday' },
  ],
  'neha-kapoor': [
    { from: 'them', text: 'The vaccination schedule has been shared. Let me know if you have questions.', time: 'Mon' },
  ],
}

const previews = {
  'arjun-mehta': 'Keep taking the medication as prescribed.',
  'sara-khan': 'Your skin test results look normal.',
  'neha-kapoor': 'The vaccination schedule has been shared.',
}

export default function Messages() {
  const chatDoctors = doctors.filter((d) => initialChats[d.id])
  const [activeId, setActiveId] = useState(null)
  const [chats, setChats] = useState(initialChats)
  const [draft, setDraft] = useState('')
  const bodyRef = useRef(null)

  const activeDoctor = doctors.find((d) => d.id === activeId)

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight
  }, [chats, activeId])

  const send = () => {
    const text = draft.trim()
    if (!text) return
    setChats((prev) => ({
      ...prev,
      [activeId]: [...prev[activeId], { from: 'me', text, time: 'Now' }],
    }))
    setDraft('')
  }

  if (!activeId) {
    return (
      <div>
        <PageTitle title="Messages" subtitle="Chat with your doctors" back={false} />
        {chatDoctors.map((d) => (
          <button key={d.id} className="chat-list-item" onClick={() => setActiveId(d.id)}>
            <div className="chat-avatar" style={{ background: d.avatarColor }}>
              {d.initials}
            </div>
            <div className="chat-meta">
              <h4>{d.name}</h4>
              <p>{previews[d.id]}</p>
            </div>
            <span className="chat-time">09:33 AM</span>
          </button>
        ))}
      </div>
    )
  }

  return (
    <div>
      <div className="chat-header">
        <button className="back-btn" onClick={() => setActiveId(null)} aria-label="Back to chats">
          <ChevronLeft size={20} />
        </button>
        <div className="chat-avatar" style={{ background: activeDoctor.avatarColor, width: 42, height: 42 }}>
          {activeDoctor.initials}
        </div>
        <div>
          <h4 style={{ fontSize: 15, fontWeight: 700 }}>{activeDoctor.name}</h4>
          <p style={{ fontSize: 12, color: 'var(--green)' }}>● Online</p>
        </div>
      </div>

      <div className="chat-window">
        <div className="chat-body" ref={bodyRef}>
          {chats[activeId].map((m, i) => (
            <div key={i} className={`bubble ${m.from === 'me' ? 'me' : 'them'}`}>
              {m.text}
            </div>
          ))}
        </div>

        <div className="chat-input">
          <input
            placeholder="Type a message..."
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && send()}
          />
          <button className="send-btn" onClick={send} aria-label="Send message">
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}
