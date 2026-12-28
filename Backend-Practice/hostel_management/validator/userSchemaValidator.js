const {z} = require('zod');

const userSchemaValidator = z.object({
    name : z.string().trim().lowercase().min(2, 'name should be of atleast 2 characters').max(50, 'name should be within 50 characters'),
    email : z.string().trim().lowercase().pipe(z.email('Invalid Email Address')),
    password : z.string().min(8, 'password must be of 8 characters').max(72, 'password should be within 72 characters'),
    branch : z.enum(['CSE', 'CS', 'IT', 'CSIT', 'EEE']).default('CSE'),
    hostelBlock : z.string().trim()
})

module.exports = userSchemaValidator;