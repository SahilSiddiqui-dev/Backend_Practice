const express = require('express');
const router = express.Router();
const {createIssue} = require('../controllers/issuesController');
const schemaValidator = require('../Validators/issueSchemaValidator');
const issueSchemaValidator = require('../Validators/issueSchemaValidator');

router.post('/', validateSchema(issueSchemaValidator), createIssue);

module.exports = router;