const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const {
  getOwnerProperties,
  createProperty,
  updateProperty,
  deleteProperty,
} = require('../controllers/ownerController');

const router = express.Router();

// All owner routes require authentication and owner role (checked in controller)
router.get('/properties', protect, getOwnerProperties);
router.post('/properties', protect, createProperty);
router.put('/properties/:id', protect, updateProperty);
router.delete('/properties/:id', protect, deleteProperty);

module.exports = router;