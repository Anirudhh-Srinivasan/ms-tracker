function Profile({ profile, setProfile }) {
  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h2>My Profile</h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div>
          <label>Full Name</label>
          <input
            type="text"
            placeholder="e.g. Anirudhh"
            value={profile.name}
            onChange={(e) => setProfile({ ...profile, name: e.target.value })}
            style={{ display: 'block', width: '100%', padding: '8px', marginTop: '4px' }}
          />
        </div>

        <div>
          <label>CGPA</label>
          <input
            type="text"
            placeholder="e.g. 9.0"
            value={profile.cgpa}
            onChange={(e) => setProfile({ ...profile, cgpa: e.target.value })}
            style={{ display: 'block', width: '100%', padding: '8px', marginTop: '4px' }}
          />
        </div>

        <div>
          <label>GRE Score</label>
          <input
            type="text"
            placeholder="e.g. 320"
            value={profile.gre}
            onChange={(e) => setProfile({ ...profile, gre: e.target.value })}
            style={{ display: 'block', width: '100%', padding: '8px', marginTop: '4px' }}
          />
        </div>

        <div>
          <label>Target Field</label>
          <input
            type="text"
            placeholder="e.g. MS in Computer Science / AI"
            value={profile.field}
            onChange={(e) => setProfile({ ...profile, field: e.target.value })}
            style={{ display: 'block', width: '100%', padding: '8px', marginTop: '4px' }}
          />
        </div>

        <div>
          <label>About Yourself / Goals</label>
          <textarea
            placeholder="Describe your background, projects, why you want to do MS..."
            value={profile.about}
            onChange={(e) => setProfile({ ...profile, about: e.target.value })}
            rows={5}
            style={{ display: 'block', width: '100%', padding: '8px', marginTop: '4px' }}
          />
        </div>
      </div>
    </div>
  )
}

export default Profile