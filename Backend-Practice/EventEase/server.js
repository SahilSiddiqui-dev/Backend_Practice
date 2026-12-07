require('dotenv').config();
const helmet = require('helmet');
const express = require('express');
const PORT = process.env.PORT || 3000;
const connectDB = require('./config/db');
const cookieParser = require('cookie-parser');
const authRoutes = require('./routes/authRoute');
const eventRoutes = require('./routes/eventRoute');
const {apiLimiter} = require('./middleware/rateLimiter');
const errorHandler = require('./middleware/errorHandler');
const registrationRoute = require('./routes/registrationRoute');

const app = express();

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

app.use('/api/auth', authRoutes);
app.use('/api/event', eventRoutes);
app.use('/api', registrationRoute);

app.use('/', (req, res) => {
    res.status(200).json({
        message : `Invalid route ${req.originalUrl}`
    });
});



app.use(errorHandler);

