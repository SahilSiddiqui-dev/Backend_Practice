const express = require('express');
const router = express.Router();
const schemaValidator = require('../middleware/schemaValidator');
const bookSchemaValidator = require('../Validators/bookSchemaValidator');
const {addBook} = require('../controllers/bookController');

router.post('/', schemaValidator(bookSchemaValidator), addBook);
router.get('/', getAllBooks);

module.exports = router;