const express = require('express');
const { sendContactEmail, getAllContacts } = require('../controllers/contactController');
const { contactLimiter } = require('../controllers/contactController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// Public route for contact form with rate limiting
router.post('/', contactLimiter, sendContactEmail);

// Admin route to get all contact messages
router.get('/', protect, getAllContacts);

module.exports = router;