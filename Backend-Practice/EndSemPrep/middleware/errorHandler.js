const errorHandler = (err, req, res, next) => {
    let message = 'Internal-Server-Error';
    let statusCode = 500;

    if(err.statusCode){
        statusCode = err.statusCode;
        message = err.message;
    }

    else if(err.name === 'CastError'){
        statusCode = 400;
        message = `invalid ${err.path} : ${err.value}`;
    }

    else if (err.name === 'ValidationError') {
        statusCode = 400;
        message = Object.values(err.errors).map(e => e.message).join(', ');
    }

    else if (err.code === 11000) {
        statusCode = 409;
        const field = Object.keys(err.keyValues)[0];
        message = `${field} already exists`;
    }

    else {
        console.error(err.message);
    }

    res.status(statusCode).json({
        success : false,
        message : message
    })
};

module.exports = errorHandler;

