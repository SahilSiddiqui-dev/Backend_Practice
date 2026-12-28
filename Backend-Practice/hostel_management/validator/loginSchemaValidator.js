const z = require('zod');

const loginSchemaValidator = z.object({
    email : z.string().email({message : 'Invalid email address'}),
    password : z.string().min(6, {message : 'Password must be at least 6 characters long'})
})

module.exports = loginSchemaValidator;