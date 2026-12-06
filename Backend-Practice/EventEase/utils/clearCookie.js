const clearCookie = (res) => {
    return res.clearCookie('refreshToken', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production'? true : false,
        sameSite: 'strict'
    })
}

module.exports = clearCookie;