const express = require('express');
const router = express.Router();
const { verifyToken, isAdmin } = require('../middleware/auth');
const bookController = require('../controllers/bookController');

// GET /api/books - List all books
router.get('/', bookController.getAll);

// GET /api/books/popular - Popular books
router.get('/popular', bookController.getPopular);

// GET /api/books/:id - Detail book
router.get('/:id', bookController.getById);

// POST /api/books - Tambah buku (admin)
router.post('/', verifyToken, isAdmin, bookController.create);

// PUT /api/books/:id - Edit buku (admin)
router.put('/:id', verifyToken, isAdmin, bookController.update);

// DELETE /api/books/:id - Hapus buku (admin)
router.delete('/:id', verifyToken, isAdmin, bookController.delete);

module.exports = router;
