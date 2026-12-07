const express = require("express");
const router = express.Router();
const {
    eventRegistraion,
    getMyRegistrations
} = require('../controllers/registrationController');
const protect = require('../middleware/auth');
const schemaValidate = require('../middleware/schemaValidator');
const {registrationSchema} = require('../validator/registrationValidation');

router.post('/registration', protect, schemaValidate(registrationSchema), eventRegistraion);
router.get('/registration', protect, getMyRegistrations);

module.exports = router;