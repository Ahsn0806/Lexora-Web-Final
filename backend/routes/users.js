const express = require('express');
const router = express.Router();
const { verifyToken, isAdmin } = require('../middleware/auth');
const userController = require('../controllers/userController');

// GET /api/users - List semua anggota (admin)
router.get('/', verifyToken, isAdmin, userController.getAll);

// GET /api/users/:nim - Detail anggota
router.get('/:nim', verifyToken, userController.getByNim);

// POST /api/users - Tambah anggota (admin)
router.post('/', verifyToken, isAdmin, userController.create);

// PUT /api/users/:nim - Edit anggota (admin)
router.put('/:nim', verifyToken, isAdmin, userController.update);

// PATCH /api/users/:nim/status - Toggle aktif/nonaktif (admin)
router.patch('/:nim/status', verifyToken, isAdmin, userController.toggleStatus);

// PUT /api/users/profile/me - Edit profil sendiri (member & admin)
router.put('/profile/me', verifyToken, userController.updateProfile);

// DELETE /api/users/:nim - Hapus anggota (admin)
router.delete('/:nim', verifyToken, isAdmin, userController.delete);

module.exports = router;
