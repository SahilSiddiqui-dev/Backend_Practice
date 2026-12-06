const express = require('express');
const route = express.Router();
const {register, login, getMe, refresh, loggedOut} = require('../controllers/authController');
const protect = require('../middleware/auth');
const {loginLimiter} = require('../middleware/rateLimiter');
const schemaValidate = require('../middleware/schemaValidator');
const loginSchemaValidate = require('../validator/loginSchemaValidation');
const registerSchemaValidate = require('../validator/registerSchemaValidation');

route.get('/getMe', protect, getMe);
route.get('/refresh', refresh);
route.post('/login', loginLimiter, schemaValidate(loginSchemaValidate), login);
route.get('/logout', loggedOut);
route.post('/register', schemaValidate(registerSchemaValidate), register);


module.exports = route;