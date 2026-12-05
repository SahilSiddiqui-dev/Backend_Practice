const {z} = require('zod');

const loginSchemaValidator = z.object({
    email : z.string().trim().toLowerCase().pipe(z.email('Invalid Email Id')),
    password : z.string().min(8, 'Minimum 8 characters are required for strong password').max(72, 'password should  be less then 72 characters')
})

module.exports = loginSchemaValidator;