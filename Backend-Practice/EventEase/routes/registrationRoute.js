const express = require("express");
const router = express.Router();
const {
    eventRegistraion,
    getMyRegistrations,
    getRegistrationsForEvent,
    cancelRegistration
} = require('../controllers/registrationController');
const protect = require('../middleware/auth');
const authorize = require('../middleware/authorize');
const schemaValidate = require('../middleware/schemaValidator');
const {registrationSchema} = require('../validator/registrationValidation');

router.post('/registration', protect, schemaValidate(registrationSchema), eventRegistraion);
router.get('/registration', protect, getMyRegistrations);
router.get('/registration/event/:eventId', protect, authorize('admin'), getRegistrationsForEvent);
router.patch('/registration/:registrationId/cancel', protect, cancelRegistration);

module.exports = router;