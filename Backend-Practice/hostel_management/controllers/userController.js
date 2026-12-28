const asyncHandler = require('../utils/asyncHandler');
const userServices = require('../services/userServices');
const setRefreshCookie = require('../utils/setCookies');
const clearCookie = require('../utils/clearCookie');

exports.registerUser = asyncHandler(async(req, res) => {
    const {name, email, password, branch, hostelBlock} = req.body;

    const user = await userServices.registrationServices({name, email, password, branch, hostelBlock});

    res.status(201).json({
        success: true,
        message : 'User is created Successfully',
        data : {
                userId: user._id,
                name: user.name,
                email: user.email,
                branch: user.branch,
                hostelBlock: user.hostelBlock
            }
    });
})

exports.loginUser = asyncHandler(async(req, res) => {
    const {email, password} = req.body;

    const { accessToken, refreshToken } = await userServices.loginUserServices({email, password});

    setRefreshCookie(res, refreshToken);

    res.status(200).json({
        success : true,
        message : 'You are logged in',
        accessToken : accessToken
    })
})

exports.getMe = asyncHandler(async(req, res) => {
    const {id} = req.user;

    const user = await userServices.getInfo({id});

    res.status(200).json({
        success : true,
        message : "You are logged In",
        data : user
    })
})

exports.refresh = asyncHandler(async(req, res) => {
    const {token} = req.cookies;

    if(!token) {
        throw new AppError('Token is missing', 401);
    }

    const {accessToken, refreshToken} = await userServices.refreshTokenServices({token});

    setRefreshCookie(res, refreshToken);

    res.status(200).json({
        success : true,
        accessToken : accessToken
    })

})

exports.logout = asyncHandler(async(req, res) => {
    const refreshToken = req.cookie;

    if(!refreshToken) {
        res.status(200).json({
            success : true,
            message : 'You already logged out'
        })
    }

    clearCookie(res);

    res.stauts(200).json({
        success : true,
        message : "You have logged out"
    })
})