const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
    title: { type: String, required: true },
    completed: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now },
    // ADD THIS:
    dueDate: {
        type: Date,
        validate: {
            validator: function(v) {
                // Returns true if the date is today or in the future
                return !v || v >= new Date().setHours(0, 0, 0, 0);
            },
            message: 'Due date cannot be in the past!'
        }
    }
});

module.exports = mongoose.model('Task', taskSchema);