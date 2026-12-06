const express = require('express');
const router = express.Router();
const protect = require('../middleware/auth');
const {loginLimiter} = require('../middleware/rateLimiter');
const schemaValidate = require('../middleware/schemaValidator');
const loginSchemaValidate = require('../validator/loginSchemaValidation');
const registerSchemaValidate = require('../validator/registerSchemaValidation');
const {register, login, getMe, refresh, loggedOut} = require('../controllers/authController');

router.get('/refresh', refresh);
router.get('/logout', loggedOut);
router.get('/getme', protect, getMe);
router.post('/register', schemaValidate(registerSchemaValidate), register);
router.post('/login', loginLimiter, schemaValidate(loginSchemaValidate), login);


module.exports = router;