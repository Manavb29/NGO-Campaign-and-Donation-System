const express = require('express');
const router = express.Router();
const { getMetrics, getAllRegistrations, getAllDonations } = require('../controllers/adminController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

// All routes require admin authentication
router.use(protect);
router.use(adminOnly);

router.get('/metrics', getMetrics);
router.get('/registrations', getAllRegistrations);
router.get('/donations', getAllDonations);

module.exports = router;