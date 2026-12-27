const mongoose = require('mongoose');

const issueSchema = new mongoose.Schema({
    book : {
        type : mongoose.Schema.Types.ObjectId,
        required : [true, 'Book id is required'],
        ref : 'Book'
    },

    memberId : {
        type : String,
        required : [true, 'member id is required'],
        match : [/^LIB\d{4}$/, "member id must start with LIB and 4 digits e.g. LIB0001"]
    },

    memberName : {
        type : String,
        required : true,
        trim : true
    },

    dueDate : {
        type : Date,
        required : [true, 'Date is required']
    },

    returnDate : {
        type : Date
    },

    status : {
        type : String,
        enum : ["issued","returned"],
        default : "issued"
    },

    fine : {
        type : Number,
        default : 0
    },
},
    {timestamps : true}
)

module.exports = mongoose.model('Issue', issueSchema);