const catchAsync = require('../utils/catchAsync');
const Student = require('./../models/studentModel');
const ApiFeature = require('./../utils/ApiFeature');
const AppError = require('./../utils/AppError');

exports.getAllStudents = catchAsync(async (req, res, next) => {
    const features = new ApiFeature(Student.find(), req.query)
        .filter()
        .sort()
        .limit()
        .paginate();

    const students = await features.query;
    res.status(200).json({
        status: 'success',
        result: students.length,
        data: { students },
    });
});
exports.getStudentById = catchAsync(async (req, res, next) => {
    const student = await Student.findById(req.params.id);
    res.status(200).json({
        status: 'success',
        data: { student },
    });
});
exports.createStudent = catchAsync(async (req, res, next) => {
    const newStudent = await Student.create(req.body);
    res.status(201).json({
        status: 'success',
        data: { newStudent },
    });
});
exports.updateStudent = catchAsync(async (req, res, next) => {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
    });
    if (!student) {
        return next(
            new AppError('No Student found with the provided ID!', 404),
        );
    }
    res.status(200).json({
        status: 'success',
        data: { student },
    });
});
exports.deleteStudent = catchAsync(async (req, res, next) => {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) {
        return next(
            new AppError('No Student found with the provided ID!', 404),
        );
    }
    res.status(200).json({
        status: 'success',
        data: null,
    });
});
