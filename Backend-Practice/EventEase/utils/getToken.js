const jwt = require('jsonwebtoken');

const getAccessToken = (user) => {
    return jwt.sign(
        {
            id : user._id,
            role : user.role
        },
        process.env.AccessTokenCode,
        {
            expiresIn : '15m'
        }
    )
}

const getRefreshToken = (user) => {
    return jwt.sign(
        {
            id : user._id
        },
        process.env.RefreshTokenCode,
        {
            expiresIn : '7d'
        }
    )
}

module.exports = {getAccessToken, getRefreshToken}