const mongoose = require('mongoose');

const registrationSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'User is required']
    },
    eventId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Event',
        required: [true, 'Event is required']
    },
    numberOfSeats: {
        type: Number,
        required: [true, 'Number of seats is required'],
        min: [1, 'At least one seat must be booked'],
        validate: {
            validator: Number.isInteger,
            message: 'Number of seats must be a whole number'
        }
    },
    totalAmount: {
        type: Number,
        required: [true, 'Total amount is required'],
        min: [0, 'Total amount cannot be negative']
    },
    registrationDate: {
        type: Date,
        default: Date.now
    },
    registrationStatus: {
        type: String,
        enum: ['Confirmed', 'Cancelled'],
        default: 'Confirmed'
    }
});

registrationSchema.index(
    {userId: 1, eventId: 1},
    {
        unique: true,
        partialFilterExpression: {registrationStatus: 'Confirmed'},
        name: 'confirmed_registration_per_user_event'
    }
);

module.exports = mongoose.model('Registration', registrationSchema);
