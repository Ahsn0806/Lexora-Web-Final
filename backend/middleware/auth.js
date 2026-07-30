const jwt = require('jsonwebtoken');

// Verify JWT token from Authorization header
const verifyToken = (req, res, next) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Akses ditolak. Token tidak ditemukan.'
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // { id, nim, email, role }
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Token tidak valid atau sudah expired.'
    });
  }
};

// Check if user is admin
const isAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Akses ditolak. Hanya admin yang bisa mengakses.'
    });
  }
  next();
};

// Check if user is member
const isMember = (req, res, next) => {
  if (req.user.role !== 'member') {
    return res.status(403).json({
      success: false,
      message: 'Akses ditolak. Hanya member yang bisa mengakses.'
    });
  }
  next();
};

module.exports = { verifyToken, isAdmin, isMember };
