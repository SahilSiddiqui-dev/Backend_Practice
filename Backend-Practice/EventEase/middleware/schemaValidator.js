const AppError = require('../utils/AppError');

const schemaValidator = (schema) => (req, res, next) => {
   const result = schema.safeParse(req.body);

    if(!result.success){
        const message = result.error.issues.map(err => err.message).join(', ');
        // TODO: Return 400 or 422 here; 401 is for missing or invalid authentication.
        throw new AppError(message, 400);
    }

    req.body = result.data;
    next();

}

module.exports = schemaValidator;