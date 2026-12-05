const express = require('express');
const route = express.Router();
const {register, login, getMe, refresh} = require('../controllers/authController');
const protect = require('../middleware/auth');
const schemaValidate = require('../middleware/schemaValidator');
const loginSchemaValidate = require('../validator/loginSchemaValidation');
const registerSchemaValidate = require('../validator/registerSchemaValidation');

route.get('/getMe', protect, getMe);
route.get('/refresh', refresh);
route.post('/register', schemaValidate(registerSchemaValidate), register);
route.post('/login', schemaValidate(loginSchemaValidate), login);

module.exports = route;