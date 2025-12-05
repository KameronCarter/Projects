const mongoose = require("mongoose");

const listingSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId, // References the User model for userId
        ref: 'User',   // This links the budget to a user
        required: true
    },
    pictures: {
        type: [String],
        required: true
    },
    address: {
        type: String,
        required: true
    },
    location: {
        type: String,
        required: true
    },
    contact: {
        name: {
            type: String,
            required: true
        },
        email: {
            type: String,
            required: true
        },
        phoneNumber: {
            type: String,
            required: true
        }
    }
});



const listingModel = mongoose.model("listing", listingSchema);   //Creates users table in database with userSchema

module.exports = listingModel;