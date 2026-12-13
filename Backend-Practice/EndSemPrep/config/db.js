const mongoose = require('mongoose');

const connectDB = async() => {
    if(!process.env.MONGO_URI) {
        console.log('connection string is missing');
        process.exit(1);
    }

    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log('Database is connected to', conn.connection.host);
    }
    catch (err) {
        console.error('Unable to connect with the database', err);
        process.exit(1);
    }
}

module.exports = connectDB;
