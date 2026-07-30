const express = require('express');
const router = express.Router();
const { verifyToken, isAdmin, isMember } = require('../middleware/auth');
const dashboardController = require('../controllers/dashboardController');

// GET /api/dashboard/admin - Admin stats
router.get('/admin', verifyToken, isAdmin, dashboardController.getAdminStats);

// GET /api/dashboard/member - Member stats
router.get('/member', verifyToken, dashboardController.getMemberStats);

module.exports = router;
