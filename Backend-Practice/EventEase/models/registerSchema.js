const mongoose = require('mongoose');

const registerSchema = new mongoose.Schema({
    username : {
        type : String,
        required  : [true, 'UserName is required'],
        trim : true,
        lowercase : true,
        minlength : [2, 'Username should be of 2 characters'],
        maxlength : [50, 'Username should be of 50 characters']
    },

    email : {
        type : String,
        required : true,
        trim : true,
        unique : true,
        lowercase : true
    },

    password : {
        type : String,
        required : true,
        select : false,
        minlength : [8, 'password should be of minimum 8 characters'],
        maxlength : [72, 'pasword should be less then then 72 characters']
    },

    role : {
        type : String,
        enum : ['admin', 'user'],
        default : 'user'
    }
})

module.exports = mongoose.model('User', registerSchema);