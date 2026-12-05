const {z} = require('zod');

const registerSchemaValidator = z.object({
    username : z.string().trim().toLowerCase().min(2, 'username should be of atleast 2 characters').max(50, 'username should be less then 50 characters'),
    email : z.string().trim().toLowerCase().pipe(z.email('Invalid Email Id')),
    password : z.string().min(8, 'Minimum 8 characters are required for strong password').max(72, 'password should  be less then 72 characters')
});

module.exports = registerSchemaValidator;