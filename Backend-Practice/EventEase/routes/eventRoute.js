const express = require('express');
const router = express.Router();
const {
    createEvent,
    getAllUpcommingEvents,
    getEventById,
    updateEvent,
    deleteEvent
} = require('../controllers/eventController');
const protect = require('../middleware/auth');
const authorize = require('../middleware/authorize');
const schemaValidate = require('../middleware/schemaValidator');
const {createEventSchema, updateEventSchema} = require('../validator/eventValidation');

router.post('/create', protect, authorize('admin'), schemaValidate(createEventSchema), createEvent);
router.get('/all', getAllUpcommingEvents);
router.get('/:id', getEventById);
router.put('/:id', protect, authorize('admin'), schemaValidate(updateEventSchema), updateEvent);
router.delete('/:id', protect, authorize('admin'), deleteEvent);

module.exports = router;