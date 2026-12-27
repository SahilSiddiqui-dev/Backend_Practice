const mongoose = require('mongoose');

const categories = ['Fiction' , 'Science', 'Technology' , 'History', 'Biography'];

const bookSchema = new mongoose.Schema({
    title : {
        type : String,
        required : [true, 'title is required'],
        trim : true,
        minlength : [2, 'title should of at least 2 characters']
    },

    author : {
        type : String,
        required : [true, 'author name is required'],
        trim : true,
        minlength : [2, 'author name should of at least 2 characters']
    },

    category : {
        type : String,
        required : true,
        enum : categories,
        default : 'Fiction'
    },

    totalCopies : {
        type : Number,
        required : [true, 'totalCopies count is required'],
        min : [1, "totalCopies can\'t be zero!"]
    },

    availableCopies : {
        type : Number,
        min : [0, 'avaiableCopies can\'t be negative'],
        default : function () {
            return this.totalCopies;
        }
    },

},
    {timestamps : true}
)

module.exports = mongoose.model('Book', bookSchema);