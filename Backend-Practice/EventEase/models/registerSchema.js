const mongoose = require('mongoose');

const registerSchema = new mongoose.Schema({
    username : {
        type : String,
        required  : [true, 'UserName is required'],
        trim : true,
        lowercase : true,
        min : [2, 'Username should be of 2 characters'],
        max : [50, 'Username should be of 50 characters']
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
        min : [8, 'password should be of minimum 8 characters'],
        max : [72, 'pasword should be less then then 72 characters']
    },

    role : {
        type : String,
        enum : ['admin', 'user'],
        default : 'user'
    }
})

module.exports = mongoose.model('User', registerSchema);