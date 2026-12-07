const {z} = require('zod');

const registrationSchema = z.object({
    eventId: z.string().regex(/^[a-f\d]{24}$/i, 'Event ID must be a valid MongoDB ObjectId'),
    numberOfSeats: z.coerce.number().int().min(1, 'At least one seat must be booked')
}).strict();

module.exports = {registrationSchema};
