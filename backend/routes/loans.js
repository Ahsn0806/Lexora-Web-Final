const express = require('express');
const router = express.Router();
const { verifyToken, isAdmin } = require('../middleware/auth');
const loanController = require('../controllers/loanController');

// GET /api/loans/due-soon - Expiring soon loans (Admin only)
router.get('/due-soon', verifyToken, isAdmin, loanController.getDueSoon);

// GET /api/loans/active - Active loans for logged-in member
router.get('/active', verifyToken, loanController.getActive);

// GET /api/loans - List all loans (Admin only)
router.get('/', verifyToken, isAdmin, loanController.getAll);

// POST /api/loans - Create new borrowing transaction
router.post('/', verifyToken, loanController.create);

// PATCH /api/loans/:id/return - Process returning of a book (Admin or Member)
router.patch('/:id/return', verifyToken, loanController.returnBook);

module.exports = router;
