const asyncHandler = require('../utils/asyncHandler');
const {registerServices, loginServices} = require('../service/authServices');
const setRefreshCookie = require('../utils/setRefreshCookie');
const req = require('express/lib/request');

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
    const token = req.cookie;

    if(!token) {
        throw new AppError('Refresh token is missing', 401);
    }
    
    const {accessToken, refreshToken} = refreshService({token});

    setRefreshCookie(res, refreshToken);

    res.status(201).json({
        success: true,
        accessToken : accessToken
    })
})