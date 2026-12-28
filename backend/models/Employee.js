const mongoose = require("mongoose");

/**
 * Schema defining employee structure in database
 * Each employee must have name, role and department
 */

const employeeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    role: {
        type: String,
        required: true,
        trim: true
    },
    department: {
        type: String,
        required: true,
        trim: true
    }
});

module.exports = mongoose.model("Employee", employeeSchema);
