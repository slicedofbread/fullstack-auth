import { useState, useEffect } from 'react'
import api from '../api/axios'

export default function Dashboard({ user, onLogout, onUpdateName }) {
  const [editName, setEditName] = useState(user.name)
  const [editing, setEditing] = useState(false)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')
  const [mounted, setMounted] = useState(false)
  const [time, setTime] = useState(new Date())

  useEffect(() => { setMounted(true) }, [])
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  const handleSave = async () => {
    const trimmed = editName.trim()
    if (!trimmed) return setError('Nama tidak boleh kosong')
    setSaving(true)
    setError('')
    try {
      await api.patch('/user/name', { name: trimmed })
      onUpdateName(trimmed)
      setEditing(false)
      setSaved(true)
      setTimeout(() => setSaved(false), 2500)
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal update nama')
    } finally {
      setSaving(false)
    }
  }

  const cancel = () => {
    setEditName(user.name)
    setEditing(false)
    setError('')
  }

  const initials = user.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
  const hour = time.getHours()
  const greeting = hour < 12 ? 'Selamat pagi' : hour < 17 ? 'Selamat siang' : 'Selamat malam'

  return (
    <div style={{
      minHeight: '100vh',
      opacity: mounted ? 1 : 0,
      transition: 'opacity 0.5s ease',
    }}>
      {/* Background */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 0,
        backgroundImage: `
          linear-gradient(rgba(124,106,255,0.025) 1px, transparent 1px),
          linear-gradient(90deg, rgba(124,106,255,0.025) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
      }} />
      <div style={{
        position: 'fixed', top: '-10%', right: '-5%', width: 500, height: 500,
        background: 'radial-gradient(circle, rgba(106,255,219,0.06) 0%, transparent 70%)',
        borderRadius: '50%', filter: 'blur(60px)', pointerEvents: 'none', zIndex: 0,
      }} />
      <div style={{
        position: 'fixed', bottom: 0, left: '-10%', width: 500, height: 400,
        background: 'radial-gradient(circle, rgba(124,106,255,0.07) 0%, transparent 70%)',
        borderRadius: '50%', filter: 'blur(60px)', pointerEvents: 'none', zIndex: 0,
      }} />

      {/* Nav */}
      <nav style={{
        position: 'sticky', top: 0, zIndex: 100,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '1rem 2rem',
        background: 'rgba(10,10,15,0.85)',
        borderBottom: '1px solid var(--border)',
        backdropFilter: 'blur(20px)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            width: 32, height: 32, borderRadius: 9,
            background: 'linear-gradient(135deg, #7c6aff, #ff6a9b)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14,
          }}>⬡</div>
          <span style={{ fontWeight: 800, fontSize: 15 }}>Dashboard</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{
            fontFamily: "'DM Mono', monospace", fontSize: 12,
            color: 'var(--text-dim)', letterSpacing: 1,
          }}>
            {time.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
          </div>
          <button onClick={onLogout} style={{
            padding: '0.5rem 1.25rem',
            background: 'transparent',
            border: '1px solid var(--border)',
            borderRadius: 8, color: 'var(--text-dim)',
            fontFamily: "'Syne', sans-serif",
            fontWeight: 600, fontSize: 13, cursor: 'pointer',
            transition: 'all 0.2s',
          }}
            onMouseEnter={e => { e.target.style.borderColor = '#ff4d6a'; e.target.style.color = '#ff4d6a' }}
            onMouseLeave={e => { e.target.style.borderColor = 'var(--border)'; e.target.style.color = 'var(--text-dim)' }}
          >
            Logout
          </button>
        </div>
      </nav>

      {/* Main */}
      <main style={{
        maxWidth: 900, margin: '0 auto', padding: '2.5rem 2rem',
        position: 'relative', zIndex: 1,
      }}>
        {/* Greeting */}
        <div style={{ marginBottom: '2.5rem' }}>
          <p style={{
            fontFamily: "'DM Mono', monospace", fontSize: 12,
            color: 'var(--accent)', letterSpacing: 3, textTransform: 'uppercase',
            marginBottom: '0.5rem',
          }}>— {greeting}</p>
          <h1 style={{
            fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 800, lineHeight: 1.1,
            background: 'linear-gradient(135deg, #e8e8f0 30%, #7c6aff 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          }}>
            {user.name} 👋
          </h1>
        </div>

        {/* Stats row */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '1rem', marginBottom: '2rem',
        }}>
          {[
            { label: 'Status Akun', value: 'Aktif', icon: '●', color: '#4dffb0' },
            { label: 'Member Since', value: new Date(user.created_at || Date.now()).toLocaleDateString('id-ID', { month: 'short', year: 'numeric' }), icon: '◈', color: '#7c6aff' },
            { label: 'User ID', value: `#${String(user.id).padStart(5, '0')}`, icon: '◎', color: '#ff6a9b' },
          ].map((s, i) => (
            <div key={i} style={{
              background: 'rgba(17,17,24,0.8)',
              border: '1px solid var(--border)',
              borderRadius: 16, padding: '1.25rem',
              backdropFilter: 'blur(10px)',
            }}>
              <div style={{ fontSize: 10, color: s.color, marginBottom: '0.5rem', letterSpacing: 2, fontFamily: "'DM Mono', monospace" }}>
                {s.icon} {s.label}
              </div>
              <div style={{ fontSize: 18, fontWeight: 700 }}>{s.value}</div>
            </div>
          ))}
        </div>

        {/* Profile Card */}
        <div style={{
          background: 'rgba(17,17,24,0.9)',
          border: '1px solid var(--border)',
          borderRadius: 20, overflow: 'hidden',
          backdropFilter: 'blur(10px)',
        }}>
          <div style={{
            padding: '1.25rem 1.75rem',
            borderBottom: '1px solid var(--border)',
            display: 'flex', alignItems: 'center', gap: '0.75rem',
          }}>
            <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: 'var(--text-dim)', letterSpacing: 2, textTransform: 'uppercase' }}>
              Profil Pengguna
            </span>
            <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
            <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: 'rgba(77,255,176,0.7)', letterSpacing: 1 }}>
              ● MySQL
            </span>
          </div>

          <div style={{ padding: '1.75rem', display: 'flex', alignItems: 'flex-start', gap: '1.75rem', flexWrap: 'wrap' }}>
            {/* Avatar */}
            <div style={{
              width: 80, height: 80, borderRadius: 20, flexShrink: 0,
              background: 'linear-gradient(135deg, #7c6aff, #ff6a9b)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 28, fontWeight: 800,
              boxShadow: '0 8px 30px rgba(124,106,255,0.35)',
              position: 'relative',
            }}>
              {initials}
              <div style={{
                position: 'absolute', bottom: 4, right: 4,
                width: 12, height: 12, borderRadius: '50%',
                background: '#4dffb0', border: '2px solid var(--surface)',
              }} />
            </div>

            {/* Fields */}
            <div style={{ flex: 1, minWidth: 260, display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {/* Name */}
              <div>
                <label style={{
                  display: 'block', marginBottom: '0.4rem',
                  fontSize: 11, fontWeight: 600, letterSpacing: 2,
                  textTransform: 'uppercase', color: 'var(--text-dim)',
                  fontFamily: "'DM Mono', monospace",
                }}>Nama</label>
                {editing ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <input
                        autoFocus
                        value={editName}
                        onChange={e => { setEditName(e.target.value); setError('') }}
                        onKeyDown={e => { if (e.key === 'Enter') handleSave(); if (e.key === 'Escape') cancel() }}
                        style={{
                          flex: 1, padding: '0.65rem 1rem',
                          background: 'rgba(124,106,255,0.05)',
                          border: `1px solid ${error ? 'rgba(255,77,106,0.5)' : 'rgba(124,106,255,0.5)'}`,
                          borderRadius: 10, color: 'var(--text)',
                          fontFamily: "'Syne', sans-serif",
                          fontWeight: 600, fontSize: 15, outline: 'none',
                          boxShadow: '0 0 0 3px rgba(124,106,255,0.1)',
                        }}
                      />
                      <button onClick={handleSave} disabled={saving} style={{
                        padding: '0.65rem 1.25rem',
                        background: saving ? 'rgba(124,106,255,0.4)' : 'linear-gradient(135deg, #7c6aff, #ff6a9b)',
                        border: 'none', borderRadius: 10,
                        color: '#fff', fontFamily: "'Syne', sans-serif",
                        fontWeight: 700, fontSize: 13,
                        cursor: saving ? 'not-allowed' : 'pointer',
                      }}>
                        {saving ? '...' : 'Simpan'}
                      </button>
                      <button onClick={cancel} style={{
                        padding: '0.65rem 1rem',
                        background: 'transparent', border: '1px solid var(--border)',
                        borderRadius: 10, color: 'var(--text-dim)',
                        fontFamily: "'Syne', sans-serif",
                        fontWeight: 600, fontSize: 13, cursor: 'pointer',
                      }}>✕</button>
                    </div>
                    {error && (
                      <span style={{ fontSize: 12, color: '#ff4d6a', fontFamily: "'DM Mono', monospace" }}>
                        ⚠ {error}
                      </span>
                    )}
                  </div>
                ) : (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span style={{ fontSize: 17, fontWeight: 700 }}>{user.name}</span>
                    <button onClick={() => { setEditName(user.name); setEditing(true) }} style={{
                      padding: '0.3rem 0.75rem',
                      background: 'rgba(124,106,255,0.1)',
                      border: '1px solid rgba(124,106,255,0.3)',
                      borderRadius: 7, color: 'var(--accent)',
                      fontFamily: "'Syne', sans-serif",
                      fontWeight: 600, fontSize: 11, cursor: 'pointer',
                      letterSpacing: 0.5, transition: 'all 0.2s',
                    }}
                      onMouseEnter={e => e.target.style.background = 'rgba(124,106,255,0.2)'}
                      onMouseLeave={e => e.target.style.background = 'rgba(124,106,255,0.1)'}
                    >✎ Edit</button>
                  </div>
                )}
              </div>

              {/* Email - read only */}
              <div>
                <label style={{
                  display: 'block', marginBottom: '0.4rem',
                  fontSize: 11, fontWeight: 600, letterSpacing: 2,
                  textTransform: 'uppercase', color: 'var(--text-dim)',
                  fontFamily: "'DM Mono', monospace",
                }}>Email</label>
                <div style={{
                  display: 'flex', alignItems: 'center', gap: '0.75rem',
                  padding: '0.65rem 1rem',
                  background: 'rgba(0,0,0,0.2)',
                  border: '1px solid var(--border)', borderRadius: 10,
                }}>
                  <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 14 }}>{user.email}</span>
                  <span style={{
                    marginLeft: 'auto', fontSize: 10,
                    fontFamily: "'DM Mono', monospace", color: 'var(--text-dim)',
                    letterSpacing: 1, background: 'rgba(255,255,255,0.05)',
                    padding: '0.2rem 0.5rem', borderRadius: 4,
                  }}>READ ONLY</span>
                </div>
              </div>
            </div>
          </div>

          {/* Success toast */}
          <div style={{
            margin: saved ? '0 1.75rem 1.75rem' : '0 1.75rem 0',
            padding: saved ? '0.75rem 1rem' : '0 1rem',
            background: 'rgba(77,255,176,0.1)',
            border: saved ? '1px solid rgba(77,255,176,0.3)' : '1px solid transparent',
            borderRadius: 10, color: '#4dffb0',
            fontSize: 13, fontFamily: "'DM Mono', monospace",
            transition: 'all 0.3s ease',
            maxHeight: saved ? 60 : 0, overflow: 'hidden',
            opacity: saved ? 1 : 0,
          }}>
            ✓ Nama berhasil diperbarui di database!
          </div>
        </div>

        <p style={{
          textAlign: 'center', marginTop: '2rem',
          fontFamily: "'DM Mono', monospace", fontSize: 11,
          color: 'var(--text-dim)', letterSpacing: 2,
        }}>
          — Data tersimpan di MySQL · JWT auth —
        </p>
      </main>
    </div>
  )
}
