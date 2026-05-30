import { useState } from 'react'

function Schools({ schools, setSchools }) {
  const [form, setForm] = useState({
    name: '', program: '', deadline: '', status: 'Not Started'
  })

  function addSchool() {
    if (!form.name) return
    setSchools([...schools, form])
    setForm({ name: '', program: '', deadline: '', status: 'Not Started' })
  }

  return (
    <div style={{ maxWidth: '700px', margin: '0 auto' }}>
      <h2>My Schools</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '32px' }}>
        <input
          placeholder="University name (e.g. Georgia Tech)"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          style={{ padding: '8px' }}
        />
        <input
          placeholder="Program (e.g. MS CS - AI)"
          value={form.program}
          onChange={(e) => setForm({ ...form, program: e.target.value })}
          style={{ padding: '8px' }}
        />
        <input
          type="date"
          value={form.deadline}
          onChange={(e) => setForm({ ...form, deadline: e.target.value })}
          style={{ padding: '8px' }}
        />
        <select
          value={form.status}
          onChange={(e) => setForm({ ...form, status: e.target.value })}
          style={{ padding: '8px' }}
        >
          <option>Not Started</option>
          <option>In Progress</option>
          <option>Submitted</option>
          <option>Accepted</option>
          <option>Rejected</option>
        </select>
        <button onClick={addSchool} style={{ padding: '10px' }}>Add School</button>
      </div>

      {schools.length === 0 && <p style={{ color: '#888' }}>No schools added yet.</p>}

      {schools.map((school, index) => (
        <div key={index} style={{
          border: '1px solid #333',
          borderRadius: '8px',
          padding: '16px',
          marginBottom: '12px'
        }}>
          <h3 style={{ margin: '0 0 4px' }}>{school.name}</h3>
          <p style={{ margin: '0 0 4px', color: '#aaa' }}>{school.program}</p>
          <p style={{ margin: '0 0 4px', color: '#aaa' }}>Deadline: {school.deadline}</p>
          <span style={{
            padding: '4px 10px',
            borderRadius: '12px',
            backgroundColor: '#333',
            fontSize: '12px'
          }}>{school.status}</span>
        </div>
      ))}
    </div>
  )
}

export default Schools