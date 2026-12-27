const AppError = require('../utils/appError');
const Book = require('../models/bookSchema');

exports.addBookService = async({title, author, category, totalCopies}) => {
    const bookExists = await Book.findOne({title, author});

    if(bookExists){
        throw new AppError('Book already Exists', 409);
    }

    const book = await Book.create({
        title : title,
        author : author,
        category : category,
        totalCopies : totalCopies
    });

    return book;

}




exports.getAllBookService = async({limit, page, category, search}) => {
    const pageNumber = page === undefined ? 1 : Number(page);
    const limitNumber = limit === undefined ? 10 : Number(limit);

    limit = limitNumber > 50 ? 50 : limitNumber;

    const skip = (pageNumber - 1) * limit;

    const filter = {availableCopies : {$gte : 1}};

    if(category) {
        filter.category = category;
    }

    if(search) {
        filter.$or = [
            {category : {$regex : search, $options : 'i'}},
            {title : {$regex : search, $options : 'i'}},
            {author : {$regex : search, $options : 'i'}}
        ]
    }

    const books = await Book.find(filter).skip(skip).limit(limit);
    const totalBooks = await Book.countDocuments(filter);
    const totalPages = Math.ceil(totalBooks / limit);

    const result = {
        data : books,
        metadata : {
            totalBooks : totalBooks,
            totalPages : totalPages,
            currentPage : pageNumber,
            limit : limit
        }
    }
    return result;
}
