const express = require('express');
const router = express.Router();
const {createEvent} = require('../controllers/eventController');
const protect = require('../middleware/auth');
const authorize = require('../middleware/authorize');

router.post('/create', protect, authorize('admin'), createEvent);

module.exports = router;