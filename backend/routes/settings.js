const express = require('express');
const router = express.Router();
const { verifyToken, isAdmin } = require('../middleware/auth');
const settingsController = require('../controllers/settingsController');

// GET /api/settings - Get settings (all users)
router.get('/', verifyToken, settingsController.getSettings);

// PUT /api/settings - Update settings (Admin only)
router.put('/', verifyToken, isAdmin, settingsController.updateSettings);

module.exports = router;
