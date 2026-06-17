import { useState, useEffect } from 'react'
import api from '../api/axios'

export default function AuthPage({ onLogin }) {
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => { setMounted(true) }, [])

  const set = (k) => (e) => {
    setForm(f => ({ ...f, [k]: e.target.value }))
    setError('')
    setSuccess('')
  }

  const switchMode = (m) => {
    setMode(m)
    setForm({ name: '', email: '', password: '' })
    setError('')
    setSuccess('')
  }

  const handleRegister = async () => {
    if (!form.name.trim() || !form.email.trim() || !form.password)
      return setError('Semua field wajib diisi.')
    if (!/\S+@\S+\.\S+/.test(form.email))
      return setError('Format email tidak valid.')
    if (form.password.length < 6)
      return setError('Password minimal 6 karakter.')

    setLoading(true)
    try {
      await api.post('/auth/register', {
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
      })
      setSuccess('Akun berhasil dibuat! Silakan login.')
      switchMode('login')
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal register, coba lagi.')
    } finally {
      setLoading(false)
    }
  }

  const handleLogin = async () => {
    if (!form.email.trim() || !form.password)
      return setError('Email dan password wajib diisi.')

    setLoading(true)
    try {
      const res = await api.post('/auth/login', {
        email: form.email.trim(),
        password: form.password,
      })
      onLogin(res.data.user, res.data.token)
    } catch (err) {
      setError(err.response?.data?.message || 'Login gagal, coba lagi.')
    } finally {
      setLoading(false)
    }
  }

  const submit = mode === 'register' ? handleRegister : handleLogin

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      position: 'relative', padding: '2rem',
    }}>
      {/* Background grid */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 0,
        backgroundImage: `
          linear-gradient(rgba(124,106,255,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(124,106,255,0.03) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
      }} />
      <div style={{
        position: 'fixed', top: '10%', left: '15%', width: 400, height: 400,
        background: 'radial-gradient(circle, rgba(124,106,255,0.12) 0%, transparent 70%)',
        borderRadius: '50%', filter: 'blur(40px)', pointerEvents: 'none', zIndex: 0,
      }} />
      <div style={{
        position: 'fixed', bottom: '10%', right: '10%', width: 350, height: 350,
        background: 'radial-gradient(circle, rgba(255,106,155,0.1) 0%, transparent 70%)',
        borderRadius: '50%', filter: 'blur(40px)', pointerEvents: 'none', zIndex: 0,
      }} />

      {/* Card */}
      <div style={{
        width: '100%', maxWidth: 440,
        background: 'rgba(17,17,24,0.9)',
        border: '1px solid rgba(124,106,255,0.2)',
        borderRadius: 24, padding: '2.5rem',
        backdropFilter: 'blur(20px)',
        position: 'relative', zIndex: 1,
        boxShadow: '0 0 80px rgba(124,106,255,0.08), 0 20px 60px rgba(0,0,0,0.5)',
        opacity: mounted ? 1 : 0,
        transform: mounted ? 'translateY(0)' : 'translateY(20px)',
        transition: 'opacity 0.5s ease, transform 0.5s ease',
      }}>

        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{
            width: 52, height: 52, borderRadius: 14,
            background: 'linear-gradient(135deg, #7c6aff, #ff6a9b)',
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 22, marginBottom: '1rem',
            boxShadow: '0 8px 30px rgba(124,106,255,0.4)',
          }}>⬡</div>
          <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, letterSpacing: 4, color: 'var(--text-dim)', textTransform: 'uppercase' }}>
            Auth System
          </div>
        </div>

        {/* Tab toggle */}
        <div style={{
          display: 'flex', gap: 4,
          background: 'rgba(0,0,0,0.3)',
          borderRadius: 12, padding: 4,
          marginBottom: '2rem',
          border: '1px solid var(--border)',
        }}>
          {['login', 'register'].map(m => (
            <button key={m} onClick={() => switchMode(m)} style={{
              flex: 1, padding: '0.6rem',
              borderRadius: 9, border: 'none',
              fontFamily: "'Syne', sans-serif",
              fontWeight: 600, fontSize: 13, cursor: 'pointer',
              transition: 'all 0.2s ease',
              background: mode === m
                ? 'linear-gradient(135deg, rgba(124,106,255,0.3), rgba(255,106,155,0.2))'
                : 'transparent',
              color: mode === m ? 'var(--text)' : 'var(--text-dim)',
              boxShadow: mode === m ? 'inset 0 0 0 1px rgba(124,106,255,0.4)' : 'none',
            }}>
              {m === 'login' ? 'Login' : 'Register'}
            </button>
          ))}
        </div>

        {/* Title */}
        <h1 style={{
          fontSize: '1.5rem', fontWeight: 800, marginBottom: '0.25rem',
          background: 'linear-gradient(135deg, #e8e8f0, #7c6aff)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        }}>
          {mode === 'login' ? 'Selamat datang' : 'Buat akun baru'}
        </h1>
        <p style={{ color: 'var(--text-dim)', fontSize: 13, marginBottom: '1.75rem', fontFamily: "'DM Mono', monospace" }}>
          {mode === 'login' ? '— masuk ke dashboard kamu' : '— daftar untuk mulai'}
        </p>

        {/* Fields */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {mode === 'register' && (
            <Field label="Nama Lengkap" type="text" value={form.name} onChange={set('name')} placeholder="contoh: Konang" />
          )}
          <Field label="Email" type="email" value={form.email} onChange={set('email')} placeholder="email@kamu.com" />
          <Field label="Password" type="password" value={form.password} onChange={set('password')} placeholder="••••••••" onEnter={submit} />
        </div>

        {/* Error / success */}
        {error && (
          <div style={{
            marginTop: '1rem', padding: '0.75rem 1rem',
            background: 'rgba(255,77,106,0.1)', border: '1px solid rgba(255,77,106,0.3)',
            borderRadius: 10, color: '#ff4d6a', fontSize: 13,
            fontFamily: "'DM Mono', monospace",
          }}>⚠ {error}</div>
        )}
        {success && (
          <div style={{
            marginTop: '1rem', padding: '0.75rem 1rem',
            background: 'rgba(77,255,176,0.1)', border: '1px solid rgba(77,255,176,0.3)',
            borderRadius: 10, color: '#4dffb0', fontSize: 13,
            fontFamily: "'DM Mono', monospace",
          }}>✓ {success}</div>
        )}

        {/* Submit button */}
        <button onClick={submit} disabled={loading} style={{
          width: '100%', marginTop: '1.5rem', padding: '0.9rem',
          background: loading ? 'rgba(124,106,255,0.4)' : 'linear-gradient(135deg, #7c6aff, #ff6a9b)',
          border: 'none', borderRadius: 12,
          color: '#fff', fontFamily: "'Syne', sans-serif",
          fontWeight: 700, fontSize: 15, cursor: loading ? 'not-allowed' : 'pointer',
          transition: 'all 0.2s ease',
          boxShadow: loading ? 'none' : '0 8px 25px rgba(124,106,255,0.35)',
        }}>
          {loading ? '...' : mode === 'login' ? 'Masuk →' : 'Daftar →'}
        </button>

        <p style={{ textAlign: 'center', marginTop: '1.25rem', fontSize: 13, color: 'var(--text-dim)' }}>
          {mode === 'login' ? 'Belum punya akun? ' : 'Sudah punya akun? '}
          <span onClick={() => switchMode(mode === 'login' ? 'register' : 'login')} style={{
            color: 'var(--accent)', cursor: 'pointer', fontWeight: 600,
          }}>
            {mode === 'login' ? 'Daftar sekarang' : 'Login'}
          </span>
        </p>
      </div>
    </div>
  )
}

function Field({ label, type, value, onChange, placeholder, onEnter }) {
  const [focused, setFocused] = useState(false)
  return (
    <div>
      <label style={{
        display: 'block', marginBottom: '0.4rem',
        fontSize: 11, fontWeight: 600, letterSpacing: 2,
        textTransform: 'uppercase', color: 'var(--text-dim)',
        fontFamily: "'DM Mono', monospace",
      }}>{label}</label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onKeyDown={onEnter ? (e => e.key === 'Enter' && onEnter()) : undefined}
        style={{
          width: '100%', padding: '0.75rem 1rem',
          background: focused ? 'rgba(124,106,255,0.05)' : 'rgba(0,0,0,0.2)',
          border: `1px solid ${focused ? 'rgba(124,106,255,0.5)' : 'var(--border)'}`,
          borderRadius: 10, color: 'var(--text)',
          fontFamily: "'DM Mono', monospace", fontSize: 14,
          outline: 'none', transition: 'all 0.2s ease',
          boxShadow: focused ? '0 0 0 3px rgba(124,106,255,0.1)' : 'none',
        }}
      />
    </div>
  )
}
