const mongoose = require('mongoose');
const testSchema = new mongoose.Schema(
    {
        name: { type: String, required: [true, 'Test must have a Name'] },
        type: { type: String, required: [true, 'Test must have a Type'] },
        total_marks: {
            type: Number,
            required: [true, 'Test must have Total Marks'],
        },
        obtained_marks: {
            type: Number,
            required: [true, 'Test must have Obtained Marks'],
        },
        student_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Student',
            required: [true, 'Test must be associated with a Student'],
        },
    },
    { timestamps: true },
);

const Test = mongoose.model('Test', testSchema);
module.exports = Test;
