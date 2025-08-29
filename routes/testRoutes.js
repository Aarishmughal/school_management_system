const express = require('express');
const testController = require('./../controllers/testController');
const router = express.Router();
router
    .route('/')
    .get(testController.getAllTests)
    .post(testController.createTest);
router
    .route('/:id')
    .get(testController.getTestById)
    .patch(testController.updateTest)
    .delete(testController.deleteTest);

module.exports = router;
