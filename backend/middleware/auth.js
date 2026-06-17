const jwt = require('jsonwebtoken')

function authMiddleware(req, res, next) {
  const authHeader = req.headers['authorization']
  const token = authHeader && authHeader.split(' ')[1] // Bearer <token>

  if (!token) {
    return res.status(401).json({ message: 'Token tidak ditemukan' })
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    req.user = decoded // { id, email, name }
    next()
  } catch {
    return res.status(401).json({ message: 'Token tidak valid atau sudah expired' })
  }
}

module.exports = authMiddleware
