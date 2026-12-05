const asyncHandler = require('../utils/asyncHandler');
const {registerServices, loginServices} = require('../service/authServices');
const setRefreshCookie = require('../utils/setRefreshCookie');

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
        accessToken : accessToken,
        refreshToken : refreshToken
    })
})