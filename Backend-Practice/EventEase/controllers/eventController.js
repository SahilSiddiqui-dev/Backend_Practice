const asyncHandler = require('../utils/asyncHandler');
const {createEventService} = require('../service/eventServices');

exports.createEvent = asyncHandler(async(req, res) => {
    const {eventName, description, category, eventDate, venue, totalSeats, availableSeats, registrationFee} = req.body;

    const event = await createEventService({eventName, description, category, eventDate, venue, totalSeats, availableSeats, registrationFee, createdBy: req.user.id});

    await event.populate('createdBy', 'username email');

    res.status(201).json({
        success : true,
        data : event
    })
})