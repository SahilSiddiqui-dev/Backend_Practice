const AppError = require('../utils/AppError');
const Issue = require('../models/issueSchema');
const Book = require('../models/bookSchema');

const mongoose = require('mongoose');

exports.createIssueService = async({book, memberId, memberName, dueDate}) => {

    const book = await Book.findOne({_id : book});

    if(!book) {
        throw new AppError('Book not found', 404);
    }

    if(book.availableCopies < 1) {
        throw new AppError('No available copies', 409);
    }

    const issueExists = await Issue.findOne({$and : [
                                        {book : book},
                                        {memberId : memberId}
                                    ]});
    

    if(issueExists) {
        
    }
    
}