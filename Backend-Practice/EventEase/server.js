require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorHandler');
const { register } = require('./controllers/authController');
const authRoute = require('./routes/authRoute');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

const serverStart = () => {
    connectDB();
    app.listen(PORT, (req, res) => {
        console.log(`server started on ${PORT}`);
    })
}

serverStart();

app.use('/api/auth', authRoute);

app.use('/', (req, res) => {
    res.status(200).json({
        message : `Invalid route ${req.originalUrl}`
    });
});



app.use(errorHandler);

