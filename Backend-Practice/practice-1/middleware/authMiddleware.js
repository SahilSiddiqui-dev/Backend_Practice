const jwt = require('jsonwebtoken');
const asynHandler = require('../utils/asyncHandler');
const User = require('../models/user');
const AppError = require('../utils/AppError');

const protect  = asynHandler(async(req, res, next) => {
    let payload;
    const authorization = req.headers.authorization;

    if(!authorization || !authorization.startsWith('Bearer ')) {
        throw new AppError('Invalid Authorization', 401);
    }

    const token = authorization.split(' ')[1];

    if(!token) {
        throw new AppError('Invalid Authorization', 401);
    }

    try {
        payload = jwt.verify(token, process.env.JWT_SECRET);
    }
    catch {
        throw new AppError('Invalid Token', 401);
    }

    const user_Id = payload._id;

    const user = await User.findById(user_Id);

    if(!user) {
        throw new AppError('User not found', 404);
    }

    req.user = user;
    next();
});

module.exports = protect;