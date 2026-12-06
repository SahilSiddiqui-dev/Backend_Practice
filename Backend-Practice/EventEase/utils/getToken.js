const jwt = require('jsonwebtoken');

// TODO: Ensure both signing secrets are strong, distinct environment values and are never committed.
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