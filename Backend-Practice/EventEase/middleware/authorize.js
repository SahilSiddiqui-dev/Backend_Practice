const AppError = require('../utils/AppError');

const authorize = (...roles) => (req, res, next) => {
    const {role} = req.user;

    if(!role || !roles.includes(role)) {
        throw new AppError('You are not authorized to perform this action', 403);
    }

    next();

}

module.exports = authorize;