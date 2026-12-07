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

exports.getEventRegistrationsService = async ({eventId}) => {
    if (!mongoose.isValidObjectId(eventId)) {
        throw new AppError('Provide a valid event id', 400);
    }

    const event = await Event.findById(eventId).select('_id');

    if (!event) {
        throw new AppError('Event does not exist', 404);
    }

    return Registration.find({eventId})
        .sort({registrationDate: -1})
        .populate('userId', 'username email')
        .populate('eventId', 'eventName eventDate');
};

exports.cancelRegistrationService = async ({registrationId, userId}) => {
    
    if (!mongoose.isValidObjectId(registrationId)) {
        throw new AppError('Provide a valid registration id', 400);
    }

    const session = await mongoose.startSession();
    let cancelledRegistrationId;

    try {
        await session.withTransaction(async () => {
            const registration = await Registration.findOne({
                _id: registrationId,
                userId
            }).session(session);

            if (!registration) {
                throw new AppError('Registration does not exist', 404);
            }

            if (registration.registrationStatus === 'Cancelled') {
                throw new AppError('Registration is already cancelled', 409);
            }

            const event = await Event.findById(registration.eventId).session(session);

            if (!event) {
                throw new AppError('Event does not exist', 404);
            }

            if (event.eventDate <= new Date()) {
                throw new AppError('Cannot cancel a registration after the event has started', 409);
            }

            const cancelledRegistration = await Registration.findOneAndUpdate(
                {
                    _id: registrationId,
                    userId,
                    registrationStatus: 'Confirmed'
                },
                {$set: {registrationStatus: 'Cancelled'}},
                {session, returnDocument: 'after'}
            );

            if (!cancelledRegistration) {
                throw new AppError('Registration is no longer active', 409);
            }

            const updatedEvent = await Event.findByIdAndUpdate(
                registration.eventId,
                {$inc: {availableSeats: registration.numberOfSeats}},
                {session}
            );

            if (!updatedEvent) {
                throw new AppError('Event does not exist', 404);
            }

            cancelledRegistrationId = cancelledRegistration._id;
        });
    } finally {
        await session.endSession();
    }

    const registration = await Registration.findById(cancelledRegistrationId).populate([
        {path: 'userId', select: 'username email'},
        {path: 'eventId', select: 'eventName eventDate'}
    ]);

    if (!registration) {
        throw new AppError('Cancelled registration could not be retrieved', 500);
    }

    return registration;
};

