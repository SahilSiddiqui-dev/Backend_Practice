const bcrypt = require('bcrypt');
const User = require('../models/userSchema');
const AppError = require('../utils/appError');
const { getAccessToken, getRefreshToken } = require('../utils/getTokens');

exports.registrationServices = async({name, email, password, branch, hostelBlock}) => {
    const userExits = await User.findOne({email});

    if(userExits) {
        throw new AppError('User with this email already exist', 409);
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await User.create({
        name,
        email,
        password: hashedPassword,
        branch,
        hostelBlock
    })
    
    return user;
}

exports.loginUserServices = async({email, password}) => {

    const user = await User.findOne({email}).select('+password');

    if(!user) {
        throw new AppError('Email or Password Incorrect', 401);
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if(!isMatch) {
        throw new AppError('Email or Password Incorrect', 401);
    }

    const accessToken = getAccessToken(user);
    const refreshToken = getRefreshToken(user);

    return { accessToken, refreshToken };

}

exports.getInfo = async({id}) => {

    const user = await User.findOne({_id : id});
    const UserDetails = {
        _id : user._id,
        name : user.name,
        email : user.email,
        branch : user.branch
    }

    return  UserDetails;
}

exports.refreshTokenServices = async({token}) => {
    
    let payload;

    try {
        payload = await jwt.verify(token, JWT_REFRESH_SECRET);
    }

    catch {
        throw new AppError('Token is expired', 401);
    }

    const user = await User.findOne({_id : payload._id});

    if(!user) {
        throw new AppError('User not found', 401);
    }

    const refreshToken = getRefreshToken(user);
    const accessToken = getAccessToken(user);

    return {
        accessToken,
        refreshToken
    }
}
