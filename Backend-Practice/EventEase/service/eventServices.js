const AppError = require('../utils/AppError');
const Event = require('../models/eventSchema');
const asyncHandler = require('../utils/asyncHandler');

exports.createEventService = asyncHandler(async({eventName, description, category, eventDate, venue, totalSeats, availableSeats, registrationFee, createdBy}) => {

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

        const event = await Event.create({
            eventName,
            description,
            category,
            eventDate,
            venue,
            totalSeats,
            availableSeats,
            registrationFee,
            createdBy
        })

        return event;
});


exports.retrieveService = asyncHandler(async({page, limit, search}) => {
    
})

