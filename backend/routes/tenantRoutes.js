const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const {
  getFavorites,
  getRecommended,
  getAvailableProperties,
} = require('../controllers/tenantController');

const router = express.Router();

// All tenant routes require authentication and tenant role (checked in controller)
router.get('/favorites', protect, getFavorites);
router.get('/recommended', protect, getRecommended);
router.get('/properties', protect, getAvailableProperties);

module.exports = router;