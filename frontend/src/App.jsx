import { useState, useEffect } from 'react'
import AuthPage from './pages/AuthPage'
import Dashboard from './pages/Dashboard'
import './index.css'

export default function App() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('token')
    const stored = localStorage.getItem('user')
    if (token && stored) {
      try { setUser(JSON.parse(stored)) } catch {}
    }
    setLoading(false)
  }, [])

  const handleLogin = (userData, token) => {
    localStorage.setItem('token', token)
    localStorage.setItem('user', JSON.stringify(userData))
    setUser(userData)
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
  }

  const handleUpdateName = (name) => {
    const updated = { ...user, name }
    localStorage.setItem('user', JSON.stringify(updated))
    setUser(updated)
  }

  if (loading) return (
    <div style={{
      minHeight: '100vh', display: 'flex',
      alignItems: 'center', justifyContent: 'center',
      fontFamily: "'DM Mono', monospace", color: 'var(--text-dim)',
      fontSize: 13, letterSpacing: 2,
    }}>LOADING...</div>
  )

  return user
    ? <Dashboard user={user} onLogout={handleLogout} onUpdateName={handleUpdateName} />
    : <AuthPage onLogin={handleLogin} />
}
