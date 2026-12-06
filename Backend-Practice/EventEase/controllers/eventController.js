const asyncHandler = require('../utils/asyncHandler');
const {
    createEventService,
    retrieveService,
    eventByIdService,
    eventUpdateService,
    eventDeleteService
} = require('../service/eventServices');

exports.createEvent = asyncHandler(async(req, res) => {
    const {eventName, description, category, eventDate, venue, totalSeats, registrationFee} = req.body;

    const event = await createEventService({
        eventName,
        description,
        category,
        eventDate,
        venue,
        totalSeats,
        registrationFee,
        createdBy: req.user.id
    });

    await event.populate('createdBy', 'username email');

    res.status(201).json({
        success : true,
        data : event
    })
});
 
exports.getAllUpcommingEvents = asyncHandler(async(req, res) => {
    const {page, limit, search, category} = req.query;
    
    const eventData = await retrieveService({page, limit, search, category});

    res.status(200).json({
        success : true,
        data : eventData.events,
        metadata : eventData.metadata
    })
})

exports.getEventById = asyncHandler(async(req, res) => {
    const {id} = req.params;

    const event = await eventByIdService({id});

    res.status(200).json({
        success : true,
        data : event
    })
})

exports.updateEvent = asyncHandler(async(req, res) => {
    const {id} = req.params;

    const event = await eventUpdateService({id, updates: req.body});

    res.status(200).json({
        success : true,
        data : event
    })
})

exports.deleteEvent = asyncHandler(async(req, res) => {
    const {id} = req.params;
    const event = await eventDeleteService({id});

    res.status(200).json({
        success: true,
        message: 'Event deleted successfully',
        data: event
    });
});
