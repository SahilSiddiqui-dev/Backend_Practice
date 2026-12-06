const {z} = require('zod');

const categories = [
    'Technology',
    'Entertainment',
    'Sports',
    'Education',
    'Business',
    'Arts & Culture',
    'Health & Wellness',
    'Other'
];

const eventFields = {
    eventName: z.string().trim().min(1, 'Event name is required').max(120),
    description: z.string().trim().min(1, 'Description is required'),
    category: z.enum(categories),
    eventDate: z.coerce.date().refine(date => date > new Date(), {
        message: 'Event date must be in the future'
    }),
    venue: z.string().trim().min(1, 'Venue is required'),
    totalSeats: z.coerce.number().int().min(1, 'Total seats must be at least 1'),
    registrationFee: z.coerce.number().min(0, 'Registration fee cannot be negative').optional()
};

const createEventSchema = z.object(eventFields).strict();

// Partial updates allow only editable event details; capacity and ownership stay server-managed.
const updateEventSchema = z.object(eventFields).partial().strict().refine(
    updates => Object.keys(updates).length > 0,
    { message: 'Provide at least one event field to update' }
);

module.exports = { createEventSchema, updateEventSchema };
