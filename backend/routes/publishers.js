const express = require('express');
const router = express.Router();
const { verifyToken, isAdmin } = require('../middleware/auth');
const publisherController = require('../controllers/publisherController');

// GET /api/publishers - List all publishers
router.get('/', publisherController.getAll);

// POST /api/publishers - Create publisher (Admin only)
router.post('/', verifyToken, isAdmin, publisherController.create);

// PUT /api/publishers/:id - Edit publisher (Admin only)
router.put('/:id', verifyToken, isAdmin, publisherController.update);

// DELETE /api/publishers/:id - Delete publisher (Admin only)
router.delete('/:id', verifyToken, isAdmin, publisherController.delete);

module.exports = router;
