const setRefreshCookie = (res, token) => {
    return res.cookie('refreshToken', token, {
        httpOnly : true,
        // TODO: Match secure and sameSite to deployment; cross-site cookies need SameSite=None and Secure.
        secure : process.env.NODE_ENV === 'development'?false:true,
        sameSite : 'strict',
        maxAge : 604800000

    })
}

module.exports = setRefreshCookie;