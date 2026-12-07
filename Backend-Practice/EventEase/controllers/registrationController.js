const {
    eventRegistrationService,
    getUserRegistrationsService
} = require('../service/registrationService');
const asyncHandler = require('../utils/asyncHandler'); 

exports.eventRegistraion = asyncHandler(async(req, res) => {
    const {eventId, numberOfSeats} = req.body;
    const userId = req.user._id;

    const registrationDetails = await eventRegistrationService({userId, eventId, numberOfSeats});

    res.status(200).json({
        success : true,
        data : registrationDetails
    })
})

exports.getMyRegistrations = asyncHandler(async(req, res) => {
    const registrations = await getUserRegistrationsService({userId: req.user._id});

    res.status(200).json({
        success: true,
        data: registrations
    });
});
