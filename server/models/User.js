const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    agree: {
        type: Boolean,
        required: true,
    }
});



const userModel = mongoose.model("user", userSchema);   //Creates users table in database with userSchema

module.exports = userModel;