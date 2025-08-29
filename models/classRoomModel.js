const mongoose = require('mongoose');
const classRoomSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Class must be assigned a Name'],
        },
        room_no: {
            type: String,
            required: [true, 'Class must be assigned a Room Number'],
        },
        total_students: { type: Number, default: 0 },
        user_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: [true, 'Class Room must be assigned a Teacher'],
        }, // Teacher or Admin managing the class
    },
    { timestamps: true },
);

const ClassRoom = mongoose.model('ClassRoom', classRoomSchema);
module.exports = ClassRoom;
