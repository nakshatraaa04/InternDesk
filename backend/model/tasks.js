const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
    TaskTitle: {
        type: String,
        required: true
    },
    Description: {
        type: String,
        required: true
    },
    Status: {
        type: String,
        enum: ["Pending", "In Progress", "Completed"],
        default: "Pending"
    },
    Priority: {
        type: String,
        enum: ["High", "Medium", "Low"],
        default: "Medium"
    },
    StartTime: {
        type: String
    },
    EndTime: {
        type: String
    },
    WorkHours: {
        type: Number
    }

}, { timestamps: true });

const task = mongoose.model("task", taskSchema);

module.exports = task;