const rateLimiter = require('express-rate-limit');
const AppError = require('../utils/appError');

const loginLimiter = rateLimiter({
    windowMs : 60*1000, // 1 minute
    max: 5,
   standardHeaders: true,
   legacyHeaders: false,
   handler : (req, res, next) => {
    next(new AppError('Too many login attempts from this IP, please try again after a minute', 429))
   }
})

const apiLimiter = rateLimiter({
    windowMs : 60*1000, // 1 minute
    max: 100,
    standardHeaders: true,
    legacyHeaders: false,
    handler : (req, res, next) => {
        next(new AppError('Too many requests from this IP, please try again after a minute', 429))
    }
})

module.exports = { loginLimiter, apiLimiter };