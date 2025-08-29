const catchAsync = require('../utils/catchAsync');
const Test = require('../models/testModel');
const ApiFeature = require('../utils/ApiFeature');
const AppError = require('./../utils/AppError');

exports.getAllTests = catchAsync(async (req, res, next) => {
    const features = new ApiFeature(Test.find(), req.query)
        .filter()
        .sort()
        .limit()
        .paginate();

    const tests = await features.query;
    res.status(200).json({
        status: 'success',
        result: tests.length,
        data: { tests },
    });
});
exports.getTestById = catchAsync(async (req, res, next) => {
    const test = await Test.findById(req.params.id);
    res.status(200).json({
        status: 'success',
        data: { test },
    });
});
exports.createTest = catchAsync(async (req, res, next) => {
    const new_test = await Test.create(req.body);
    res.status(201).json({
        status: 'success',
        data: { new_test },
    });
});
exports.updateTest = catchAsync(async (req, res, next) => {
    const test = await Test.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
    });
    if (!test) {
        return next(
            new AppError('No Class Room found with the provided ID!', 404),
        );
    }
    res.status(200).json({
        status: 'success',
        data: { test },
    });
});
exports.deleteTest = catchAsync(async (req, res, next) => {
    const test = await Test.findByIdAndDelete(req.params.id);
    if (!test) {
        return next(new AppError('No Test found with the provided ID!', 404));
    }
    res.status(200).json({
        status: 'success',
        data: null,
    });
});
