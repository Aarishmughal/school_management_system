const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
    {
        name: { type: String, required: [true, "User's Name is required"] },
        role: {
            type: String,
            enum: ['admin', 'teacher', 'parent'],
            required: true,
        },
        email: {
            type: String,
            required: [true, "User's Email is required"],
            unique: true,
        },
        phone: { type: String, required: [true, "User's Phone is required"] },
        password: {
            type: String,
            required: [true, "User's Password is required"],
        },
    },
    { timestamps: true },
);

const User = mongoose.model('User', userSchema);
module.exports = User;
