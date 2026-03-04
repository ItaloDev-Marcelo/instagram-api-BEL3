const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    email : {
        type: String,
        unique: true,
        trim: true,
        required: true
    },
    name: {
        type: String,
        unique: true,
        trim: true,
        required: true,
        lowercase: true
    },
    username: {
        type: String,
        unique: true,
        trim: true,
        required: true,
        lowercase: true
    },
    password: {
        type: String,
        required: true
    }
}, {timestamps: true});

module.exports = mongoose.model('User', UserSchema);