const express = require('express');
const router = express.Router();
const validator = require('../middlewares/validator');
const protect = require('../middlewares/auth');
const {registerUser, loginUser, getMe, refresh, logout} = require('../controllers/userController');
const userSchemaValidator = require('../validator/userSchemaValidator');
const loginSchemaValidator = require('../validator/loginSchemaValidator');

router.post('/register', validator(userSchemaValidator), registerUser);
router.post('/login', validator(loginSchemaValidator), loginUser);
router.get('/me', protect, getMe);
router.get('/refresh', refresh);
router.get('/logout', logout)
module.exports = router;