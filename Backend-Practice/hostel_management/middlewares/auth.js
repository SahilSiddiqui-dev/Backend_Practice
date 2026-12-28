const AppError = require('../utils/appError');
const User = require('../models/userSchema');
const jwt = require('jsonwebtoken');
const asyncHandler = require('../utils/asyncHandler'); 

const protect = asyncHandler(async(req, res, next) => {
    let payload;

    const authHeader = req.headers.authorization;

    if(!authHeader || !authHeader.startsWith('Bearer ')) {
        throw new AppError('Please sign in!!', 401);
    }

    const token = authHeader.split(' ')[1];

    if(!token) {
        throw new AppError('Invalid token', 401);
    }

    try {
        payload = jwt.verify(token, process.env.JWT_SECRET);
    }
    catch {
        throw new AppError('Token expired', 401);
    }

    const user = await User.findById(payload._id);

    if(!user) {
        throw new AppError('User not found', 401);
    }

    req.user = user;
    next();
})

module.exports = protect;