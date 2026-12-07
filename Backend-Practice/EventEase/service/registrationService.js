const mongoose = require('mongoose');
const AppError = require('../utils/AppError');
const Event = require('../models/eventSchema');
const Registration = require('../models/registrationSchema');

exports.eventRegistrationService = async ({userId, eventId, numberOfSeats}) => {
    const session = await mongoose.startSession();
    let registrationId;

    try {
        await session.withTransaction(async () => {
            const existingRegistration = await Registration.findOne({
                userId,
                eventId,
                registrationStatus: 'Confirmed'
            }).session(session);

            if (existingRegistration) {
                throw new AppError('You have already registered for this event', 409);
            }

            const now = new Date();
            const event = await Event.findById(eventId).session(session);

            if (!event) {
                throw new AppError('Event does not exist', 404);
            }

            if (event.eventDate <= now) {
                throw new AppError('This event has already ended', 409);
            }

            const updatedEvent = await Event.findOneAndUpdate(
                {
                    _id: eventId,
                    eventDate: {$gt: now},
                    availableSeats: {$gte: numberOfSeats}
                },
                {$inc: {availableSeats: -numberOfSeats}},
                {session, returnDocument: 'after'}
            );

            if (!updatedEvent) {
                throw new AppError('Not enough seats available', 409);
            }

            const [registration] = await Registration.create([{
                userId,
                eventId,
                numberOfSeats,
                totalAmount: numberOfSeats * updatedEvent.registrationFee,
                registrationStatus: 'Confirmed'
            }], {session});

            registrationId = registration._id;
        });
    } catch (error) {
        if (error && error.code === 11000) {
            throw new AppError('You have already registered for this event', 409);
        }

        throw error;
    } finally {
        await session.endSession();
    }

    const registration = await Registration.findById(registrationId).populate([
        {path: 'userId', select: 'username email'},
        {path: 'eventId', select: 'eventName eventDate'}
    ]);

    if (!registration) {
        throw new AppError('Registration could not be retrieved after creation', 500);
    }

    return registration;
};

exports.getUserRegistrationsService = async ({userId}) => {
    return Registration.find({userId})
        .sort({registrationDate: -1})
        .populate('eventId', 'eventName eventDate venue category registrationFee');
};



