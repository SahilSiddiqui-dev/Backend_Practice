const jwt = require('jsonwebtoken');
const User = require('../models/registerSchema');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');

const protect = asyncHandler(async (req, res, next) => {
    const {authorization} = req.headers;

    if(!authorization) {
        throw new AppError('Invalid Authorization', 401);
    }

    const [scheme, token] = authorization.trim().split(/\s+/, 2);

    if(scheme.toLowerCase() !== 'bearer' || !token) {
        throw new AppError('Invalid Authorization', 401);
    }

    let payload;

    try {
        payload = jwt.verify(token, process.env.AccessTokenCode);
    }
    catch {
        throw new AppError('Invalid Token', 401);
    }

    const userID = payload.id;
    const user = await User.findById(userID);

    if(!user) {
        throw new AppError('Invalid Token', 401);
    }

    req.user = user;
    next();
});

module.exports = protect;