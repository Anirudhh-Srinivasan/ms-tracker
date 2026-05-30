import { useState } from 'react'

function SOPGenerator({ schools, profile }) {
  const [selectedSchool, setSelectedSchool] = useState('')
  const [sop, setSop] = useState('')
  const [loading, setLoading] = useState(false)
  const [chatInput, setChatInput] = useState('')
  const [chatLoading, setChatLoading] = useState(false)
  const [savedSOPs, setSavedSOPs] = useState(() => {
    const saved = localStorage.getItem('savedSOPs')
    return saved ? JSON.parse(saved) : []
  })
  const [sopName, setSopName] = useState('')
  const [view, setView] = useState('generator')

  async function callGroq(messages) {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${import.meta.env.VITE_GROQ_API_KEY}`
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        max_tokens: 2000,
        messages
      })
    })
    const data = await response.json()
    return data.choices[0].message.content
  }

  async function generateSOP() {
    if (!selectedSchool || !profile.name) {
      alert('Please select a school and fill in your profile first!')
      return
    }
    setLoading(true)
    setSop('')
    const school = schools.find(s => s.name === selectedSchool)
    try {
      const result = await callGroq([{
        role: 'user',
        content: `You are an expert SOP writer for MS applications in the US.

Write a compelling, personalized Statement of Purpose for the following student:

Student Profile:
- Name: ${profile.name}
- CGPA: ${profile.cgpa}
- GRE: ${profile.gre}
- Target Field: ${profile.field}
- Background & Goals: ${profile.about}

Target School: ${school.name}
Program: ${school.program}

Write a full SOP (600-800 words) that:
1. Opens with a compelling hook
2. Explains the student's background and motivation
3. Highlights relevant projects and achievements
4. Specifically mentions why ${school.name} is the right fit
5. Describes future goals
6. Closes strongly

Make it personal, specific, and authentic.`
      }])
      setSop(result)
      setSopName(`${school.name} - ${school.program}`)
    } catch (error) {
      setSop('Error generating SOP. Please check your API key and try again.')
    }
    setLoading(false)
  }

  async function refineSOP() {
    if (!sop || !chatInput) return
    setChatLoading(true)
    try {
      const result = await callGroq([{
        role: 'user',
        content: `Here is my current SOP:\n\n${sop}\n\nPlease make the following changes: ${chatInput}\n\nReturn the full updated SOP only, no explanation.`
      }])
      setSop(result)
      setChatInput('')
    } catch (error) {
      alert('Error refining SOP. Try again.')
    }
    setChatLoading(false)
  }

  function saveSOP() {
    if (!sop || !sopName) return
    const newSOP = { name: sopName, content: sop, date: new Date().toLocaleDateString() }
    const updated = [...savedSOPs, newSOP]
    setSavedSOPs(updated)
    localStorage.setItem('savedSOPs', JSON.stringify(updated))
    alert('SOP saved!')
  }

  function deleteSOP(index) {
    const updated = savedSOPs.filter((_, i) => i !== index)
    setSavedSOPs(updated)
    localStorage.setItem('savedSOPs', JSON.stringify(updated))
  }

  function copyToClipboard() {
    navigator.clipboard.writeText(sop)
    alert('Copied to clipboard!')
  }

  const schoolDomain = selectedSchool
    ? selectedSchool.toLowerCase().replace(/\s+/g, '') + '.edu'
    : ''

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '28px' }}>
        <button
          onClick={() => setView('generator')}
          style={{
            background: view === 'generator' ? '#1a1a1a' : 'transparent',
            color: view === 'generator' ? 'white' : '#555',
            border: '1px solid #ddd',
            padding: '8px 18px',
            borderRadius: '8px'
          }}
        >
          Generator
        </button>
        <button
          onClick={() => setView('saved')}
          style={{
            background: view === 'saved' ? '#1a1a1a' : 'transparent',
            color: view === 'saved' ? 'white' : '#555',
            border: '1px solid #ddd',
            padding: '8px 18px',
            borderRadius: '8px'
          }}
        >
          Saved SOPs ({savedSOPs.length})
        </button>
      </div>

      {view === 'generator' && (
        <>
          <h2 style={{ marginBottom: '24px' }}>SOP Generator</h2>

          {schools.length === 0 && (
            <p style={{ color: '#888' }}>Add some schools first from the Schools page!</p>
          )}

          {schools.length > 0 && (
            <>
              <div style={{ marginBottom: '20px' }}>
                <label>Select a school</label>
                <select
                  value={selectedSchool}
                  onChange={(e) => setSelectedSchool(e.target.value)}
                >
                  <option value=''>-- Select a school --</option>
                  {schools.map((school, index) => (
                    <option key={index} value={school.name}>{school.name} — {school.program}</option>
                  ))}
                </select>
              </div>

              <button onClick={generateSOP} disabled={loading}>
                {loading ? 'Generating...' : 'Generate SOP with AI'}
              </button>

              {sop && (
                <>
                  <div style={{
                    marginTop: '32px',
                    padding: '40px',
                    border: '1px solid #eee',
                    borderRadius: '16px',
                    whiteSpace: 'pre-wrap',
                    lineHeight: '1.9',
                    fontSize: '15px',
                    position: 'relative',
                    overflow: 'hidden',
                    background: 'white',
                    boxShadow: '0 2px 12px rgba(0,0,0,0.04)'
                  }}>
                    <div style={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      transform: 'translate(-50%, -50%)',
                      width: '320px',
                      height: '320px',
                      backgroundImage: `url(https://www.google.com/s2/favicons?domain=${schoolDomain}&sz=256)`,
                      backgroundSize: 'contain',
                      backgroundRepeat: 'no-repeat',
                      backgroundPosition: 'center',
                      opacity: 0.08,
                      pointerEvents: 'none'
                    }} />
                    <div style={{ position: 'relative', zIndex: 1 }}>
                      {sop}
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '10px', marginTop: '16px', flexWrap: 'wrap' }}>
                    <button onClick={copyToClipboard}>Copy to Clipboard</button>
                    <input
                      value={sopName}
                      onChange={(e) => setSopName(e.target.value)}
                      placeholder="SOP name..."
                      style={{ flex: 1, minWidth: '160px' }}
                    />
                    <button onClick={saveSOP}>Save SOP</button>
                  </div>

                  <div style={{
                    marginTop: '32px',
                    padding: '24px',
                    background: 'white',
                    border: '1px solid #eee',
                    borderRadius: '12px'
                  }}>
                    <h3 style={{ marginBottom: '6px' }}>Refine with AI</h3>
                    <p style={{ color: '#888', fontSize: '13px', marginBottom: '12px' }}>
                      Tell the AI how to edit your SOP
                    </p>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <input
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        placeholder='e.g. "Make it more formal" or "Focus more on my ML projects"'
                        onKeyDown={(e) => e.key === 'Enter' && refineSOP()}
                      />
                      <button onClick={refineSOP} disabled={chatLoading} style={{ whiteSpace: 'nowrap' }}>
                        {chatLoading ? 'Refining...' : 'Refine'}
                      </button>
                    </div>
                  </div>
                </>
              )}
            </>
          )}
        </>
      )}

      {view === 'saved' && (
        <>
          <h2 style={{ marginBottom: '24px' }}>Saved SOPs</h2>
          {savedSOPs.length === 0 && <p style={{ color: '#888' }}>No saved SOPs yet.</p>}
          {savedSOPs.map((s, index) => (
            <div key={index} style={{
              background: 'white',
              border: '1px solid #eee',
              borderRadius: '12px',
              padding: '20px',
              marginBottom: '16px',
              boxShadow: '0 1px 4px rgba(0,0,0,0.04)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                <div>
                  <h3 style={{ margin: 0, fontSize: '16px' }}>{s.name}</h3>
                  <p style={{ margin: '4px 0 0', color: '#888', fontSize: '13px' }}>Saved on {s.date}</p>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    onClick={() => { setSop(s.content); setView('generator') }}
                    style={{ padding: '6px 14px', fontSize: '13px' }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteSOP(index)}
                    style={{ padding: '6px 14px', fontSize: '13px', background: '#fee2e2', color: '#dc2626' }}
                  >
                    Delete
                  </button>
                </div>
              </div>
              <p style={{ color: '#666', fontSize: '14px', lineHeight: '1.6', margin: 0 }}>
                {s.content.slice(0, 200)}...
              </p>
            </div>
          ))}
        </>
      )}
    </div>
  )
}

export default SOPGenerator