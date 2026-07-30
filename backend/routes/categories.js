const express = require('express');
const router = express.Router();
const { verifyToken, isAdmin } = require('../middleware/auth');
const categoryController = require('../controllers/categoryController');

// GET /api/categories - List all categories
router.get('/', categoryController.getAll);

// POST /api/categories - Create category (Admin only)
router.post('/', verifyToken, isAdmin, categoryController.create);

// PUT /api/categories/:id - Edit category (Admin only)
router.put('/:id', verifyToken, isAdmin, categoryController.update);

// DELETE /api/categories/:id - Delete category (Admin only)
router.delete('/:id', verifyToken, isAdmin, categoryController.delete);

module.exports = router;
