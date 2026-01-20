const express = require('express');
const router = express.Router();
const { 
  createRegistration, 
  getUserRegistrations, 
  getRegistrationById 
} = require('../controllers/registrationController');
const { protect } = require('../middleware/authMiddleware');
const { validateRegistration } = require('../middleware/validationMiddleware');

// All routes require authentication
router.use(protect);

router.post('/', validateRegistration, createRegistration);
router.get('/my', getUserRegistrations);
router.get('/:id', getRegistrationById);

module.exports = router;