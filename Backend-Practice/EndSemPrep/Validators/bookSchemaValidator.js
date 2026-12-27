const { z } = require('zod');

const categories = [
    'Fiction', 'Science', 'Technology', 'History', 'Biography'
];

const bookSchema = z.object({

    title: z.string().trim().min(2, "Invalid title"),

    author: z.string().trim().min(2, "Invalid author"),

    category: z.enum(categories).default('Fiction'),

    totalCopies: z.number().min(1, "Minimum 1 copy required"),

    availableCopies: z.number().min(0).optional()

});

module.exports = bookSchema;