const express = require('express');
const route = express.Router();
const protect = require('../middleware/auth');
const {loginLimiter} = require('../middleware/rateLimiter');
const schemaValidate = require('../middleware/schemaValidator');
const loginSchemaValidate = require('../validator/loginSchemaValidation');
const registerSchemaValidate = require('../validator/registerSchemaValidation');
const {register, login, getMe, refresh, loggedOut} = require('../controllers/authController');

route.get('/refresh', refresh);
route.get('/logout', loggedOut);
route.get('/getme', protect, getMe);
route.post('/register', schemaValidate(registerSchemaValidate), register);
route.post('/login', loginLimiter, schemaValidate(loginSchemaValidate), login);


module.exports = route;