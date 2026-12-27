const asyncHandler = require('../utils/asyncHandler');

const {
    addBookService,
    getAllBookService
} = require('../services/bookServices');


exports.addBook = asyncHandler(async (req, res) => {

    const { title, author, category, totalCopies } = req.body;

    const book = await addBookService({
        title, author, category, totalCopies
    });

    res.status(201).json({
        success: true,
        message: 'Book added successfully',
        data: book
    });
});


exports.getAllBooks = asyncHandler(async (req, res) => {

    const { limit, page, category, search } = req.query;

    const books = await getAllBookService({
        limit, page, category, search
    });

    res.status(200).json({
        success: true,
        message: 'Books fetched successfully',
        data: books.data,
        metadata: books.metadata
    });
});