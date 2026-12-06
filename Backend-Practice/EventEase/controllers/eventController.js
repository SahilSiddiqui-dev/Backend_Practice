const {createEventService} = require('../service/eventServices');

exports.createEvent = asyncHandler(async(req, res) => {
    const {eventName, description, category, eventDate, venue, totalSeats, availableSeats, registrationFee, createdBy} = req.body;

    const event = await createEventService({eventName, description, category, eventDate, venue, totalSeats, availableSeats, registrationFee, createdBy})

    res.status(201).json({
        success : true,
        data : event
    })
})