const jwt = require('jsonwebtoken');

const getAccessToken = (user) => {
    return jwt.sign(
        {
            _id : user._id,
            role : user.role
        },

        process.env.JWT_SECRET,

        {
            expiresIn : '15m'
        }
    )
}

const getRefreshToken = (user) => {
    return jwt.sign(
        {
            _id : user._id,
            role : user.role
        },

        process.env.JWT_REFRESH_SECRET,

        {
            expiresIn : '7d'
        }
    )
}

module.exports = {
    getAccessToken,
    getRefreshToken

}