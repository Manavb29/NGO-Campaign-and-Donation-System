const express = require('express');
const router = express.Router();
const {
  createDonation,
  getUserDonations,
  getDonationStatus,
  updateDonationStatus
} = require('../controllers/donationController');
const { protect } = require('../middleware/authMiddleware');
const { validateDonation } = require('../middleware/validationMiddleware');

// All routes require authentication
router.use(protect);

router.post('/', validateDonation, createDonation);
router.get('/my', getUserDonations);
router.get('/:id/status', getDonationStatus);
router.put('/:id/status', updateDonationStatus);

module.exports = router;