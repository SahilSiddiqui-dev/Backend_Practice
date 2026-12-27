const asyncHandler = require("../utils/asyncHandler");

exports.createIssue = asyncHandler(async(req, res) => {
    const {book, memberId, memberName, dueDate} = req.body;

    const issue = await createIssueService({book, memberId, memberName, dueDate});

    res.status(201).json({
        success : true,
        message : 'Issue has been created',
        data : issue
    })
})