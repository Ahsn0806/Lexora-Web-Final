const express = require('express');
const router = express.Router();
const { verifyToken, isAdmin } = require('../middleware/auth');
const reservationController = require('../controllers/reservationController');

// GET /api/reservations/my - My reservations (Member)
router.get('/my', verifyToken, reservationController.getMyReservations);

// GET /api/reservations - List all reservations (Admin only)
router.get('/', verifyToken, isAdmin, reservationController.getAll);

// POST /api/reservations - Reserve a book
router.post('/', verifyToken, reservationController.create);

// PATCH /api/reservations/:id/status - Update reservation status (Admin only)
router.patch('/:id/status', verifyToken, isAdmin, reservationController.updateStatus);

module.exports = router;
