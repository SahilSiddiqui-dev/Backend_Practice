const AppError = require('../utils/AppError');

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

        const event = await event.create({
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

