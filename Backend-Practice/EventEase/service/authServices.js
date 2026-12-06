const asyncHandler = require("../utils/asyncHandler");
const User = require('../models/registerSchema');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const {getAccessToken, getRefreshToken} = require('../utils/getToken')
const AppError = require('../utils/AppError');
const setRefreshCookie = require("../utils/setRefreshCookie");

exports.registerServices = async({username, email, password}) => {
    const userExists = await User.findOne({email : email});

    if(userExists) {
        throw new AppError("User already exist, Try with another email address", 409);
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
        username,
        email,
        password : hashedPassword
    })

    return user;
}

exports.loginServices = async({email, password}) => {
    const user = await User.findOne({email : email}).select('+password');

    if(!user) {
        throw new AppError('Invalid email or password', 403);
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if(!isMatch){
        throw new AppError('Invalid email or password', 403);
    }

    const accessToken = getAccessToken(user);
    const refreshToken = getRefreshToken(user);

    return {
        accessToken : accessToken,
        refreshToken : refreshToken
        }
}

exports.refreshService = async({token}) => {
    // TODO (production): Track refresh tokens so rotation can revoke old tokens and logout can invalidate them.
    let payload;

    try {
        payload = jwt.verify(token, process.env.RefreshTokenCode);
    }
    catch {
        throw new AppError('Invalid refresh token', 403);
    }

    const userId = payload.id;

    const user = await User.findById(userId);

    if(!user) {
        throw new AppError('User does not exists', 403);
    }

    const accessToken = getAccessToken(user);
    const refreshToken = getRefreshToken(user);

    return {
        accessToken : accessToken,
        refreshToken : refreshToken
    }
}
