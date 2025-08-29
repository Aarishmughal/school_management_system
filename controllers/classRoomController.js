const catchAsync = require('../utils/catchAsync');
const ClassRoom = require('../models/classRoomModel');
const ApiFeature = require('../utils/ApiFeature');
const AppError = require('./../utils/AppError');

exports.getAllClassRooms = catchAsync(async (req, res, next) => {
    const features = new ApiFeature(ClassRoom.find(), req.query)
        .filter()
        .sort()
        .limit()
        .paginate();

    const class_rooms = await features.query;
    res.status(200).json({
        status: 'success',
        result: class_rooms.length,
        data: { class_rooms },
    });
});
exports.getClassRoomById = catchAsync(async (req, res, next) => {
    const class_room = await ClassRoom.findById(req.params.id);
    res.status(200).json({
        status: 'success',
        data: { class_room },
    });
});
exports.createClassRoom = catchAsync(async (req, res, next) => {
    const new_class_room = await ClassRoom.create(req.body);
    res.status(201).json({
        status: 'success',
        data: { new_class_room },
    });
});
exports.updateClassRoom = catchAsync(async (req, res, next) => {
    const classRoom = await ClassRoom.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
            new: true,
            runValidators: true,
        },
    );
    if (!classRoom) {
        return next(
            new AppError('No Class Room found with the provided ID!', 404),
        );
    }
    res.status(200).json({
        status: 'success',
        data: { classRoom },
    });
});
exports.deleteClassRoom = catchAsync(async (req, res, next) => {
    const classRoom = await ClassRoom.findByIdAndDelete(req.params.id);
    if (!classRoom) {
        return next(
            new AppError('No ClassRoom found with the provided ID!', 404),
        );
    }
    res.status(200).json({
        status: 'success',
        data: null,
    });
});
