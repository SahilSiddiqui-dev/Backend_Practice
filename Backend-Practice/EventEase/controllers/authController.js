const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const clearCookie = require('../utils/clearCookie');
const setRefreshCookie = require('../utils/setRefreshCookie');
const {registerServices, loginServices, refreshService} = require('../service/authServices');

exports.register = asyncHandler(async(req, res) => { 
    const {username, email, password} = req.body;
    
    const user = await registerServices({username, email, password});

    res.status(201).json({
        success : true,
        data : {
            username : user.username,
            email : user.email
        }
    })
})

exports.login = asyncHandler(async(req, res) => {
    const {email, password} = req.body;

    const {accessToken, refreshToken} = await loginServices({email, password});

    setRefreshCookie(res, refreshToken);

    res.status(200).json({
        success : true,
        accessToken : accessToken
    })
})

exports.getMe = asyncHandler(async(req, res) => {
    const user = req.user;
     res.status(200).json({
        data : {
            id : user._id,
            username : user.username,
            email:  user.email
        }
     })
})

exports.refresh = asyncHandler(async(req, res) => {
    const token = req.cookies.refreshToken;

    if(!token) {
        throw new AppError('No refresh token provided', 403);
    }
    
    const {accessToken, refreshToken} = await refreshService({token});

    setRefreshCookie(res, refreshToken);

    res.status(201).json({
        success: true,
        accessToken : accessToken
    })
})

exports.loggedOut = asyncHandler(async(req, res) => {
    const {token} = res.cookies;

    if(!token) {
        throw new AppError('No refresh token provided', 403);
    }
    
    clearCookie(res);
    
    res.status(200).json({
        success: true,
        message: 'Logged out successfully'
    })
})