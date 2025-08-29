const mongoose = require('mongoose');
const StudentSchema = new mongoose.Schema(
    {
        name: { type: String, required: [true, 'A Student must have a Name'] },
        section: {
            type: String,
            required: [true, 'A Student must have a Section'],
        },
        class_room_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Class',
            required: [true, 'A Student must be assigned a Class Room'],
        },
        user_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: [true, 'A Student must have a Parent/Guardian'],
        }, // Parent user
    },
    { timestamps: true },
);

const Student = mongoose.model('Student', StudentSchema);
module.exports = Student;
