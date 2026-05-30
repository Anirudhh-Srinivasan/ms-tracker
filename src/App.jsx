import { useState, useEffect } from 'react'
import Schools from './Schools'
import Profile from './Profile'
import SOPGenerator from './SOPGenerator'
import './App.css'

function App() {
  const [activePage, setActivePage] = useState('schools')

  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem('profile')
    return saved ? JSON.parse(saved) : { name: '', cgpa: '', gre: '', field: '', about: '' }
  })

  const [schools, setSchools] = useState(() => {
    const saved = localStorage.getItem('schools')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem('profile', JSON.stringify(profile))
  }, [profile])

  useEffect(() => {
    localStorage.setItem('schools', JSON.stringify(schools))
  }, [schools])

  return (
    <div style={{ minHeight: '100vh', background: '#f5f5f5' }}>
      <nav style={{
        background: 'white',
        borderBottom: '1px solid #eee',
        padding: '0 40px',
        display: 'flex',
        alignItems: 'center',
        height: '64px',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
      }}>
        <h2 style={{ flex: 1, fontSize: '18px', fontWeight: 700, letterSpacing: '-0.3px' }}>
          MS Tracker
        </h2>
        <div style={{ display: 'flex', gap: '4px' }}>
          {['profile', 'schools', 'sop'].map((page) => (
            <button
              key={page}
              onClick={() => setActivePage(page)}
              style={{
                background: activePage === page ? '#1a1a1a' : 'transparent',
                color: activePage === page ? 'white' : '#555',
                border: 'none',
                padding: '8px 18px',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: 500,
                cursor: 'pointer'
              }}
            >
              {page === 'profile' ? 'My Profile' : page === 'schools' ? 'Schools' : 'SOP Generator'}
            </button>
          ))}
        </div>
      </nav>

      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '40px 24px' }}>
        {activePage === 'profile' && <Profile profile={profile} setProfile={setProfile} />}
        {activePage === 'schools' && <Schools schools={schools} setSchools={setSchools} />}
        {activePage === 'sop' && <SOPGenerator schools={schools} profile={profile} />}
      </div>
    </div>
  )
}

export default App