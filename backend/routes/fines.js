const express = require('express');
const router = express.Router();
const { verifyToken, isAdmin } = require('../middleware/auth');
const fineController = require('../controllers/fineController');

// GET /api/fines/my - Get fines for logged-in member
router.get('/my', verifyToken, fineController.getMyFines);

// GET /api/fines - List all fines (Admin only)
router.get('/', verifyToken, isAdmin, fineController.getAll);

// PATCH /api/fines/:id/pay - Mark fine as paid (Admin only)
router.patch('/:id/pay', verifyToken, isAdmin, fineController.payFine);

module.exports = router;
