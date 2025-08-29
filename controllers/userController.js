const catchAsync = require('../utils/catchAsync');
const User = require('./../models/userModel');
const ApiFeature = require('./../utils/ApiFeature');
const AppError = require('./../utils/AppError');

exports.getAllUsers = catchAsync(async (req, res, next) => {
    const features = new ApiFeature(User.find(), req.query)
        .filter()
        .sort()
        .limit()
        .paginate();

    const users = await features.query;
    res.status(200).json({
        status: 'success',
        result: users.length,
        data: { users },
    });
});
exports.getUserById = catchAsync(async (req, res, next) => {
    const user = await User.findById(req.params.id);
    res.status(200).json({
        status: 'success',
        data: { user },
    });
});
exports.createUser = catchAsync(async (req, res, next) => {
    const newUser = await User.create(req.body);
    res.status(201).json({
        status: 'success',
        data: { newUser },
    });
});
exports.updateUser = catchAsync(async (req, res, next) => {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
    });
    if (!user) {
        return next(new AppError('No User found with the provided ID!', 404));
    }
    res.status(200).json({
        status: 'success',
        data: { user },
    });
});
exports.deleteUser = catchAsync(async (req, res, next) => {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
        return next(new AppError('No User found with the provided ID!', 404));
    }
    res.status(200).json({
        status: 'success',
        data: null,
    });
});
