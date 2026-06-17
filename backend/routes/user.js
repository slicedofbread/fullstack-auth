const express = require('express')
const pool = require('../db')
const authMiddleware = require('../middleware/auth')

const router = express.Router()

// GET /api/user/me — ambil data user yang sedang login
router.get('/me', authMiddleware, async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT id, name, email, created_at FROM users WHERE id = ?',
      [req.user.id]
    )
    if (rows.length === 0) {
      return res.status(404).json({ message: 'User tidak ditemukan' })
    }
    return res.json({ user: rows[0] })
  } catch (err) {
    console.error('Get user error:', err)
    return res.status(500).json({ message: 'Server error' })
  }
})

// PATCH /api/user/name — update nama user
router.patch('/name', authMiddleware, async (req, res) => {
  const { name } = req.body

  if (!name || !name.trim()) {
    return res.status(400).json({ message: 'Nama tidak boleh kosong' })
  }

  try {
    await pool.query('UPDATE users SET name = ? WHERE id = ?', [name.trim(), req.user.id])
    return res.json({ message: 'Nama berhasil diperbarui', name: name.trim() })
  } catch (err) {
    console.error('Update name error:', err)
    return res.status(500).json({ message: 'Server error' })
  }
})

module.exports = router
