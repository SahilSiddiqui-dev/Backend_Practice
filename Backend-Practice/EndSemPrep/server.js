const app = require('./app');
const connectDB = require('./config/db');
const PORT = process.env.PORT || 3000;

const startServer = () => {
    connectDB();
    app.listen(PORT, (req, res) => {
        console.log(`server started at ${PORT}`);
    })
}

startServer();