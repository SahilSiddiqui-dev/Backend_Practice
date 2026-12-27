require('dotenv').config();
const express = require('express');
const bookRoutes = require('./routes/bookRoutes');
const issueRoutes = require('./routes/issueRoutes');
const errorHandler = require('./middleware/errorHandler');
const app = express();

app.use(express.json());

app.use('/api/books', bookRoutes);
app.use('/api/issues', issueRoutes);
app.use(errorHandler);
module.exports = app;
