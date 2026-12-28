require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const userRoutes = require('./routes/userRoutes');
const app = express();

app.use(express.json());
app.use(helmet());
app.use(cookieParser());

app.use('/api/auth', userRoutes);

module.exports = app;
