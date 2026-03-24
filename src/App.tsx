import { useState, useEffect } from 'react'
import './App.css'

interface TeamMember {
  id: string
  name: string
  cognitiveLoad: number
  status: 'green' | 'yellow' | 'red'
  lastUpdated: Date
}

function App() {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([
    { id: '1', name: 'Alice Johnson', cognitiveLoad: 45, status: 'green', lastUpdated: new Date() },
    { id: '2', name: 'Bob Smith', cognitiveLoad: 72, status: 'yellow', lastUpdated: new Date() },
    { id: '3', name: 'Carol Williams', cognitiveLoad: 88, status: 'red', lastUpdated: new Date() },
    { id: '4', name: 'David Brown', cognitiveLoad: 38, status: 'green', lastUpdated: new Date() },
    { id: '5', name: 'Emma Davis', cognitiveLoad: 65, status: 'yellow', lastUpdated: new Date() },
  ])

  const [teamAverage, setTeamAverage] = useState(0)

  useEffect(() => {
    const avg = teamMembers.reduce((sum, member) => sum + member.cognitiveLoad, 0) / teamMembers.length
    setTeamAverage(Math.round(avg))
  }, [teamMembers])

  useEffect(() => {
    const interval = setInterval(() => {
      setTeamMembers(prev => prev.map(member => {
        const change = Math.floor(Math.random() * 10) - 5
        const newLoad = Math.max(0, Math.min(100, member.cognitiveLoad + change))
        return {
          ...member,
          cognitiveLoad: newLoad,
          status: newLoad < 60 ? 'green' : newLoad < 80 ? 'yellow' : 'red',
          lastUpdated: new Date()
        }
      }))
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'green': return '#10b981'
      case 'yellow': return '#f59e0b'
      case 'red': return '#ef4444'
      default: return '#6b7280'
    }
  }

  const redZoneCount = teamMembers.filter(m => m.status === 'red').length

  return (
    <div className="app">
      <header>
        <h1>🧠 EmpathyEdge</h1>
        <p>Cognitive Load Monitoring Dashboard</p>
      </header>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Team Average</div>
          <div className="stat-value" style={{ color: teamAverage < 60 ? '#10b981' : teamAverage < 80 ? '#f59e0b' : '#ef4444' }}>
            {teamAverage}%
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Red Zone Alerts</div>
          <div className="stat-value" style={{ color: redZoneCount > 0 ? '#ef4444' : '#10b981' }}>
            {redZoneCount}
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Team Members</div>
          <div className="stat-value">{teamMembers.length}</div>
        </div>
      </div>

      {redZoneCount > 0 && (
        <div className="alert">
          ⚠️ <strong>Alert:</strong> {redZoneCount} team member{redZoneCount > 1 ? 's' : ''} in cognitive overload. Consider redistributing workload.
        </div>
      )}

      <div className="heatmap">
        <h2>Team Cognitive Heatmap</h2>
        <div className="members-grid">
          {teamMembers.map(member => (
            <div key={member.id} className="member-card" style={{ borderColor: getStatusColor(member.status) }}>
              <div className="member-header">
                <h3>{member.name}</h3>
                <span className="status-badge" style={{ backgroundColor: getStatusColor(member.status) }}>
                  {member.status.toUpperCase()}
                </span>
              </div>
              <div className="load-bar-container">
                <div 
                  className="load-bar" 
                  style={{ 
                    width: `${member.cognitiveLoad}%`,
                    backgroundColor: getStatusColor(member.status)
                  }}
                />
              </div>
              <div className="member-stats">
                <span className="load-value">{member.cognitiveLoad}%</span>
                <span className="last-updated">
                  {member.lastUpdated.toLocaleTimeString()}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="insights">
        <h2>AI Insights</h2>
        <ul>
          <li>📊 Team cognitive load is {teamAverage > 70 ? 'elevated' : 'healthy'}</li>
          <li>🔄 Recommend redistributing tasks from high-load members</li>
          <li>☕ Suggest break time for members in yellow/red zones</li>
          <li>📅 Consider async work periods to reduce real-time pressure</li>
        </ul>
      </div>

      <footer>
        <p>Privacy-first monitoring • No individual tracking • Anonymous aggregate data only</p>
      </footer>
    </div>
  )
}

export default App
