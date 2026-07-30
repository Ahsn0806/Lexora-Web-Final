const express = require('express');
const router = express.Router();
const { verifyToken, isAdmin } = require('../middleware/auth');
const authorController = require('../controllers/authorController');

// GET /api/authors - List all authors
router.get('/', authorController.getAll);

// POST /api/authors - Create author (Admin only)
router.post('/', verifyToken, isAdmin, authorController.create);

// PUT /api/authors/:id - Edit author (Admin only)
router.put('/:id', verifyToken, isAdmin, authorController.update);

// DELETE /api/authors/:id - Delete author (Admin only)
router.delete('/:id', verifyToken, isAdmin, authorController.delete);

module.exports = router;
