const AppError = require('../utils/AppError');
const Event = require('../models/eventSchema');
const asyncHandler = require('../utils/asyncHandler');
const mongoose = require('mongoose');

exports.createEventService = asyncHandler(async({eventName, description, category, eventDate, venue, totalSeats, registrationFee, createdBy}) => {

        const eventExists = await Event.findOne({
                                        $and : [
                                                {eventName : eventName},
                                                {eventDate : eventDate},
                                                {venue : venue}
                                                ]
                                            })
        if(eventExists) {
            throw new AppError('Event already exists', 409);
        }

        // The schema initializes availableSeats from totalSeats; clients cannot choose it.
        const event = await Event.create({
            eventName,
            description,
            category,
            eventDate,
            venue,
            totalSeats,
            registrationFee,
            createdBy
        })

        return event;
});


exports.retrieveService = asyncHandler(async({page, limit, search, category}) => {
    if((page !== undefined && typeof page !== 'string') ||
       (limit !== undefined && typeof limit !== 'string')) {
        throw new AppError('Page and limit must be single values', 400);
    }

    const pageNumber = page === undefined ? 1 : Number(page);
    const requestedLimit = limit === undefined ? 10 : Number(limit);

    if(!Number.isInteger(pageNumber) || pageNumber < 1) {
        throw new AppError('Page must be a positive integer', 400);
    }

    if(!Number.isInteger(requestedLimit) || requestedLimit < 1) {
        throw new AppError('Limit must be a positive integer', 400);
    }

    const limitNumber = Math.min(requestedLimit, 50);
    const skip = (pageNumber - 1) * limitNumber;
    const filter = { eventDate: { $gte: new Date() } };

    if(category !== undefined && typeof category !== 'string') {
        throw new AppError('Category must be a single value', 400);
    }

    if(category !== undefined && category !== '') {
        const categories = Event.schema.path('category').enumValues;
        if(!categories.includes(category)) {
            throw new AppError('Invalid event category', 400);
        }
        filter.category = category;
    }

    if(search !== undefined && typeof search !== 'string') {
        throw new AppError('Search must be a single value', 400);
    }

    if(search !== undefined && search.trim() !== '') {
        if(search.length > 100) {
            throw new AppError('Search cannot exceed 100 characters', 400);
        }

        // Escape regex operators so search text is treated as literal user input.
        const escapedSearch = search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        filter.eventName = { $regex: escapedSearch, $options: 'i' };
    }

    // Apply the same filter to results and count so pagination metadata matches.
    const [events, totalEvents] = await Promise.all([
        Event.find(filter)
            .sort({ eventDate: 1 })
            .skip(skip)
            .limit(limitNumber)
            .populate('createdBy', 'username email'),
        Event.countDocuments(filter)
    ]);

    return {
        events,
        metadata: {
            page: pageNumber,
            limit: limitNumber,
            totalEvents,
            totalPages: Math.ceil(totalEvents / limitNumber)
        }
    };
});

exports.eventByIdService = asyncHandler(async({id}) => {

    if(!mongoose.isValidObjectId(id)) {
        throw new AppError('Provide a valid id', 400);
    }

    const event = await Event.findById(id);

    if(!event) {
        throw new AppError('Event does not exists', 404)
    }

    await event.populate('createdBy', 'username email');
    return event;
})


exports.eventUpdateService = asyncHandler(async({id, updates}) => {

    if(!mongoose.isValidObjectId(id)) {
        throw new AppError('Provide a valid id', 400);
    }

    if(!updates || typeof updates !== 'object' || Array.isArray(updates)) {
        throw new AppError('Provide event fields to update', 400);
    }

    // Whitelist fields so clients cannot change ownership or booking-managed seats.
    const editableFields = [
        'eventName',
        'description',
        'category',
        'eventDate',
        'venue',
        'totalSeats',
        'registrationFee'
    ];
    const changes = {};

    for(const field of editableFields) {
        if(updates[field] !== undefined) {
            changes[field] = updates[field];
        }
    }

    if(Object.keys(changes).length === 0) {
        throw new AppError('No editable event fields provided', 400);
    }

    const event = await Event.findById(id);

    if(!event) {
        throw new AppError('Event does not exists', 404)
    }

    if(changes.totalSeats !== undefined) {
        const newTotalSeats = Number(changes.totalSeats);
        // Keep the number of already-booked seats unchanged when capacity changes.
        const bookedSeats = event.totalSeats - event.availableSeats;

        if(!Number.isFinite(newTotalSeats) || newTotalSeats < 1) {
            throw new AppError('Total seats must be a positive number', 400);
        }

        if(newTotalSeats < bookedSeats) {
            throw new AppError('Total seats cannot be less than seats already booked', 409);
        }

        event.totalSeats = newTotalSeats;
        event.availableSeats = newTotalSeats - bookedSeats;
        delete changes.totalSeats;
    }

    for(const field of Object.keys(changes)) {
        event[field] = changes[field];
    }

    await event.save();
    await event.populate('createdBy', 'username email');

    return event;
})

exports.eventDeleteService = asyncHandler(async({id}) => {
    if(!mongoose.isValidObjectId(id)) {
        throw new AppError('Provide a valid id', 400);
    }

    const event = await Event.findByIdAndDelete(id);

    if(!event) {
        throw new AppError('Event does not exist', 404);
    }

    return event;
});

