require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const cookieParser = require('cookie-parser');
const helmet = require('helmet');
const errorHandler = require('./middleware/errorHandler');
const authRoute = require('./routes/authRoute');
const {apiLimiter} = require('./middleware/rateLimiter');
const app = express();
const PORT = process.env.PORT || 3000;

const serverStart = () => {
    connectDB();
    app.listen(PORT, (req, res) => {
        console.log(`server started on ${PORT}`);
    })
}

serverStart();

app.use(express.json());
app.use(cookieParser());
app.use(helmet());
// TODO: If the frontend is cross-origin, configure CORS for its exact origin with credentials enabled.
app.use(apiLimiter);

app.use('/api/auth', authRoute);

app.use('/', (req, res) => {
    res.status(200).json({
        message : `Invalid route ${req.originalUrl}`
    });
});



app.use(errorHandler);

