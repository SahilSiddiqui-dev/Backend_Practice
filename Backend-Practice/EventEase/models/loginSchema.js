const mongoose = require('mongoose');

const loginSchema = new mongoose.Schema({
    email : {
        type : String,
        required : true,
        trim : true,
        lowercase : true,
        unique : true
    },

    password : {
        type : String,
        required : true,
        select : false,
        min : [8, 'password should be of minimum 8 characters'],
        max : [72, 'pasword should be less then then 72 characters']
    }
})

module.exports = mongoose.model('Login', loginSchema);