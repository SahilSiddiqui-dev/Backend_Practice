require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const PORT = process.env.PORT || 3000;
const app = express();

app.use(express.json());

const startServer = () => {
    connectDB();
    app.listen(PORT, (req, res) => {
        console.log(`server started at ${PORT}`);
    })
}

startServer();

app.use('/', (req, res) => {
    res.status(200).json({
        message : "perfectly working"
    })
})