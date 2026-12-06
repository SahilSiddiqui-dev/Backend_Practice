const express = require('express');
const router = express.Router();
const {createEvent} = require('../controllers/eventController');
const protect = require('../middleware/auth');


router.post('/', protect, authorize('admin'), createEvent);

module.exports = router;