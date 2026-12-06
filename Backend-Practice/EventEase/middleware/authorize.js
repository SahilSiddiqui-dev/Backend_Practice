// TODO: Implement role checks using req.user.role after protect; never trust a role from request headers.
const AppError = require('../utils/AppError');

const authorize = (...roles) => (req, res, next) => {
    const {userRole} = req.user.role;

    if(!userRole || !roles.includes(userRole)) {
        throw new AppError('You are not authorize to perform this action');
    }

    next();

}

module.exports = authorize;