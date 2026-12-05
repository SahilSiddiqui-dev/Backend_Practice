// const AppError = require('../utils/AppError');

// const authorize = (...roles) => (req, res, next) => {
//     const {userRole} = req.headers;

//     if(!userRole || !roles.includes(userRole)) {
//         throw new AppError('You are not authorize to perform this action');
//     }

//     next();

// }

// module.exports = authorize;