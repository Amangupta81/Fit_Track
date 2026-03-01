const mongoose = require("mongoose");
const sleepLogSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",            // References the User model
        required: true,
    },
    date: {
        type: String,            // e.g., "2025-07-20"
        required: true,
    },
    hours: {
        type: Number,            // Number of hours slept
        required: true,
        min: 0,
        max: 24,
    }
}, { timestamps: true });    // Adds createdAt & updatedAt fields

module.exports = mongoose.model("SleepLog", sleepLogSchema);
