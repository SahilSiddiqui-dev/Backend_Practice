const errorHandler = (err, req, res, next) => {
    let statusCode = 500;
    let message = 'Server-Error';

    if(err.statusCode) {
        statusCode = err.statusCode;
        message = err.message;
    }
    else if (err.name === 'ValidationError') {
        statusCode = 400;
        message = Object.values(err.errors).map(val => val.message).join(', ');
    }
    else if(err.name === 'CastError') {
        statusCode = 400;
        message = `Resource not found with id of ${err.value}`;
    }
    else if(err.code === 11000) {
        statusCode = 400;
        message = `Duplicate field value entered`;
    }
    else {
        console.error(err);
    }

    res.status(statusCode).json({
        success : false,
        message : message
    })
}

module.exports = errorHandler;
