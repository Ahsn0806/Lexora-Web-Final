const express = require('express');
const router = express.Router();
const { verifyToken, isAdmin } = require('../middleware/auth');
const announcementController = require('../controllers/announcementController');

// GET /api/announcements - List all announcements
router.get('/', announcementController.getAll);

// POST /api/announcements - Create announcement (Admin only)
router.post('/', verifyToken, isAdmin, announcementController.create);

// DELETE /api/announcements/:id - Delete announcement (Admin only)
router.delete('/:id', verifyToken, isAdmin, announcementController.delete);

module.exports = router;
