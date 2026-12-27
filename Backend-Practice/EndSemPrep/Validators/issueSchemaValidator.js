const {z} = require('zod');

const issueSchemaValidator = z.object({
    book : z.string().refine((id) => mongoose.isObjectIdOrHexString(id), {
        message : 'Please provide valid book id'
    }),
    memberId : z.string().regex(/^LIB\d{4}$/),
    memberName : z.string().min(1),
    dueDate : z.coerce.date()
})

module.exports = issueSchemaValidator;