const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({

    name : {
        type : String,
        required : [true, 'Name is required !'],
        trim : true,
        minlength : [2, 'Name should of be 2 characters'],
        maxlength :[50, 'Name should not exceed 50 characters'],
    },

    email : {
        type : String,
        required : [true, 'Email id is required !'],
        trim : true,
        lowercase : true
    },

    password : {
        type : String,
        required : [true, 'Password is required'],
        minlength : [8, 'Password should be at least of 8 characters'],
        maxlength : [72, 'Password should be less then 72 characters'],
        select : false
    },
    
    branch : {
        type : String,
        enum : ['CSE', 'CS', 'IT', 'CSIT', 'EEE'],
        default : 'CSE'
    },

    role : {
        type : String,
        enum : ['student', 'admin', 'warden'],
        default : 'student'
    },

    hostelBlock : {
        type : String,
        trim : true
    }
},
    {timestamps : true}
)

module.exports = mongoose.model('User', userSchema);