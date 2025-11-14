const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const {
  getAllUsers,
  updateUserRole,
  deleteUser,
  getOverview,
  getAllProperties,
  updatePropertyStatus,
} = require('../controllers/adminController');

const router = express.Router();

// All admin routes require authentication and admin role (checked in controller)
router.get('/users', protect, getAllUsers);
router.put('/user/:id', protect, updateUserRole);
router.delete('/user/:id', protect, deleteUser);
router.get('/overview', protect, getOverview);
router.get('/properties', protect, getAllProperties);
router.put('/property/:id/status', protect, updatePropertyStatus);

module.exports = router;