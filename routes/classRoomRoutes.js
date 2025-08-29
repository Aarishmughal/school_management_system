const express = require('express');
const classRoomController = require('./../controllers/classRoomController');
const router = express.Router();
router
    .route('/')
    .get(classRoomController.getAllClassRooms)
    .post(classRoomController.createClassRoom);
router
    .route('/:id')
    .get(classRoomController.getClassRoomById)
    .patch(classRoomController.updateClassRoom)
    .delete(classRoomController.deleteClassRoom);

module.exports = router;
